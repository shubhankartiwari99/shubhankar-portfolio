# shubhankar-tiwari.vercel.app

Source for my portfolio site: **[shubhankar-tiwari.vercel.app](https://shubhankar-tiwari.vercel.app)**

I'm Shubhankar Tiwari, an M.S. in Artificial Intelligence student at Columbia (Finance & Operations, Dec 2027) after four years of backend engineering at Bank of America. The site covers my Columbia projects, earlier ML work, experience and writing.

## What's on the site

- **Columbia, Fall 2026:** four team projects, each with the part I built
  - AI Investment Committee (Agentic AI): multi-agent stock and portfolio assistant; I built the fact checker and market briefer
  - Small Models, Real Tools (NLP): fine-tuning Qwen2.5 0.5B and 1.5B to call tools; I led training
  - YellowGrid (ML for OR & FE): hourly NYC taxi demand forecasting across 262 zones; I built the validation, evaluation and final notebook
  - Price Forecasts for EV Charging (AI for OR & FE): day-ahead electricity price forecasting judged by charging cost, with Sarthak
- **Independent projects** from 2020 to 2026, each with its own case study page
- **Experience** at Bank of America, HighRadius and The Sparks Foundation
- **Blog**, an RSS feed, and a small terminal you can type commands into
- **Résumé** as a PDF in `public/`

## Stack

- [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript
- Tailwind CSS 4 and Framer Motion
- Content lives in `src/data/projects.ts` and `src/data/posts.ts`; every project and post page is generated at build time
- Deployed on Vercel; `main` goes to production

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Layout

```
src/
  app/          pages: home, /projects/[slug], /blog/[slug], feed, sitemap
  components/   sections of the home page (Hero, About, Projects, Experience, ...)
  data/         projects and posts
public/         photos, project images, résumé
```

## Contact

[st3907@columbia.edu](mailto:st3907@columbia.edu) · [LinkedIn](https://www.linkedin.com/in/shubhankar-tiwari-514040165/) · [Kaggle](https://www.kaggle.com/shubhankartiwari) · [GitHub](https://github.com/shubhankartiwari99)
