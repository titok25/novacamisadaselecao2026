# 📡 Documentação da API - Supreme Sports

## Endpoints Disponíveis

### POST `/api/create-pix`

Cria uma transação PIX para pagamento.

#### Request

```json
{
  "amount": 32970,
  "customer": {
    "name": "João Silva",
    "email": "joao@example.com",
    "document": "12345678901",
    "phone": "(11) 98765-4321"
  },
  "items": [
    {
      "name": "Camisa Seleção Brasileira",
      "quantity": 3,
      "unit_price": 10990
    }
  ],
  "metadata": {
    "address": "Rua das Flores, 123 - Centro, São Paulo/SP",
    "cep": "01310-100"
  }
}
```

#### Response (Sucesso)

```json
{
  "success": true,
  "data": {
    "transactionId": "txn_1234567890",
    "pixCode": "00020101021226870014br.gov.bcb.pix...",
    "calculatedAmount": 32970,
    "qrCode": "data:image/png;base64,iVBORw0KGgoAAAANS..."
  }
}
```

#### Response (Erro)

```json
{
  "error": "invalid_amount",
  "detail": "Amount must be greater than 0"
}
```

#### Parâmetros

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `amount` | number | Sim | Valor em centavos (ex: 32970 = R$ 329,70) |
| `customer.name` | string | Sim | Nome completo do cliente |
| `customer.email` | string | Sim | E-mail do cliente |
| `customer.document` | string | Sim | CPF ou CNPJ (apenas dígitos) |
| `customer.phone` | string | Não | Telefone do cliente |
| `items` | array | Não | Lista de itens do pedido |
| `items[].name` | string | Sim | Nome do item |
| `items[].quantity` | number | Sim | Quantidade |
| `items[].unit_price` | number | Sim | Preço unitário em centavos |
| `metadata` | object | Não | Dados adicionais |

#### Códigos de Erro

| Código | Descrição |
|--------|-----------|
| 400 | `invalid_amount` - Valor inválido ou zero |
| 500 | `freepay_keys_missing` - Chaves de API não configuradas |
| 500 | `internal_error` - Erro interno do servidor |

## Exemplos de Uso

### JavaScript/Fetch

```javascript
const createPixPayment = async (orderData) => {
  const response = await fetch('/api/create-pix', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      amount: orderData.totalPrice,
      customer: {
        name: orderData.customerName,
        email: orderData.customerEmail,
        document: orderData.cpf,
        phone: orderData.phone
      },
      items: orderData.items.map(item => ({
        name: item.title,
        quantity: item.quantity,
        unit_price: item.price
      })),
      metadata: {
        address: orderData.address,
        cep: orderData.cep
      }
    })
  });

  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Erro ao processar pagamento');
  }

  return data;
};
```

### cURL

```bash
curl -X POST http://localhost:3000/api/create-pix \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 32970,
    "customer": {
      "name": "João Silva",
      "email": "joao@example.com",
      "document": "12345678901",
      "phone": "(11) 98765-4321"
    },
    "items": [
      {
        "name": "Camisa Seleção",
        "quantity": 3,
        "unit_price": 10990
      }
    ]
  }'
```

## Fluxo de Pagamento

```
┌─────────────────┐
│   Cliente       │
│   Checkout      │
└────────┬────────┘
         │
         │ POST /api/create-pix
         ▼
┌─────────────────┐
│   Supreme       │
│   Sports API    │
└────────┬────────┘
         │
         │ Valida dados
         │ Formata para Freepay
         │
         ▼
┌─────────────────┐
│   Freepay API   │
│   (PIX)         │
└────────┬────────┘
         │
         │ Retorna QR Code
         │ e Código PIX
         │
         ▼
┌─────────────────┐
│   Cliente       │
│   Escaneia QR   │
│   Paga via PIX  │
└─────────────────┘
```

## Variáveis de Ambiente Necessárias

```bash
# Freepay API
FREEPAY_PUBLIC_KEY=pk_live_xxxxx
FREEPAY_SECRET_KEY=sk_live_xxxxx
FREEPAY_POSTBACK_URL=https://seu-dominio.com/api/webhook

# Server
NODE_ENV=production
PORT=3000
```

## Tratamento de Erros

### Validação de CPF

O sistema valida automaticamente o CPF:
- Aceita com ou sem formatação (123.456.789-01 ou 12345678901)
- Remove caracteres especiais automaticamente
- Detecta tipo de documento (CPF = 11 dígitos, CNPJ = 14 dígitos)

### Normalização de Valores

- Valores podem ser enviados como número ou string
- Suporta formatação brasileira (R$ 329,70)
- Converte automaticamente para centavos

### Retry e Timeout

- Timeout padrão: 30 segundos
- Sem retry automático (implementar no cliente)
- Erros de rede retornam status 500

## Segurança

- ✅ HTTPS obrigatório em produção
- ✅ Chaves de API em variáveis de ambiente
- ✅ Validação de entrada em todos os campos
- ✅ Dados sensíveis não são logados
- ✅ Conformidade com PCI DSS via Freepay

## Rate Limiting

Atualmente sem rate limiting. Implementar conforme necessário:
- Recomendado: 100 requisições por minuto por IP
- Usar middleware como `express-rate-limit`

## Webhooks (Freepay)

Para receber confirmações de pagamento, configure webhooks em:
https://dashboard.freepaybrasil.com/webhooks

**Eventos suportados**:
- `payment.confirmed` - Pagamento confirmado
- `payment.failed` - Pagamento falhou
- `payment.expired` - QR Code expirou

---

**Última atualização**: Abril 2026
