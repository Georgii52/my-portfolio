# cv-site

Personal CV page — static, no build step. English by default, Russian via the EN/RU switch or `?lang=ru`.

- `index.html` — layout and rendering
- `content.js` — all text, EN and RU
- `favicon.svg`, `apple-touch-icon.png`, `icon-512.png` — icons

Analytics: Vercel Web Analytics is wired in `index.html` — enable it in the Vercel project → Analytics. Locally `/_vercel/insights/script.js` gives 404, that is expected.
