# canva-app — gerador de carrosséis para Instagram

Protótipo de app para o **Canva** (Canva Apps SDK) que gera a prévia de um carrossel de Instagram dentro do editor.
Feito com **Vite + JavaScript** e publicado na **Vercel**.

> Estágio: protótipo. Hoje o botão **Gerar Carrossel** mostra uma prévia de exemplo; a geração real de slides ainda será conectada.

## Estrutura

```text
canva-app/
├── package.json          # scripts que rodam o Vite dentro de canva-app/
├── vercel.json           # configuração de deploy na Vercel
└── canva-app/
    ├── index.html
    ├── public/
    │   └── canva-app.js  # app do Canva (CanvaAppsSDK)
    └── src/              # main.js, style.css e componentes
```

## Como rodar

Requisitos: Node.js 18 ou mais novo.

```bash
cd canva-app && npm install && cd ..
npm run dev       # servidor local
npm run build     # gera canva-app/dist
npm run preview   # testa o build
```

## Deploy

A Vercel usa o `vercel.json`: compila com `npm run build` dentro de `canva-app/` e publica `canva-app/dist`.
