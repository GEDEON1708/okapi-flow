# ⚠️ IMPORTANTE - Configuração de Credenciais Google OAuth

As credenciais do Google OAuth foram salvas **localmente** no arquivo `.env` e não devem ser commitadas no repositório.

## Como Configurar no Vercel (SEGURO):

1. **Não clone credenciais do GitHub** - elas estão apenas no `.env` local
2. **Acesse Vercel Dashboard**: https://vercel.com/dashboard/projects
3. **Selecione projeto "okapi-flow"**
4. **Vá para Settings → Environment Variables**
5. **Adicione estas variáveis:**

| Chave | Valor |
|-------|-------|
| GOOGLE_ID | `[Cole aqui o Client ID]` |
| GOOGLE_SECRET | `[Cole aqui o Client Secret]` |

6. **Clique em "Save"** - Vercel fará rebuild automático
7. **Teste em https://okapi-flow.vercel.app**

---

## Status Atual:

✅ **Google OAuth**: Pronto - apenas precisa das credenciais no Vercel
❌ **Facebook OAuth**: Removido (será configurado depois)
✅ **Produtos**: 89 produtos com múltiplas cores
✅ **Performance**: Otimizado (animações removidas)
✅ **Database**: Neon PostgreSQL (conectado)

## Próximas Etapas:

1. Configurar GOOGLE_ID e GOOGLE_SECRET no Vercel
2. Testar login com Google
3. (Opcional) Configurar Facebook OAuth depois
4. Monitorar Speed Insights
