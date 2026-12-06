# Where the design skills came from

On 2026-12-05 the owner asked for every design skill and plugin in the Excelsior project (`../Excelsior`) to be brought into Gatecrusher. The skills below were copied from `Excelsior/.claude/skills` (see Excelsior's own `SOURCES.md` for upstream repos and pinned commits) and their Excelsior-only notes rewritten for this repo. Gatecrusher's own skills (`frontend-design`, `gate-adapter`, `browser-agent`, `human-in-the-loop`, `testing`, `review`) are not listed here.

The project `frontend-design` skill is Gatecrusher's design system and outranks every skill below. Anthropic's generic `frontend-design` is available as the user plugin `frontend-design:frontend-design`, so Excelsior's copy was not brought in (same name).

## Skills

| Skill | Upstream | Needs | Changed for Gatecrusher |
|---|---|---|---|
| web-design-guidelines (+ `rules.md`) | vercel-labs/agent-skills; rules vercel-labs/web-interface-guidelines @ 4ecfb9f | nothing | bench wording removed |
| ui-ux-pro-max | probably nextlevelbuilder/ui-ux-pro-max-skill | Python 3 (`python -B .claude/skills/ui-ux-pro-max/scripts/search.py "<q>" --domain <d>`) | stack noted as nextjs/shadcn; `--persist` only on request; output ranks below the project design skill |
| find-animation-opportunities, improve-animations | emilkowalski/skills @ 64eb3de | nothing | none |
| tailwind-css | paulrberg/agent-skills | nothing (repo is on Tailwind v4) | none |
| accessibility-scan, -inspect, -fix, -audit, -diff, `shared/` | AccessLint (MIT) | root dev deps `@accesslint/cli@0.13.0`, `@accesslint/chrome@0.2.0`, **not installed yet** | Gatecrusher note: ask before adding the deps; scan only the local app |
| modern-web-guidance | GoogleChrome/modern-web-guidance (Apache-2.0) | root dev dep `modern-web-guidance@1.0.1` and the script `"guidance": "node scripts/guidance.mjs"`, **not installed yet**; wrapper is in `scripts/guidance.mjs` | queries never name the app; bench section removed |

Left in Excelsior (not design): bench, cold-email, copywriting, cro, prospecting, use-railway, nuxt, nuxt-ui, nitro, vite, vitest, vue and the vue-* skills.

## Plugins

Installed at project scope and enabled in `.claude/settings.json` (marketplaces in `extraKnownMarketplaces`):

| Plugin | What for |
|---|---|
| `impeccable@impeccable` | `/impeccable` design, critique, audit, polish, layout, typeset, colorize, bolder…; keeps PRODUCT.md / DESIGN.md |
| `stardust@adobe-skills` | guided redesign on top of impeccable (`direct`, `reskin`, `uplift`, `prototype`, `qa`…) |
| `web-quality-skills@addy-web-quality-skills` | performance, accessibility, best-practice audits |
| `chrome-devtools-mcp@claude-plugins-official` | drive and screenshot the local app; used by accessibility-inspect |

Already on at user scope: `frontend-design`, `hone`, `playwright`.

Not brought in: Excelsior's `web@adobe-skills` (browser automation that probes bot protection: against hard rule 1), and its dev plugins (agent-sdk-dev, plugin-dev, mcp-server-dev, feature-dev, typescript-lsp).

Browser plugins drive **only** `localhost`. Never point them at SoundCloud or a gate site (CLAUDE.md status note).
