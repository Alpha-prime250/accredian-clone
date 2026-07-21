# Accredian Enterprise — Partial Clone (Next.js)

A partial, functionally-accurate clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page, built with **Next.js 14 (App Router)** and **Tailwind CSS**. This is a learning/assignment project, not affiliated with or endorsed by Accredian.

**Live demo:** `<add your Vercel URL here after deploying>`
**Repository:** `<add your GitHub URL here>`

---

## 1. What's included

| Section | Notes |
|---|---|
| Sticky Navbar | Logo, in-page anchor links, mobile hamburger menu |
| Hero | Headline, sub-copy, feature checklist, primary/secondary CTAs |
| Stats | Key enterprise metrics in a dark contrast band |
| Clients | Logo-style grid of partner organizations |
| Accredian Edge | 4-card feature grid explaining the value proposition |
| CAT (Capability Assessment Test) | Dedicated highlight panel for the assessment product |
| How It Works | 4-step process (Diagnose → Design → Deliver → Demonstrate impact) |
| FAQs | Accordion, single-open-at-a-time, keyboard/focus accessible |
| Testimonials | 3-card quote grid |
| Enquire Now (lead capture) | Real form wired to a Next.js API route (see §5) |
| Footer | Sitemap, company links, contact details |

All sections are independent components under `app/components/`, composed in `app/page.js`, and driven by shared copy/data in `app/data/siteData.js` so content can be edited in one place.

Navigation uses native in-page anchors (`#stats`, `#faqs`, etc.) with `scroll-behavior: smooth` set globally, so both the navbar and footer links scroll smoothly to each section — no extra JS or scroll library needed.

---

## 2. Tech stack

- **Next.js 14** — App Router, functional components, React hooks only (no class components)
- **Tailwind CSS** — utility-first styling, custom theme tokens (brand blues, ink neutrals, type scale) in `tailwind.config.js`
- **next/font** — self-hosted, optimized loading of Inter (body) and Plus Jakarta Sans (display) from Google Fonts
- **Next.js Route Handlers** (`app/api/enquire/route.js`) — mock backend for the lead form, no external services required
- Zero extra runtime dependencies beyond `next`, `react`, `react-dom` — kept intentionally lean

---

## 3. Local development

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

Build & run production locally:

```bash
npm run build
npm start
```

> Note: `next/font/google` fetches font files at build time, so `npm run build` requires outbound internet access (this is standard Next.js behavior and works out of the box on Vercel).

### Requirements
- Node.js 18.17+ (Node 20 LTS recommended)
- npm 9+

---

## 4. Deployment (Vercel)

1. Push this repository to GitHub.
2. In Vercel, choose **Add New Project** → import the GitHub repo.
3. Framework preset: Vercel auto-detects **Next.js** — no config needed.
4. Deploy. No environment variables are required for the current feature set.

---

## 5. Lead capture form (bonus)

The **Enquire Now** section (`app/components/EnquireForm.jsx`) is a fully working, client-side controlled form (name, work email, company, team size, message) that:

- Validates required fields client-side (`required` attributes) and server-side (name/email/company presence + email format regex).
- Submits via `fetch('/api/enquire', { method: 'POST' })` as JSON.
- Shows distinct **loading**, **success**, and **error** UI states driven by component state (no external form library).
- Is handled by a **Next.js Route Handler** at `app/api/enquire/route.js`, which:
  - Validates the payload and returns `400` with a message on bad input.
  - Simulates network latency (500ms) so the loading state is visible.
  - Stores submissions in an in-memory array and returns the created record with `201`.
  - Exposes a `GET` handler to inspect stored submissions during development (e.g. `curl http://localhost:3000/api/enquire`).

This is intentionally a **mock persistence layer** — the in-memory array resets on every serverless cold start on Vercel. For production use, swap the array in `route.js` for a real integration (Postgres/Supabase, Airtable, HubSpot/Salesforce API, or an email-sending service like Resend) — the route handler contract (validate → persist → respond) stays the same.

---

## 6. Development approach

