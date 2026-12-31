# Colin Maloney's portfolio

A one-page Next.js site showing three projects: RAG from scratch, ReceptaDesk and Telco Churn. It is fully static, so it needs no server, database or environment variables.

## Run it

```bash
npm install
npm run dev
```

## Change things

| To change | Edit |
|---|---|
| Links, including the two that aren't live yet | `data/site.ts` |
| Project write-ups and numbers | `app/page.tsx` |
| Colours and layout | `app/globals.css` |
| The plane and banner | `components/BannerPlane.tsx` |
| The sample text conversation | `components/TextThread.tsx` |

When the Telco Churn visualization is live, set `churnVisualization` in `data/site.ts`. The "building next" line turns into a button. `ragExplorer` works the same way.

## Refresh the RAG data

The reranking chart uses real results from the [RAG repo](https://github.com/colinpmaloney/RAG), copied into `data/rag.json`. With that repo checked out next to this one:

```bash
node scripts/export-rag.mjs ../RAG
```

## Deploy

Import the repo at [vercel.com/new](https://vercel.com/new) and keep the default settings.
