# Bomyung Lee — Portfolio

React 18 + TypeScript + Vite, with three.js for the bass on the home page. No CSS framework: the design system lives in `src/system` (tokens, base styles, motion values).

## Run it

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Build it

```bash
npm run build
```

The finished site is in `dist/`. Every path in it is relative (`base: './'` in `vite.config.ts`), so the folder works at any address: a domain, a GitHub Pages project site such as `leebom22.github.io/portfolio/`, Netlify, or a plain folder.

## Publish it

**GitHub Pages, automatic**
The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. Turn it on once: in the repository, Settings → Pages → Source: "GitHub Actions".

**GitHub Pages, by hand**
1. Create a repository on GitHub, for example `portfolio`.
2. Upload the contents of `dist/` (not the folder itself) to the repository's main branch. Keep the empty `.nojekyll` file if it is there.
3. In the repository, open Settings → Pages, choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://<username>.github.io/portfolio/`.

**Netlify**
Drag the `dist/` folder onto https://app.netlify.com/drop.

## Where things are

| Path | What |
|---|---|
| `src/shell` | Header, routes, page transitions |
| `src/home` | Hero (3D bass in `bass/`), the ticker, the setlist |
| `src/case` | The parts every case study is built from, the symbol set and the illustrated diagrams |
| `src/work` | Making Waves, The Voyage, ThinkWise, Bus Stop, Prototyping Lab |
| `src/archive` | The Graphic Archive record shop |
| `src/pages` | About and Contact |
| `src/content` | Text and lists shared across pages (work list, archive records) |
| `public` | Images, fonts (SIL Open Font License, licences included), the résumé PDF |

Routes use a hash (`/#/work/making-waves`), so any static host can serve every page without extra setup.
