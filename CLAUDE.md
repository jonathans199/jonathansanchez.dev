@AGENTS.md

# jonathansanchez.dev

Portfolio for Jonathan Sanchez: engineering leader, former CTO, drummer. Being rebuilt on the `redesign` branch; `main` still holds the old Pages Router site until launch.

## Read first

- `docs/redesign/04-build-plan.md`: phases, page list, content model, open questions
- `docs/redesign/03-design-direction.md`: approved "drum machine" concept
- `docs/redesign/prototype/`: the approved design in plain HTML. New pages must match it
- `docs/` is planning material, not site code; keep it out of commits unless Jonathan says otherwise

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4 (CSS-first config in `src/app/globals.css`, no `tailwind.config`). Vercel.

```bash
npm run dev     # http://localhost:3002
npm run build
npm run lint
```

## How it fits together

| Path | What it is |
|---|---|
| `src/app/layout.tsx` | Fonts, metadata, colour-scheme head script, dock, footer, colour picker |
| `src/app/globals.css` | Tokens. Colours are CSS variables (`--accent`, `--accent-2`, ...) exposed as `bg-accent`, `text-muted`, etc. |
| `src/lib/site.ts` | Site name, URL, nav, social links, colour schemes |
| `src/lib/drums.ts` | Shared Web Audio drum engine. Browser only; call `startAudio()` from a user gesture |
| `src/components/` | `Dock`, `SiteFooter`, `ColorPicker`; `home/`, `drum-machine/` and `contact/` hold page parts; `projects/` holds the archive row, cover, tech pill and type filter |
| `next.config.ts` | Permanent redirects for old URLs |
| `content/projects/<slug>.md` | One file per project: YAML front matter plus an optional longer story in Markdown. The file name is the URL |
| `content/tech.ts` | Technologies that get a `/tech/<slug>` page. Tech names in projects that are not listed here show as plain labels |
| `src/lib/projects.ts` | Loads and validates projects at build time; a bad field or missing image fails the build with the file name |
| `content/blog/<slug>.md` | One file per post; code is highlighted at build time with Shiki. Images must be real files in `public/` |
| `content/experience.ts` | Jobs for the home sequencer and `/experience` |
| `content/certifications.ts` | Certifications for `/certifications`, the compact list on `/experience` and the home page's Person data; dated ones sort newest first |
| `content/fractional.ts` | Companies, results and offer for `/cto-experience`; listed without dates on purpose |
| `src/app/api/contact/route.ts` | Contact form: Turnstile check, then Resend. Needs `RESEND_API_KEY`, `CF_TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_CF_TURNSTILE_SITE_KEY` |

## Adding a project

`npm run new:project` asks six questions and writes the file. Optional fields: `tagline`, `image` (path in `public/`), `features`, `links` (`live`, `ios`, `android`, `github`, `npm`), `role`, `privateCode`, `collaboration: true` (lists it on /collaborations) with optional `partner: "<team>"`, and `featured: <n>` to show it in "Selected" at position n. Types: Mobile app, Web app, E-commerce, Website, Open source, Design.

## Adding a certification

Add one entry to `content/certifications.ts`: `name`, `issuer`, a one-line `about` of what it covers, and optionally `year` and `url` (a public verify link, which shows a "Verify" link).

## Adding a post

`npm run new:post` asks for a title, description and tags and writes the file with today's date. Optional fields: `mediumUrl`, `image`.

## Rules

- **Colour schemes:** three, picked by the visitor and saved in `localStorage`. Never hard-code an accent colour; use the tokens. Canvases redraw on the `schemechange` window event.
- **Keep old URLs working:** `/projects/[slug]`, `/blog/[slug]` and `/privacy-policy` must not change. Add a redirect in `next.config.ts` for anything removed.
- **SEO:** all text in server HTML, one `h1` per page, real text never baked into images.
- **Accessibility:** WCAG 2.2 AA, every hover has a focus equivalent, respect `prefers-reduced-motion`.
- **Fractional CTO roles carry no dates:** CTO work done while Jonathan is employed elsewhere is listed by name only on `/cto-experience` (`content/fractional.ts`), without dates or "current". Never add those roles to `content/experience.ts`, the home timeline, or any dated text; see `docs/redesign/01-positioning.md`.
- **Facts about Jonathan** come only from `docs/redesign/01-positioning.md` or from him. Never invent results.
- Code comments: one line. Never leave a `catch` empty.
- No AI attribution in commits, PRs or comments. Do not commit, push or deploy without Jonathan's OK.
