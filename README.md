# cv-site

Personal CV page — static, no build step. English by default, Russian via the EN/RU switch or `?lang=ru`.

- `index.html` — layout and rendering
- `content.js` — all text, EN and RU
- `favicon.svg`, `apple-touch-icon.png`, `icon-512.png` — icons

Local preview: `python3 -m http.server 8080` → http://localhost:8080

Deploy: import the repo in Vercel (Framework preset: Other, no build command, output directory: root) or run `npx vercel --prod`.
