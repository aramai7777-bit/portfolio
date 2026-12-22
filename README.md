# Portfolio — Anas Mohamed Abdallah

Personal portfolio site: front-end developer, Egypt.

## Stack

Next.js 14 (App Router) + React 18, plain CSS in `app/globals.css`. No UI library, no runtime dependencies.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into ./out
```

`next.config.mjs` sets `output: 'export'`, so `npm run build` produces a fully static site in `out/` that can be hosted anywhere (Vercel, GitHub Pages, Netlify).

## Content

- `app/page.jsx` — every section and all project/contact data.
- `public/Anas-Mohamed-Abdallah-CV.pdf` — the CV served by the download buttons.

## Structure

Hero · Selected work (4 projects, 3 live demos) · Other work · About · Skills · Education · Contact.
