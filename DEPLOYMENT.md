# 🚀 Guia de Deployment na Railway

Este documento fornece um passo a passo completo para fazer deploy do Supreme Sports na Railway.

## 📋 Pré-requisitos

- Conta GitHub com o repositório criado
- Conta na Railway ([railway.app](https://railway.app))
- Chaves de API da Freepay (obtenha em [freepaybrasil.com](https://freepaybrasil.com))

## 🔑 Passo 1: Obter Chaves da Freepay

1. Acesse [dashboard.freepaybrasil.com](https://dashboard.freepaybrasil.com)
2. Faça login com sua conta
3. Vá para "Configurações" → "Chaves de API"
4. Copie:
   - **Public Key**: `pk_live_xxxxx...`
   - **Secret Key**: `sk_live_xxxxx...`

## 📦 Passo 2: Preparar o Repositório GitHub

### 2.1 Inicializar Git (se não tiver feito ainda)

```bash
cd supreme-sports
git init
git add .
git commit -m "Initial commit: Supreme Sports e-commerce"
```

### 2.2 Criar Repositório no GitHub

1. Acesse [github.com/new](https://github.com/new)
2. Nome: `supreme-sports`
3. Descrição: "E-commerce de camisas de futebol com integração PIX"
4. Deixe como **Public** (ou Private, conforme preferir)
5. Clique em "Create repository"

### 2.3 Fazer Push para GitHub

```bash
git remote add origin https://github.com/SEU_USUARIO/supreme-sports.git
git branch -M main
git push -u origin main
```

## 🚄 Passo 3: Conectar Railway ao GitHub

### 3.1 Acessar Railway

1. Vá para [railway.app](https://railway.app)
2. Clique em "Dashboard"
3. Clique em "New Project"

### 3.2 Selecionar Deploy from GitHub

1. Clique em "Deploy from GitHub"
2. Autorize a Railway a acessar sua conta GitHub
3. Selecione o repositório `supreme-sports`
4. Clique em "Deploy"

## ⚙️ Passo 4: Configurar Variáveis de Ambiente

### 4.1 Na Dashboard da Railway

1. Acesse seu projeto no Railway
2. Clique na aba "Variables"
3. Clique em "New Variable"
4. Adicione as seguintes variáveis:

| Variável | Valor | Descrição |
|----------|-------|-----------|
| `NODE_ENV` | `production` | Ambiente de produção |
| `FREEPAY_PUBLIC_KEY` | `pk_live_xxxxx...` | Chave pública da Freepay |
| `FREEPAY_SECRET_KEY` | `sk_live_xxxxx...` | Chave secreta da Freepay |
| `FREEPAY_POSTBACK_URL` | `https://seu-dominio.railway.app/api/webhook` | URL para webhooks |

### 4.2 Obter URL do Domínio

1. Na dashboard, vá para "Settings"
2. Procure por "Domains"
3. Clique em "Generate Domain"
4. Copie o domínio gerado (ex: `supreme-sports-production.up.railway.app`)
5. Use este domínio para atualizar `FREEPAY_POSTBACK_URL`

## 🔄 Passo 5: Verificar Deploy

### 5.1 Monitorar o Build

1. Na dashboard, vá para "Deployments"
2. Acompanhe o progresso do build
3. Verifique os logs para erros

### 5.2 Testar a Aplicação

1. Acesse seu domínio da Railway
2. Verifique se o site carrega corretamente
3. Teste o fluxo de compra até o checkout
4. Verifique se os dados são enviados para a API

## 🔄 Passo 6: Configurar Webhooks da Freepay (Opcional)

Para receber confirmações de pagamento:

1. Acesse [dashboard.freepaybrasil.com](https://dashboard.freepaybrasil.com)
2. Vá para "Webhooks"
3. Clique em "Adicionar Webhook"
4. URL: `https://seu-dominio.railway.app/api/webhook`
5. Selecione eventos: `payment.confirmed`, `payment.failed`
6. Salve

## 📝 Passo 7: Atualizações Futuras

Qualquer push para a branch `main` do GitHub acionará um novo deploy automático:

```bash
# Fazer mudanças
git add .
git commit -m "Descrição das mudanças"
git push origin main

# Railway fará deploy automaticamente
```

## 🐛 Troubleshooting

### Build Falha

**Problema**: Build falha com erro de dependências

**Solução**:
```bash
# Limpar cache local
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm run build
```

### Aplicação não inicia

**Problema**: Erro "Cannot find module"

**Solução**:
1. Verifique se todas as dependências estão no `package.json`
2. Verifique se o `Procfile` está correto
3. Verifique os logs no Railway

### Erro de Variáveis de Ambiente

**Problema**: "FREEPAY_PUBLIC_KEY is not defined"

**Solução**:
1. Verifique se as variáveis foram adicionadas corretamente no Railway
2. Reinicie o deploy: Railway → Deployments → Redeploy
3. Aguarde alguns minutos para as variáveis serem carregadas

### Erro ao Processar Pagamento

**Problema**: "invalid_amount" ou erro na API Freepay

**Solução**:
1. Verifique se as chaves da Freepay estão corretas
2. Verifique se o domínio está correto em `FREEPAY_POSTBACK_URL`
3. Consulte os logs da Railway para mais detalhes

## 📊 Monitoramento

### Ver Logs

```bash
# Via CLI da Railway
railway logs

# Via Dashboard
Railway → Deployments → Logs
```

### Métricas

1. Na dashboard, vá para "Metrics"
2. Monitore:
   - CPU Usage
   - Memory Usage
   - Network I/O
   - Requests

## 🔐 Segurança

- ✅ Todas as chaves de API estão em variáveis de ambiente
- ✅ Nunca commitar `.env` no Git
- ✅ HTTPS habilitado automaticamente pela Railway
- ✅ Dados de pagamento processados via Freepay (PCI compliant)

## 📞 Suporte

- **Railway**: [docs.railway.app](https://docs.railway.app)
- **Freepay**: [docs.freepaybrasil.com](https://docs.freepaybrasil.com)
- **Node.js**: [nodejs.org](https://nodejs.org)

---

**Pronto para vender online!** 🎉
