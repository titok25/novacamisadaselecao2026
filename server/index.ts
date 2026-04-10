import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Função para formatar CPF/CNPJ (apenas números)
const formatDocument = (doc: string): string => {
  if (!doc) return "";
  return doc.replace(/\D/g, '');
};

// Função para formatar telefone (apenas números)
const formatPhone = (phone: string): string => {
  if (!phone) return "";
  return phone.replace(/\D/g, '');
};

// Função para converter valores para centavos
const parseMoneyToCents = (v: any): number | null => {
  if (v == null) return null;
  if (typeof v === 'number') return Number.isInteger(v) ? v : Math.round(v * 100);
  if (typeof v === 'string') {
    const cleaned = v.replace(/[^0-9,\.]/g, '').replace(',', '.');
    const parsed = Number(cleaned);
    if (!Number.isNaN(parsed)) return Math.round(parsed * 100);
  }
  return null;
};

// Handler para criar PIX via Freepay
const createPixHandler = async (req: express.Request, res: express.Response) => {
  const requestId = Math.random().toString(36).substr(2, 9);
  console.log(`\n[PIX-${requestId}] ========== NOVA REQUISIÇÃO ==========`);
  
  try {
    const body = req.body || {};
    console.log(`[PIX-${requestId}] Dados brutos recebidos:`, JSON.stringify(body, null, 2));

    // Validação de chaves de API
    const publicKey = process.env.FREEPAY_PUBLIC_KEY;
    const secretKey = process.env.FREEPAY_SECRET_KEY;
    
    if (!publicKey || !secretKey) {
      console.error(`[PIX-${requestId}] ❌ ERRO: Chaves de API não configuradas`);
      return res.status(500).json({ 
        error: "freepay_keys_missing",
        message: "Configure FREEPAY_PUBLIC_KEY e FREEPAY_SECRET_KEY nas variáveis de ambiente",
        requestId
      });
    }

    // Log mascarado das chaves para conferência
    const mask = (s: string) => s.substring(0, 6) + "..." + s.substring(s.length - 4);
    console.log(`[PIX-${requestId}] 🔑 Chaves em uso: PK=${mask(publicKey)} | SK=${mask(secretKey)}`);

    // Processar amount
    let amountCents = parseMoneyToCents(body.amount);
    console.log(`[PIX-${requestId}] Amount recebido: ${body.amount} → ${amountCents} centavos`);

    // Construir payload para Freepay
    const fpPayload: any = { payment_method: 'pix' };

    // CORREÇÃO 1: postback_url é OBRIGATÓRIO pela FreePay
    // Determinar a URL base do serviço - priorizar variável de ambiente configurada
    const postbackUrl = process.env.FREEPAY_POSTBACK_URL ||
      (process.env.RAILWAY_PUBLIC_DOMAIN
        ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}/api/webhook`
        : process.env.RAILWAY_STATIC_URL
          ? `${process.env.RAILWAY_STATIC_URL}/api/webhook`
          : `http://localhost:${process.env.PORT || 3000}/api/webhook`);
    fpPayload.postback_url = postbackUrl;
    if (!process.env.FREEPAY_POSTBACK_URL) {
      console.warn(`[PIX-${requestId}] ⚠️  FREEPAY_POSTBACK_URL não configurada - usando URL detectada automaticamente`);
    }
    console.log(`[PIX-${requestId}] 🔗 postback_url: ${postbackUrl}`);

    // Processar customer
    if (body.customer) {
      console.log(`[PIX-${requestId}] Processando dados do cliente...`);
      const customer: any = {};
      
      if (body.customer.name) {
        customer.name = body.customer.name.trim();
        console.log(`[PIX-${requestId}] Nome: ${customer.name}`);
      }
      
      if (body.customer.email) {
        customer.email = body.customer.email.toLowerCase().trim();
        console.log(`[PIX-${requestId}] Email: ${customer.email}`);
      }
      
      if (body.customer.phone) {
        const phoneFormatted = formatPhone(body.customer.phone);
        if (phoneFormatted.length >= 10) {
          customer.phone = phoneFormatted;
          console.log(`[PIX-${requestId}] Telefone: ${phoneFormatted} (${phoneFormatted.length} dígitos)`);
        } else {
          console.warn(`[PIX-${requestId}] ⚠️  Telefone inválido: ${phoneFormatted} (${phoneFormatted.length} dígitos, mínimo 10)`);
        }
      }
      
      if (body.customer.document) {
        const docFormatted = formatDocument(body.customer.document);
        if (docFormatted.length === 11 || docFormatted.length === 14) {
          const type = docFormatted.length === 11 ? 'cpf' : 'cnpj';
          customer.document = { 
            type,
            number: docFormatted 
          };
          console.log(`[PIX-${requestId}] Documento: ${type.toUpperCase()} ${docFormatted}`);
        } else {
          console.error(`[PIX-${requestId}] ❌ Documento inválido: ${docFormatted} (${docFormatted.length} dígitos)`);
          return res.status(400).json({ 
            error: 'invalid_document',
            message: `CPF deve ter 11 dígitos ou CNPJ 14 dígitos. Recebido: ${docFormatted.length}`,
            requestId
          });
        }
      }
      
      fpPayload.customer = customer;
    }

    // Processar items
    if (Array.isArray(body.items) && body.items.length) {
      console.log(`[PIX-${requestId}] Processando ${body.items.length} item(ns)...`);
      const items = body.items.map((it: any, idx: number) => {
        const unit = it.unit_price;
        let unitCents = 0;
        // CORREÇÃO 2: garantir que unit_price seja tratado como centavos
        // Se for float (ex: 199.90), converte para centavos (19990)
        // Se for inteiro grande (ex: 19990), mantém como centavos
        if (typeof unit === 'number') {
          unitCents = Number.isInteger(unit) && unit > 100
            ? unit  // Já está em centavos (valor inteiro > 100)
            : Math.round(unit * 100);  // Está em reais, converter
        } else if (typeof unit === 'string') {
          const parsed = Number(unit.replace(',', '.'));
          if (!Number.isNaN(parsed)) unitCents = Math.round(parsed * 100);
        }
        const quantity = Number.isNaN(Number(it.quantity)) ? 1 : Math.max(1, parseInt(it.quantity, 10));
        // CORREÇÃO: aceitar tanto 'name' quanto 'title' no campo do item (frontend envia 'title')
        const itemName = it.name || it.title || 'item';
        console.log(`[PIX-${requestId}] Item ${idx + 1}: ${itemName} x${quantity} @ ${unitCents}¢`);
        return {
          title: itemName,
          quantity,
          unit_price: unitCents,
          description: it.description
        };
      });
      fpPayload.items = items;
      fpPayload.amount = items.reduce((s: number, it: any) => s + (it.unit_price * it.quantity), 0);
      console.log(`[PIX-${requestId}] Amount total calculado: ${fpPayload.amount} centavos`);
    } else {
      fpPayload.amount = amountCents;
    }

    // Validar amount
    if (!fpPayload.amount || fpPayload.amount <= 0) {
      console.error(`[PIX-${requestId}] ❌ ERRO: Valor inválido ou zero: ${fpPayload.amount}`);
      return res.status(400).json({ 
        error: 'invalid_amount', 
        message: 'O valor deve ser maior que zero',
        requestId
      });
    }

    // Incluir metadata se presente
    if (body.metadata) {
      fpPayload.metadata = body.metadata;
    }

    console.log(`[PIX-${requestId}] ✅ Payload validado e pronto para Freepay`);
    console.log(`[PIX-${requestId}] Payload final:`, JSON.stringify(fpPayload, null, 2));

    // Fazer chamada para API Freepay
    const auth = Buffer.from(`${publicKey}:${secretKey}`).toString('base64');
    
    console.log(`[PIX-${requestId}] 📡 Enviando para Freepay API...`);
    const startTime = Date.now();
    
    const resp = await fetch('https://api.freepaybrasil.com/v1/payment-transaction/create', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(fpPayload)
    });

    const elapsedTime = Date.now() - startTime;
    const responseText = await resp.text();
    
    console.log(`[PIX-${requestId}] Status HTTP: ${resp.status} (${elapsedTime}ms)`);
    console.log(`[PIX-${requestId}] Resposta bruta (primeiros 500 chars): ${responseText.substring(0, 500)}`);

    let data: any;
    try {
      data = JSON.parse(responseText);
    } catch (e) {
      console.error(`[PIX-${requestId}] ❌ Erro ao parsear JSON da resposta:`, e);
      data = { raw: responseText };
    }

    // Log detalhado da resposta
    console.log(`[PIX-${requestId}] Resposta parseada:`, JSON.stringify(data, null, 2));

    // CORREÇÃO 5: Normalizar resposta — data.data pode ser array ou objeto
    if (data && data.data) {
      const rawData = data.data;
      // A FreePay retorna data.data como array
      const d = Array.isArray(rawData) ? rawData[0] : rawData;
      if (d) {
        if (!d.transactionId && d.id) d.transactionId = d.id;
        if (!d.calculatedAmount && (d.amount || d.total)) d.calculatedAmount = d.amount || d.total;
        // pix também pode ser array
        const pixArr = Array.isArray(d.pix) ? d.pix[0] : d.pix;
        const pixObj = pixArr || d.payment || d.data || {};
        if (!d.pixCode) {
          d.pixCode = pixObj.qr_code || pixObj.qrcode || pixObj.code || pixObj.payload || null;
        }
        // Normalizar data.data para objeto único (facilita o frontend)
        data.data = d;
      }
    }

    if (!resp.ok) {
      console.error(`[PIX-${requestId}] ❌ Erro na resposta Freepay:`, JSON.stringify(data, null, 2));
      return res.status(resp.status || 500).json({
        ...data,
        requestId,
        debugInfo: {
          status: resp.status,
          message: data.message || data.error || 'Erro desconhecido',
          details: data.details || data.detail || 'Verifique os logs do servidor'
        }
      });
    }

    console.log(`[PIX-${requestId}] ✅ SUCESSO! Transação criada com ID: ${data.data?.transactionId || data.data?.id}`);
    return res.status(200).json({
      ...data,
      requestId
    });
  } catch (err) {
    console.error(`[PIX-${requestId}] ❌ Erro interno:`, err);
    const errorMsg = err instanceof Error ? err.message : String(err);
    const errorStack = err instanceof Error ? err.stack : undefined;
    
    return res.status(500).json({ 
      error: 'internal_error', 
      message: errorMsg,
      requestId,
      stack: process.env.NODE_ENV === 'development' ? errorStack : undefined
    });
  }
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));
  const server = createServer(app);

  // Rota de saúde
  app.get("/health", (_req, res) => {
    const pkConfigured = !!process.env.FREEPAY_PUBLIC_KEY;
    const skConfigured = !!process.env.FREEPAY_SECRET_KEY;
    const postbackConfigured = !!process.env.FREEPAY_POSTBACK_URL;
    const autoPostbackUrl = process.env.RAILWAY_PUBLIC_DOMAIN
      ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}/api/webhook`
      : process.env.RAILWAY_STATIC_URL
        ? `${process.env.RAILWAY_STATIC_URL}/api/webhook`
        : `http://localhost:${process.env.PORT || 3000}/api/webhook`;
    
    res.json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
      freepay: {
        publicKeyConfigured: pkConfigured,
        secretKeyConfigured: skConfigured,
        allCredentialsConfigured: pkConfigured && skConfigured,
        postbackUrlConfigured: postbackConfigured,
        postbackUrl: process.env.FREEPAY_POSTBACK_URL || autoPostbackUrl,
        // Mostrar prefixo da chave para diagnóstico (sem revelar o valor completo)
        publicKeyPrefix: pkConfigured ? process.env.FREEPAY_PUBLIC_KEY!.substring(0, 8) + '...' : null,
      },
      instructions: (!pkConfigured || !skConfigured) ? {
        error: 'Chaves Freepay não configuradas',
        steps: [
          '1. Acesse https://dashboard.freepaybrasil.com',
          '2. Vá em Configurações > Chaves de API',
          '3. Copie FREEPAY_PUBLIC_KEY e FREEPAY_SECRET_KEY',
          '4. Configure no Railway: Variables > New Variable'
        ]
      } : undefined
    });
  });

  // Rota da API de Pagamento PIX
  app.post("/api/create-pix", createPixHandler);

  // Rota de webhook da Freepay (recebe confirmações de pagamento)
  app.post("/api/webhook", (req, res) => {
    console.log("[WEBHOOK] Recebido:", JSON.stringify(req.body, null, 2));
    res.status(200).json({ received: true });
  });

  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Servir index.html para todas as rotas (SPA)
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`\n🚀 Servidor rodando em http://localhost:${port}/`);
    console.log(`📡 API PIX disponível em http://localhost:${port}/api/create-pix`);
    console.log(`🏥 Health check em http://localhost:${port}/health`);
    
    if (process.env.FREEPAY_PUBLIC_KEY && process.env.FREEPAY_SECRET_KEY) {
      const mask = (s: string) => s.substring(0, 6) + "..." + s.substring(s.length - 4);
      console.log(`✅ Chaves Freepay configuradas`);
      console.log(`   PK: ${mask(process.env.FREEPAY_PUBLIC_KEY)}`);
      console.log(`   SK: ${mask(process.env.FREEPAY_SECRET_KEY)}`);
    } else {
      console.error("❌ ERRO CRÍTICO: Chaves Freepay NÃO configuradas - PIX não funcionará!");
      console.error("   Configure as variáveis de ambiente no Railway:");
      console.error("   - FREEPAY_PUBLIC_KEY  (ex: pk_live_xxxxxxxxxxxxxxxx)");
      console.error("   - FREEPAY_SECRET_KEY  (ex: sk_live_xxxxxxxxxxxxxxxx)");
      console.error("   Acesse: https://dashboard.freepaybrasil.com > Configurações > Chaves de API");
    }

    if (process.env.FREEPAY_POSTBACK_URL) {
      console.log(`🔗 Postback URL: ${process.env.FREEPAY_POSTBACK_URL}`);
    } else {
      const autoUrl = process.env.RAILWAY_PUBLIC_DOMAIN
        ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}/api/webhook`
        : process.env.RAILWAY_STATIC_URL
          ? `${process.env.RAILWAY_STATIC_URL}/api/webhook`
          : `http://localhost:${process.env.PORT || 3000}/api/webhook`;
      console.warn(`⚠️  AVISO: FREEPAY_POSTBACK_URL não configurada`);
      console.warn(`   URL detectada automaticamente: ${autoUrl}`);
      console.warn(`   Para configurar, adicione no Railway: FREEPAY_POSTBACK_URL=${autoUrl}`);
    }
    console.log(`\n`);
  });
}

startServer().catch(console.error);
