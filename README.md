# Avanti Capital — public website

Redesign of the public site (currently https://avanti-capital.com) built with Next.js 16 and the Credigit design
system `@credigit/web-ui` (Bolt design language), branded with Avanti's tenant configuration — the same stack,
components and principles as the lending application in `../frontend`.

## Run

```bash
npm install
npm run dev          # local → http://localhost:3001
npm run dev:test     # with env/test.env
npm run lint && npm run typecheck
npm run build:test   # production build for the test environment
```

| Env | File | Notes |
|---|---|---|
| local | `env/local.env` | `NEXT_PUBLIC_PORTAL_URL` → lending app (http://localhost:3000) |
| test | `env/test.env` | pipeline `.github/workflows/landing-test.yml` (push / PR to `test`) |

`scripts/run-env.mjs` loads the env file (variables already set win). The design system is installed from
`vendor/credigit-web-ui-0.1.0.tgz`; `npm run ui:refresh` repacks it from `../credibit--web-component`.

## Pages

| Route | Content |
|---|---|
| `/` | Hero, why choose Avanti, services, how it works, core values, mission & vision, FAQs, call to action |
| `/why-choose-us` | Redesign of `/why-choose-me/`: six reasons, "what each promise means for you", values |
| `/services` | Four services with anchors (`#money-lending`, `#fund-raising`, `#fund-management`, `#business-advisory`), who it's for, how we help, process |
| `/about` | About text, approach, mission, vision, values, services |
| `/contact` | Enquiry form (client-side only), phone / email / address, FAQs; `?service=<id>` preselects a service |
| `/refund-policy` | Refund and returns policy |

All copy lives in `src/content/site.ts`. Pages compose library components only (Hero, Band, SectionHeader, Teaser,
FeatureRow, Steps, Accordion, ActionBlocks, Card/CardMedia, Navbar, PageFooter, Form …); no custom controls or hex colours.

### Photography and surfaces

- Illustrative Pexels photos in `public/images/`, registered (alt text, photographer, source) in `src/content/images.ts`;
  credits and licences in `content/image-credits.md`. Rendered with `next/image` (`fill` + `sizes`; `priority` only on page heroes).
- `src/components/photo.tsx`: `PhotoFrame` (squircle `rounded-4xl/5xl` frame, hairline ring, `shadow-lg`, hover zoom),
  `PhotoFill`, and `GlassCard` (frosted `bg-surface/75` + `backdrop-blur`, light theme over any photo).
- Photo-backed bands (closing CTA, about header) use a positioned image behind a token gradient overlay
  (`from-bg via-bg/85…`), keeping copy above 4.5:1.
- `src/components/reveal.tsx`: fade-up on scroll via IntersectionObserver + CSS in `globals.css`; disabled for
  `prefers-reduced-motion` and when JavaScript is off.

## Content sources

| Section | Source page on avanti-capital.com |
|---|---|
| Intro, tagline, values (+ descriptions), six reasons, mission, vision | `/` (home) |
| Four reasons (also on home) | `/why-choose-me/` |
| Services and summaries | `/services/` |
| About text | `/about/` |
| Phone, email, address | `/contact/` |
| Refund policy, refund FAQ answers | `/refund_returns/` |

Expanded copy (service detail lists, "what each promise means for you", the five-step process, other FAQ wording)
explains the stated services in plain language. It adds no figures, rates, licences, awards or client claims.

## Content and integrations needed from Avanti

- **Process steps** (`journey` in `src/content/site.ts`) — confirm they match Avanti's real process.
- **Service detail lists** (`forWho`, `howWeHelp`) — review wording.
- **Social media links** — the current site shows Facebook / Twitter / YouTube icons without working links.
- **Office hours** — not published on the current site.
- **Regulatory / licence statement** — add only if Avanti provides the exact wording.
- **Testimonials, statistics, team** — none are published; sections are intentionally omitted until real content exists.
- **Photography** — replace the illustrative stock photos with Avanti's own photography (offices, team, real clients with consent). Until then the people shown must not be presented as Avanti staff or customers.
- **Enquiry form delivery** — the form validates and confirms but sends nothing yet; connect to e-mail / CRM.
- **Refund policy phone number** — the current policy page shows a truncated number ("+2348"); the site's main number is used instead.

## Push gate

Every push to `origin` goes through `.githooks/pre-push` (enabled by `npm install`, which sets `core.hooksPath`):

- Only the local **`develop`** branch may be pushed, to `origin/develop`, at the checked-out commit. Other branches, tags and deletes are refused.
- The working tree must be clean, so the gate tests exactly what is pushed.
- `scripts/push-gate.mjs` then runs, stopping at the first failure: lint → typecheck → `build:test` → start the built site and check every page answers 200.

Run it without pushing: `npm run gate`. See the plan: `node scripts/push-gate.mjs --list`. `PUSH_GATE_DRY_RUN=1` runs only the hook's branch/ref checks and always refuses the push (it exists for testing the hook); never use it, or `--no-verify`, to push.
