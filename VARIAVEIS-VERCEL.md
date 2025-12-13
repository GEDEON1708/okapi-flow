# Environment Variables para Vercel - Okapi Flow

## 🔑 Copie e cole EXATAMENTE assim no Vercel:

### Nome: DATABASE_URL
### Valor:
```
postgresql://postgres:aTyS1HEvu7yl2JML@db.xizqejxbilhlonqtwsit.supabase.co:5432/postgres
```

### Nome: NEXTAUTH_SECRET  
### Valor:
```
okapi-flow-super-secret-key-authentication-2025-secure-gedeon-okapi
```

### Nome: NEXTAUTH_URL
### Valor:
```
https://okapi-flow.vercel.app
```
*(Ajuste o domínio quando souber o real)*

### Nome: ENCRYPTION_KEY
### Valor:
```
okapi-flow-encryption-secure-key-data-protection-2025-gedeon-okapi
```

### Nome: MERCADO_PAGO_ACCESS_TOKEN
### Valor:
```
TEST-development-token-simulation-okapi-flow-2025
```

## ⚠️ IMPORTANTE:
- Cole cada valor SEM aspas
- SEM espaços antes/depois
- Uma variável por vez
- Não inclua quebras de linha

## 🎯 Se ainda der erro, use estes valores mais simples:

**NEXTAUTH_SECRET:**
```
my-super-secret-key-32-chars-long
```

**ENCRYPTION_KEY:**
```
my-encryption-key-32-chars-long-ok
```

**NEXTAUTH_URL:**
```
http://localhost:3000
```
*(Mude depois para o domínio real)*