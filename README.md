# aathikmp.netlify.app

Personal portfolio of **Aathi Kesava Moorthi P**, AI Engineer (LLM applications, RAG, agentic AI, AI evaluation, LLMOps).

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4. It's a static, single-page site with no backend and no third-party form services.

## Editing content

All copy lives in [`src/data/profile.ts`](src/data/profile.ts). Update that file and the résumé PDF in `public/` together so the site and the résumé never disagree.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
```

## Deploy

Netlify: build command `npm run build`, publish directory `dist`.
