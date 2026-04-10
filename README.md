# Supreme Sports - E-commerce de Camisas de Futebol

Uma loja online moderna e elegante para venda de camisas de futebol com integração de pagamento PIX via Freepay.

## 🚀 Características

- **Catálogo de Produtos**: Camisas de seleções e times com imagens em alta qualidade
- **Carrinho Inteligente**: Sistema de carrinho com promoções automáticas
- **Promoções Ativas**:
  - Leve 3, Pague 2
  - Leve 5, Pague 3
- **Checkout Completo**: Formulário com validação de dados pessoais e endereço
- **Order Bump**: Ofertas adicionais durante o checkout
- **Pagamento PIX**: Integração com Freepay para recebimento de pagamentos
- **Design Responsivo**: Otimizado para desktop, tablet e mobile
- **Personalização**: Opção de personalizar camisas com nome e número

## 🛠️ Stack Tecnológico

- **Frontend**: React 19 + TypeScript + Vite
- **UI Components**: Radix UI + Tailwind CSS
- **Backend**: Express.js
- **Roteamento**: Wouter
- **Validação**: React Hook Form + Zod
- **Notificações**: Sonner
- **Pagamento**: Freepay API (PIX)

## 📋 Pré-requisitos

- Node.js 18+
- pnpm (ou npm/yarn)
- Conta na Freepay (para chaves de API)

## 🔧 Instalação Local

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/supreme-sports.git
cd supreme-sports

# Instalar dependências
pnpm install

# Configurar variáveis de ambiente
cp .env.example .env.local
# Editar .env.local com suas chaves da Freepay

# Iniciar em desenvolvimento
pnpm run dev

# Acessar em http://localhost:3000
```

## 🚀 Deploy na Railway

### Opção 1: Via GitHub (Recomendado)

1. **Fazer push do código para GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/seu-usuario/supreme-sports.git
   git branch -M main
   git push -u origin main
   ```

2. **Conectar Railway ao GitHub**:
   - Acessar [railway.app](https://railway.app)
   - Clicar em "New Project"
   - Selecionar "Deploy from GitHub"
   - Autorizar e selecionar o repositório `supreme-sports`

3. **Configurar Variáveis de Ambiente**:
   - Na dashboard da Railway, ir para "Variables"
   - Adicionar as seguintes variáveis:
     ```
     NODE_ENV=production
     FREEPAY_PUBLIC_KEY=sua_chave_publica
     FREEPAY_SECRET_KEY=sua_chave_secreta
     FREEPAY_POSTBACK_URL=https://seu-dominio-railway.app/api/webhook
     ```

4. **Deploy Automático**:
   - Railway fará deploy automático a cada push na branch `main`

### Opção 2: Via CLI da Railway

```bash
# Instalar CLI
npm i -g @railway/cli

# Fazer login
railway login

# Criar novo projeto
railway init

# Fazer deploy
railway up

# Obter URL do projeto
railway open
```

## 📝 Variáveis de Ambiente

Veja `.env.example` para a lista completa de variáveis necessárias:

- `NODE_ENV`: Ambiente (production/development)
- `PORT`: Porta do servidor (padrão: 3000)
- `FREEPAY_PUBLIC_KEY`: Chave pública da Freepay
- `FREEPAY_SECRET_KEY`: Chave secreta da Freepay
- `FREEPAY_POSTBACK_URL`: URL para receber confirmações de pagamento

## 🏗️ Estrutura do Projeto

```
supreme-sports/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas (Home, ProductDetail, Checkout)
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── contexts/      # Context API (Cart, Theme)
│   │   ├── data/          # Dados dos produtos
│   │   └── hooks/         # Custom hooks
│   └── index.html
├── server/                 # Backend Express
│   └── index.ts
├── shared/                 # Código compartilhado
├── package.json
├── vite.config.ts
├── Procfile               # Configuração para Railway
├── railway.json           # Configuração Railway
└── README.md
```

## 💳 Fluxo de Pagamento

1. Cliente adiciona produtos ao carrinho
2. Clica em "Finalizar Compra"
3. Preenche formulário com dados pessoais e endereço
4. Pode adicionar produtos via Order Bump
5. Clica em "Finalizar Pedido"
6. Sistema envia dados para API Freepay
7. Freepay gera código PIX
8. Cliente escaneia código PIX e realiza pagamento
9. Confirmação é enviada via webhook

## 📞 Suporte

Para dúvidas sobre a integração com Freepay, consulte:
- [Documentação Freepay](https://docs.freepaybrasil.com)
- [Dashboard Freepay](https://dashboard.freepaybrasil.com)

## 📄 Licença

MIT

## 👨‍💻 Desenvolvido por

Supreme Sports Team

---

**Pronto para vender!** 🎉
