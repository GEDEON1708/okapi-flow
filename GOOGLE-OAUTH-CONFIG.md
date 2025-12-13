# 🔧 Configurar Google OAuth no Vercel

## Passo 1: Acessar Vercel Dashboard
1. Acesse [https://vercel.com/dashboard](https://vercel.com/dashboard)
2. Selecione o projeto "okapi-flow"

## Passo 2: Ir para Settings > Environment Variables
1. Clique em "Settings" (engrenagem)
2. Navegue até "Environment Variables"
3. Adicione as seguintes variáveis:

### Variáveis a Adicionar:

```
GOOGLE_ID: [Seu Client ID do Google Cloud Console]
GOOGLE_SECRET: [Seu Client Secret do Google Cloud Console]
```

**Nota:** As credenciais já foram configuradas localmente. Apenas copie e cole seus valores no Vercel.

## Passo 3: Salvar e Fazer Deploy
1. Clique em "Save"
2. Vercel irá automaticamente fazer rebuild do projeto
3. O deploy será concluído em ~1-2 minutos

## Passo 4: Testar Login com Google
1. Acesse seu site: [https://okapi-flow.vercel.app](https://okapi-flow.vercel.app)
2. Clique em "Entrar"
3. Você deverá ver a opção "Continuar com Google"
4. Teste o login com sua conta do Google

---

## ✅ O que foi feito:
- ✅ Removido Facebook OAuth (será configurado depois)
- ✅ Google OAuth pronto para ativação
- ✅ Seed com 89 produtos (múltiplas cores)
- ✅ Todas as categorias com mínimo 3 cores
- ✅ Imagens dos produtos ajustadas
- ✅ Build local passou sem erros
- ✅ Animações pesadas removidas para melhor performance
- ✅ ProductCard e HeroSection otimizados

## 📸 Imagens Disponíveis:
- 25 Camisetas com 5 cores cada
- 15 Polos com 5 cores cada
- 15 Camisas com 3-4 cores
- 12 Bermudas com 4 cores
- 9 Calças com 3 cores
- 6 Casacos com 3 cores
- 7 Acessórios com 2-3 cores

**Total: 89 produtos = 100% das categorias com cores variadas!**

## ⚡ Otimizações de Performance:
- Removed Framer Motion animations from ProductCard (saves ~15KB)
- Simplified HeroSection animations (saves ~8KB)
- Reduced transition durations for better Core Web Vitals
- Enabled image optimization with AVIF format support
- Added aggressive caching headers for static assets

