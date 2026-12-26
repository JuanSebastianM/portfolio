# Agents

This is Juan Sebastián Mendoza’s portfolio (GitHub `JuanSebastianM`). Phase 1 replaced the static site on this branch. `main` still serves the old site until this branch is merged. Do not change `main` to “keep the live site working.”

Read these before editing:

1. `docs/PROJECT_CONTEXT.md` — what the product is and where things live
2. `docs/DECISIONS.md` — why the stack and content rules exist
3. `docs/DESIGN.md` — palettes, type, motion
4. `docs/ROADMAP.md` — what is done and every `TODO(content)`
5. `docs/CMS.md` and `docs/DEPLOY.md` — later phases, not done yet

## Rules

- English only.
- Do not invent employers, schools, dates, or skill levels. Unknowns stay as placeholders in `src/data/profile.ts` and get a `TODO(content)` line in `docs/ROADMAP.md`.
- Do not add a `CNAME`. The domain is `https://jmendozaperez.dev` (`src/data/site.ts`) and the email is `hello@jmendozaperez.dev`.
- Deploy to Cloudflare only when Juan asks. Never commit secrets. The Cloudflare API token lives on the cloud environment, not in the repo. `.dev.vars` is local only.
- Blog posts use frontmatter `title`, `subtitle`, `date`, `slug`, `tags`, `coverImage`. Do not put the old publishing-platform name anywhere under `src/`. `npm run check` fails if that string appears.
- Light is the green/white palette. Dark is blue/garnet. Do not add club crests or text tabs for clubs.
- `data-motion` gates animation. The site has no sound. Juan asked for the ambience to be removed; do not add audio back.
- The projects page has three cards, Vulkra, Hibiscus Club, then Pinguix, and one “Earlier work” line for LynStore under them. Vulkra comes first and has a case study at `/projects/vulkra`; its repository is private, so it has no Code link, and its numbers come only from the aggregate files in the Vulkra repo's `evals/results/`. Hibiscus Club links to the live game and its public repository. Pinguix links to https://pinguix.club only, because its repository is private. The site has no Education section.
- Categories are derived in `src/lib/posts.ts`. Do not treat that map as something Juan wrote.
- Club colors are fan palettes. Do not add official crests or trademarks.
- Respect `prefers-reduced-motion`. The 3D pitch (`PitchBallCanvas.tsx`) stays off for reduced motion, narrow screens, and Save-Data, and the SVG pitch shows instead.
- The pitch is `src/components/Pitch.astro`, drawn to scale. Keep the grass green in both modes.
- Essays are plain CommonMark. No `align="center"` on images, and HTML blocks inside a list must be indented into the item. `npm run build` runs `scripts/check-posts.mjs` and fails on raw markdown.
- The page title never names the employer. Use `identity.titleRole`.
- Position cards describe the position and the tool, never Juan’s skill level.
- Do not commit screenshots. `docs/screenshots/` is ignored. Tests write to `test-results/`.
- Only `docs/DECISIONS.md` and `docs/CHANGELOG.md` mark who wrote what. Every paragraph and list item there starts with `Added by <agent>: ` (for example `Added by Claude: ` or `Added by Grok: `). Headings are never prefixed, and no other doc (README included) uses prefixes.

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run check
npm run build
npm run preview
```

Update `docs/CHANGELOG.md` and `docs/DECISIONS.md` when a choice or a meaningful change lands.