1. **Reference pass** — reviewed the live Accredian Enterprise site's structure and the provided screenshot to identify the primary navigation sections (Home, Stats, Clients, Accredian Edge, CAT, How It Works, FAQs, Testimonials) and the hero's layout pattern (split headline/CTA left, visual right, checklist row).
2. **Information architecture** — mapped each nav item to a dedicated `<section id="...">`, so navigation is simple anchor-linking rather than client-side routing, matching the single-page landing pattern of the original site.
3. **Content** — copy for stats, features, FAQs, and testimonials is **original, written for this clone** (not scraped), since the brief calls for functional/structural accuracy rather than pixel-for-pixel or content-for-content duplication.
4. **Componentization** — every section is a standalone, self-contained component reading from a single shared data file (`siteData.js`), so content edits don't require touching JSX, and sections can be reordered or reused independently.
5. **Styling system** — a small custom Tailwind theme (brand blue scale, ink neutral scale, a shared `.btn-primary` / `.card` / `.section-pad` utility layer in `globals.css`) keeps spacing and color consistent without repeating utility classes across every component.
6. **Responsiveness** — built mobile-first; grids collapse from 4/3/2 columns down to 1–2 columns, the navbar swaps to a hamburger drawer under the `lg` breakpoint, and the hero stacks vertically on small screens.
7. **Interactivity** — only three components need client-side state (`Navbar` for the mobile menu, `Faqs` for the accordion, `EnquireForm` for form/async state); everything else is a server component by default, keeping the client JS bundle small.

---

## 7. AI tool usage disclosure

AI assistance (Claude) was used throughout this project's development. Below is a breakdown of where it helped and what a developer would typically review/adjust:

**Where AI was used:**
- Scaffolding the Next.js App Router project structure (`app/` layout, route handler, component folder layout).
- Generating the initial Tailwind theme tokens (color scale, font family variables, shared utility classes in `globals.css`).
- Drafting section components (`Hero`, `Stats`, `Clients`, `AccredianEdge`, `CatSection`, `HowItWorks`, `Faqs`, `Testimonials`, `Footer`) based on the identified information architecture.
- Writing the mock API route (`app/api/enquire/route.js`) including validation logic and response shapes.
- Writing this README.

**What to manually review/customize before treating this as production-ready:**
- **Copy** — all stats, feature descriptions, testimonials, and FAQ answers are illustrative placeholder content generated to match the original site's *tone and structure*. Replace with real, verified copy before any real-world use.
- **Visuals** — the hero uses a styled gradient panel instead of a photograph, since stock/real photography wasn't sourced for this clone; swap in a licensed image or your own illustration via `next/image` if desired.
- **Client logos** — the "Clients" section uses text placeholders rather than real brand marks, since third-party logos are trademarked; replace with your own authorized assets.
- **Lead capture persistence** — the API route uses in-memory storage for demo purposes only (see §5); this must be swapped for a real database/CRM integration before collecting real leads.
- **Accessibility & QA** — components include semantic landmarks, `aria-expanded` on interactive toggles, and visible focus states via Tailwind's `focus-visible` utilities, but a full accessibility audit (screen reader pass, color contrast check) is recommended before production use.

---

## 8. Potential improvements with more time

- Replace the in-memory API route with a real database (e.g. Supabase/Postgres) or CRM webhook, plus email notifications on new leads.
- Add a CMS layer (e.g. Sanity/Contentful) so non-developers can edit stats, testimonials, and FAQs without touching code.
- Add scroll-triggered entrance animations (e.g. Framer Motion) for section reveals, respecting `prefers-reduced-motion`.
- Add unit tests (Vitest/React Testing Library) for the `EnquireForm` validation logic and the API route's request handling.
- Add an actual image asset pipeline (`next/image`) with real, licensed photography for the hero and testimonials.
- Add a dedicated "Programs" or "Resources" page (multi-page routing) if the assignment scope expands beyond a single landing page.
- Internationalization if Accredian Enterprise targets multiple regions/languages.

---

## 9. Project structure

```
app/
  api/
    enquire/route.js       # Mock lead-capture API (POST/GET)
  components/
    Navbar.jsx
    Hero.jsx
    Stats.jsx
    Clients.jsx
    AccredianEdge.jsx
    CatSection.jsx
    HowItWorks.jsx
    Faqs.jsx
    Testimonials.jsx
    EnquireForm.jsx
    Footer.jsx
  data/
    siteData.js             # All section copy/content in one place
  globals.css
  layout.js
  page.js
public/
tailwind.config.js
postcss.config.js
next.config.js
```
