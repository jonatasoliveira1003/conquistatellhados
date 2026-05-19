# Confiança Telhados — React + Vite SPA

Site institucional da Confiança Telhados, pronto para deploy na Vercel.

## Stack

- React 19 + Vite 7
- Tailwind CSS v4
- Framer Motion
- Lucide Icons
- TypeScript

Sem SSR, sem Cloudflare Workers, sem TanStack Start. SPA puro.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:5173.

## Build de produção

```bash
npm run build
```

Gera a pasta `dist/` com `index.html` + assets.

Para testar o build localmente:

```bash
npm run preview
```

## Deploy na Vercel

### Opção 1 — via GitHub (recomendado)

1. Crie um repositório no GitHub:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/confianca-telhados.git
   git push -u origin main
   ```

2. Acesse https://vercel.com/new e clique em **Import Project**.
3. Selecione o repositório. A Vercel detecta o framework Vite automaticamente.
4. Clique em **Deploy**. Pronto.

### Opção 2 — via Vercel CLI

```bash
npm i -g vercel
vercel
```

## Configuração de deploy

Já incluída em `vercel.json`:

- `outputDirectory: dist` — evita o erro "No Output Directory Found".
- `rewrites` para `/index.html` — evita 404 em refresh de rotas SPA.

## Estrutura

```
src/
├── assets/          # Imagens (logo, hero, projetos, depoimentos)
├── components/      # Header, WhatsApp
├── pages/           # Home.tsx (landing principal)
├── App.tsx
├── main.tsx
└── index.css        # Tailwind + tokens de design
```

## WhatsApp

O número está em `src/components/WhatsApp.tsx` na constante `WA_URL`.
