# 🛍️ Okapi Flow - E-commerce Premium

> Uma plataforma completa de e-commerce focada em moda masculina premium, desenvolvida com as mais modernas tecnologias web.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)

## ✨ Características

- 🚀 **Performance otimizada** com Next.js 14 e App Router
- 🎨 **Design responsivo** com Tailwind CSS e Framer Motion
- 🔐 **Autenticação completa** com NextAuth.js
- 💳 **Pagamentos integrados** com Mercado Pago (PIX + Cartão)
- 📱 **Mobile-first** com navegação adaptativa
- 🛒 **Carrinho avançado** com estado global
- 🔍 **Busca inteligente** com filtros dinâmicos
- 📊 **SEO otimizado** com metadata e structured data

## 🛠️ Stack Tecnológica

### Frontend
- **Framework:** Next.js 14.2.15 com App Router
- **Linguagem:** TypeScript 5.6.3
- **Estilização:** Tailwind CSS 3.4.1
- **Animações:** Framer Motion 11.11.17
- **Ícones:** Lucide React 0.451.0
- **Estado:** Zustand 5.0.1

### Backend & Database
- **ORM:** Prisma 5.22.0
- **Database:** PostgreSQL
- **Autenticação:** NextAuth.js 4.24.10
- **Criptografia:** bcryptjs 2.4.3

### Pagamentos & Integrações
- **Pagamentos:** Mercado Pago SDK
- **QR Code:** qrcode 1.5.4
- **Notificações:** React Hot Toast 2.4.1

### Desenvolvimento
- **Build Tool:** Next.js Compiler
- **Linting:** ESLint com configuração Next.js
- **Formatação:** Prettier
- **Tipagem:** TypeScript strict mode

## 🚀 Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/seu-usuario/okapi-flow.git
cd okapi-flow
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure as variáveis de ambiente:**
```bash
cp .env.example .env.local
```

4. **Configure o banco de dados:**
```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

5. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

## ⚙️ Configuração

### Variáveis de Ambiente

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/okapi_flow"

# NextAuth
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth (opcional)
GOOGLE_ID="your-google-client-id"
GOOGLE_SECRET="your-google-client-secret"

# Mercado Pago
MERCADO_PAGO_ACCESS_TOKEN="your-mercado-pago-token"

# Encryption
ENCRYPTION_KEY="your-encryption-key"
```

## 📱 Funcionalidades

### 🏪 E-commerce
- Catálogo completo de produtos
- Sistema de categorias e filtros
- Carrinho de compras persistente
- Lista de desejos (wishlist)
- Cálculo automático de frete
- Descontos progressivos

### 👤 Usuários
- Registro e login
- Perfil personalizado
- Histórico de pedidos
- Endereços salvos
- Autenticação social (Google)

### 💰 Pagamentos
- PIX com QR Code
- Cartões de crédito/débito
- Parcelamento até 12x
- Confirmação automática via webhook

### 📊 Admin
- Gestão de produtos
- Controle de estoque
- Relatórios de vendas
- Gestão de usuários

## 🎨 Design System

### Cores
- **Primary:** Blue (#3b82f6)
- **Secondary:** Purple (#8b5cf6) 
- **Accent:** Indigo (#6366f1)
- **Gray Scale:** Slate palette

### Tipografia
- **Headings:** Playfair Display
- **Body:** Montserrat
- **UI:** System fonts

### Componentes
- Design system consistente
- Componentes reutilizáveis
- Variants e estados
- Acessibilidade integrada

## 📚 Scripts

```json
{
  "dev": "next dev",
  "build": "next build", 
  "start": "next start",
  "lint": "next lint",
  "db:push": "prisma db push",
  "db:seed": "prisma db seed",
  "db:studio": "prisma studio"
}
```

## 🚀 Deploy

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel --prod
```

### Outras Plataformas
- **Railway:** Banco PostgreSQL incluído
- **Netlify:** Com Netlify Functions
- **AWS Amplify:** Integração completa AWS

## 📈 Performance

- **Core Web Vitals:** Otimizado
- **Lighthouse Score:** 90+
- **Bundle Size:** Otimizado com code splitting
- **SEO:** Metadata completa e structured data

## 🔒 Segurança

- Autenticação JWT segura
- Criptografia de dados sensíveis
- Validação server-side
- Rate limiting implementado
- HTTPS obrigatório em produção

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🤝 Contribuição

1. Fork o projeto
2. Crie sua feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Contato

- **Email:** contato@okapiflow.com
- **Website:** [okapiflow.com](https://okapiflow.com)
- **LinkedIn:** [linkedin.com/company/okapiflow](https://linkedin.com/company/okapiflow)

---

<p align="center">
  Feito com ❤️ para revolucionar o e-commerce de moda masculina
</p>
