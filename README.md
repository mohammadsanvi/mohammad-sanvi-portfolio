# Mohammad Sanvi — Portfolio

A fully responsive personal portfolio for **Mohammad Sanvi**, a junior MERN stack developer focused on the frontend. Built with React 19, React Router, Motion and Vite, with a warm editorial light theme and a full dark theme.

## Highlights

- **Pages:** Home, Work, three case studies (`/work/eventvista`, `/work/roomsynest`, `/work/wandernest`), About, Contact and a friendly 404.
- **Light & dark themes:** persisted in `localStorage` (`sanvi-theme`) and applied before first paint, so there is no flash on reload. The theme color also follows the system preference on first visit.
- **Motion with care:** subtle page/reveal transitions, a scrolling tech marquee, animated hero accents and a scroll progress bar. Everything respects `prefers-reduced-motion`.
- **Accessible by default:** skip link, semantic landmarks, visible `:focus-visible` rings, 44px touch targets, labelled controls, focus-managed mobile menu (focus trap, Escape to close, scroll lock, focus return), and automated axe checks pass on every route in both themes.
- **Mobile menu:** rendered in a portal, closes on Escape, backdrop click, route change or viewport resize.
- **Contact page:** client-side validated form (focuses the first invalid field, wires errors with `aria-describedby`), copy-email button with clipboard fallback, and direct contact/social links. Submitting a valid form opens the visitor's email app with a prefilled message via `mailto:` — there is no backend.
- **Self-contained assets:** fonts (Bricolage Grotesque, Instrument Sans, JetBrains Mono), images and the resume PDF are all served locally; no external font or image CDNs.
- **SEO & sharing:** per-page titles/descriptions, Open Graph and Twitter meta, `Person` JSON-LD and a custom favicon.

## Tech stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- [React Router 7](https://reactrouter.com/) (`BrowserRouter`, or `HashRouter` for portable static builds)
- [Motion](https://motion.dev/) for animation
- [Lucide](https://lucide.dev/) + [React Icons](https://react-icons.github.io/react-icons/) for icons
- Local Fontsource variable fonts
- Plain CSS with design tokens (no CSS framework)

## Getting started

Requires Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev        # start dev server at http://localhost:5173
pnpm lint       # run ESLint
pnpm build      # production build into dist/
pnpm preview    # serve the production build at http://localhost:4173
```

## Editing content

Almost everything lives in a single file: **`src/data/portfolio.js`**.

- `profile` — name, role, tagline, email, phone/WhatsApp, social URLs, resume and photo paths.
- `projects` — the three projects: slug (URL), summary, stack, challenges, next steps, live/GitHub links, image and accent color.
- `skillGroups` — skills grouped as Frontend, Backend & data, and Tools.
- `aboutPillars`, `aboutFacts` — the four "about" blocks and quick facts used on the About page.
- `marqueeItems` — items in the scrolling tech strip.

Colors, spacing, typography and dark-theme values are CSS custom properties at the top of `src/styles/global.css`. Page-specific styles live in `src/styles/home.css` and `src/styles/pages.css`.

## Project structure

```text
public/
  favicon.svg            custom spark favicon
  resume.pdf             one-page resume (downloadable from the site)
  robots.txt
  images/                profile photo + project screenshots
scripts/
  generate_resume.py     ReportLab script that produces public/resume.pdf
src/
  App.jsx                routes, skip link, layout shell
  main.jsx               entry point + local fonts + styles
  components/            Header, Footer, ProjectCard, SkillsShowcase, HeroVisual, …
  data/                  portfolio.js (all content), skillIcons.js
  hooks/                 useTheme.js, usePageMeta.js
  pages/                 Home, Work, ProjectDetail, About, Contact, NotFound
  styles/                global.css, home.css, pages.css
```

## Resume PDF

`public/resume.pdf` is generated from the supplied portfolio information with ReportLab (`scripts/generate_resume.py`) and fits on one A4 page. It was created because the original resume file was not included with the content. To regenerate after editing the script:

```bash
pip install reportlab
python3 scripts/generate_resume.py
```

The script writes `public/resume.pdf`. Replace that file directly if you prefer to use your own PDF — the download links will pick it up automatically.

## Deployment

### Standard SPA hosting (recommended)

`pnpm build` produces a `dist/` folder using `BrowserRouter`. Deploy `dist/` to Netlify, Vercel, Cloudflare Pages, Firebase Hosting, GitHub Pages (with a custom 404 fallback) or any static host, and rewrite all unknown paths to `/index.html` so deep links like `/work/wandernest` work on refresh.

Examples:

- **Netlify** — add `public/_redirects` containing `/* /index.html 200`, or a `netlify.toml` redirect.
- **Vercel** — add a rewrite of `/(.*)` to `/index.html`.
- **Firebase Hosting** — add a rewrite of `**` to `/index.html`.
- **Nginx** — `try_files $uri $uri/ /index.html;`.

If the site is served from a sub-path (for example `https://user.github.io/portfolio/`), set the base path:

```bash
VITE_BASE=/portfolio/ pnpm build
```

### Portable static build (no server rewrites needed)

For a single folder that works from any path or even a `file://`-like preview, build with relative asset paths and hash routing:

```bash
VITE_BASE=./ VITE_HASH_ROUTER=true pnpm build
```

URLs then look like `/#/work/wandernest`, and `dist/` can be dropped into any sub-directory or static host without redirect rules.

## Notes

- The contact form is intentionally frontend-only; it composes a `mailto:` draft addressed to `mohammadsanvi.dev@gmail.com`. Connect it to Formspree, EmailJS or your own API if you want direct in-page delivery.
- No education or work-experience history was invented — only the supplied profile, project, skill and about content is used.
- All content, project links and social URLs should be reviewed in `src/data/portfolio.js` before publishing.
