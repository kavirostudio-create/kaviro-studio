# Kaviro Studio site

Canonical site: https://kavirostudio.com/
Canonical arcade: https://kavirostudio.com/games/
Repository: https://github.com/kavirostudio-create/kaviro-studio

Production source for the 2026-12-31 rebuild:

- `index.html` — homepage with one-move Prism Drift demo, visual work cards,
  services, How we use AI, founder and one public contact
  (`info@kavirostudio.com`).
- `assets/` — KS mark, favicon, work imagery, founder photo and OG image.
- `games/` — catalogue with featured games, search, filters, Surprise me,
  favourites, procedural covers, manifest and all 85 games.
- `sitemap.xml` — homepage, `/games/` and all 85 game URLs.
- `robots.txt`, `CNAME`, `.nojekyll` — Pages/SEO configuration.
- Legacy root images are retained so older links do not break.

Services and pilot prices shown on the homepage:

- Branded browser games — from €290.
- Interactive demos and AI prototypes — from €590.
- Mobile/web MVP prototypes — fixed quote after scope.
- Portfolio and product websites — from €490.

Publishing uses the Sprite `second-shift` GitHub connector. Do not publish
with hundreds of parallel blob requests: GitHub secondary rate limits apply.
Use the resume-safe publisher in the rebuild report and verify the live site,
`/games/`, all 85 game URLs and subresources after deployment.
