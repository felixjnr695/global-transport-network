# GTN — Stage 0: Foundation & Decisions Lock

**Project:** Global Transport Network (GTN)
**Stage:** 0 — Foundation & Decisions Lock
**Status:** Draft for approval — **repository must not be created until this foundation is explicitly approved.**
**Source of truth:** `GTN_CREATIVE_DISCOVERY_AND_BRAND_DIRECTION.md` (A), `GTN_CINEMATIC_HOMEPAGE_BLUEPRINT.md` (B), `GTN_WEBSITE_AND_IMPLEMENTATION_ROADMAP.md` (C).

> This is a planning and decision document. It contains no application code, repository, Git configuration, or generated/downloaded assets. It does not invent company history, legal identity, operational capabilities, coverage or credentials.

**Status legend used throughout**

| Status | Meaning |
|---|---|
| `CONFIRMED` | Approved and may be published/implemented. |
| `PENDING` | Awaiting business input; must not be assumed. |
| `NOT APPLICABLE` | Explicitly decided out of scope. |
| `REQUIRES LEGAL REVIEW` | Must be reviewed by legal/qualified authority before publishing. |
| `PROVISIONAL — VALIDATE DURING STAGE 1/3` | Technical planning value; not a verified result; test before relying on it. |

---

## A. Project Identity and Scope

### A.1 Identity

- **Project name:** Global Transport Network
- **Brand abbreviation:** GTN
- **Project type:** Premium international courier and logistics website with a cinematic, scroll-driven homepage.
- **Stage:** 0 — Foundation & Decisions Lock (documentation and decision preparation only).

### A.2 Purpose and positioning

GTN is positioned as a **premium international courier and logistics partner** — the brand chosen when the shipment matters and the details are complex. The experience should feel like a short film the visitor controls with their scroll, following a single shipment from open ocean to a doorstep. The emotional territory is calm confidence: assured, warm, precise, never salesy.

**Positioning statement (internal):**
> For individuals and businesses moving something important across borders, GTN is the premium logistics partner that coordinates the entire journey — from port to doorstep — because GTN treats every shipment as a story with a real person waiting at the end.

> Coverage, service guarantees, transit times, certifications and registrations are **not** asserted here and remain `PENDING` (see §D).

### A.3 Intended audience

- **Individual senders** — personal effects, gifts, documents, purchases; motivated by trust, price clarity and safe arrival.
- **Small/mid business shippers** — recurring international shipping; motivated by reliability, documentation support, tracking and predictable cost.
- **Operations/procurement buyers** — evaluating a logistics partner; motivated by capability breadth (sea/air/road, customs), responsiveness and professionalism.

Audience realities: many arrive task-first (track/quote), many use mid-range phones and imperfect networks, and some use assistive technology or reduced motion. The cinematic layer must never block these users.

### A.4 Approved creative direction

**Cinematic Realism + Premium 3D + Real Human Photography + Editorial Motion Design.**

- **Cinematic realism** (photography and render-matched environments) establishes credibility and atmosphere.
- **Premium 3D** (or cinema-grade pre-rendered 3D) provides the impossible continuous moves — container lift, door-open, transformation.
- **Real human photography** grounds the story in emotion and trust, especially at inspection and handover.
- **Editorial motion design** (typography, route lines, data) gives intelligence and rhythm and makes it legible.

Anti-references: generic courier templates, clip-art icons, neon gradients, meaningless floating 3D, scroll hijacking, autoplaying audio.

### A.5 Central creative concept

**One shipment, one continuous journey, one company taking care of everything.** The cargo is the protagonist (container → parcel), and the site tells its journey across **seven chapters** driven by scroll.

### A.6 The seven-scene narrative (intact)

| # | Scene | Core beat |
|---|---|---|
| 01 | **The World Opens** | A cargo ship arrives; one coral-accented container is chosen. H1 "Your World. Connected." |
| 02 | **Every Shipment Matters** | Container opens into parcels; humans inspect, scan, label, document. "Every shipment has a destination. Every detail matters." |
| 03 | **Choosing the Journey** | Sea, air and road are **alternative methods for the same shipment** (not three copies). |
| 04 | **Beyond Transportation** | Documentation, customs coordination, duties, regulations, cargo handling — shown with real human activity. |
| 05 | **Across the World** | The parcel travels a global route by the **mode appropriate to the represented route**. "From departure to destination, we keep things moving." |
| 06 | **The Human Destination** | Local courier delivers; a real person receives. "The destination was never just a place. It was someone's expectation." |
| 07 | **Your Journey Starts Here** | Real tracking entry, quote and contact. "Where is your shipment?" |

### A.7 Project scope (in)

- Planning and documentation for the cinematic homepage and the full business website.
- Brand system, IA, business fact register, technical decision register, integration requirements.
- Cinematic production foundation, performance/media budgets, accessibility/responsive standards.
- Asset and licensing register, risk register, and Stage 0 approval gate.
- Later stages (after approval): repository, static site, business tools, cinematic scenes, hardening, launch.

### A.8 Project scope (exclusions)

- **No** repository creation, `git init`, commits or pushes at this stage.
- **No** application source code, dependency installation or framework scaffolding.
- **No** generated or downloaded images, video, fonts or 3D assets.
- **No** invented company history, legal identity, operational claims or credentials.
- **No** fabricated tracking data, live GPS claims, prices, coverage or service guarantees.
- **No** final logo or trademark approval is claimed.
- Actual business facts (coverage, pricing, duties responsibility, etc.) are out of scope until supplied (§D).

---

## B. Brand System

> This consolidates Document A §5. It distinguishes **approved design direction** from **assets that still need to be created, licensed or approved**. No finished logo or trademark approval is asserted.

### B.1 Colour system (approved direction)

| Token | Name | Value | Role |
|---|---|---|---|
| `--gtn-abyss` | Abyss Navy | `#0B1B2B` | Primary dark; ocean night; text on light |
| `--gtn-deep` | Deep Harbour | `#12314A` | Secondary dark; panels |
| `--gtn-horizon` | Horizon Teal | `#2E7C8C` | Cool accent; route lines; data |
| `--gtn-sand` | Paper Sand | `#F3EEE4` | Warm light background; editorial sections |
| `--gtn-steel` | Brushed Steel | `#9AA7B0` | Muted UI; dividers |
| `--gtn-signal` | Signal Coral | `#E4573D` | Single warm accent; the cargo thread; primary actions |
| `--gtn-white` | Warm White | `#FBFAF7` | Light text on dark |

**Colour hierarchy:** ~80% neutrals (navy/sand/steel), ~15% teal, ~5% coral. Coral is reserved for the cargo thread and primary actions so it retains meaning. Small text must use darker coral variants where needed to meet contrast (see §I).

### B.2 Typography direction (approved direction, fonts pending)

- **Display:** high-contrast/transitional **serif** for editorial headlines (licensed e.g. Canela/GT Sectra/Editorial New, or open e.g. Fraunces/Newsreader).
- **Interface/body:** neutral **grotesque sans** (e.g. Inter/Söhne/Suisse Int'l).
- **Numerals/data:** tabular figures; monospaced only for reference/tracking codes.
- **Scale:** fluid responsive type with `clamp()`; tight display leading, generous body leading.
- **Delivery:** licensed or open-source with clear web rights; self-hosted, subset, `font-display: swap` with metric-compatible fallbacks.

**Status:** direction `CONFIRMED`; final typefaces/weights `PENDING` (licensing).

### B.3 Logo and mark requirements (pending creation)

- A **wordmark** ("GTN" / "Global Transport Network") plus a compact **orbit/thread monogram** that doubles as the cargo seal.
- Must work as full lockup, monogram, and a tiny parcel-label seal.
- Light/dark and single-colour variants; SVG only.
- **Status:** requirements `CONFIRMED`; actual logo/monogram `PENDING` creation and `PENDING` trademark clearance. **No finished logo or trademark approval is claimed.**

### B.4 Visual language (approved direction)

- Photographic realism over illustration.
- Restrained palette; light is the story (dawn ocean, cool warehouse, golden-hour delivery).
- Motion has meaning; negative space is premium.
- Film-like grade unifying photography and 3D footage (cool environments, warm humans).
- No cartoon vehicles, neon gradients, generic stock collage or decorative loops.

### B.5 Motion grammar (approved direction)

- **Easing:** calm inertia — long ease-outs, minimal bounce.
- **Direction:** cargo travels forward/toward viewer (progress metaphor).
- **Timing:** confident beats (600–1200ms UI transitions; scroll-linked motion is continuous).
- **Type motion:** editorial reveals (mask/wipe, line rise), never random letter bounces.
- **Transition device:** "match-cut through the cargo mark" — the coral seal becomes the wipe/portal.
- **Controls:** motion must be pausable/resumable and respect reduced-motion (see §G, §I).

### B.6 Approved vs pending brand assets

| Element | State |
|---|---|
| Colour tokens, hierarchy | `CONFIRMED` (direction) |
| Typography direction | `CONFIRMED` (direction) |
| Final typefaces/weights + licences | `PENDING` |
| Logo/monogram artwork | `PENDING` (creation) |
| Trademark/usage rights | `PENDING` / `REQUIRES LEGAL REVIEW` |
| Cargo container livery + parcel seal mark | `PENDING` (must be one source of truth) |
| Photography/footage rights | `PENDING` |
| Icon set (SVG) | `PENDING` (creation) |

---

## C. Website Architecture and Page Inventory

> Consolidates Document C §1. The film is an experience layered over a **clear, conventional, fast** site — never a gate. Track and Quote remain easily accessible on desktop and mobile at all times.

### C.1 Page inventory with launch categorisation

| # | Page | Path | Category | Notes / blockers |
|---|---|---|---|---|
| 1 | Homepage | `/` | **Essential launch** | Cinematic film + conversion hub; progressive enhancement |
| 2 | Shipment tracking | `/track` | **Essential launch** | Requires tracking provider/adapter (§F); no fake statuses |
| 3 | Get a quote | `/quote` | **Essential launch** | Requires pricing/quote model (§D, §F) |
| 4 | Shipping services hub | `/services` | **Essential launch** | Overview + links |
| 5 | Sea freight | `/services/sea-freight` | **Essential launch** | Availability/specifics `PENDING` |
| 6 | Air freight | `/services/air-freight` | **Essential launch** | Availability/specifics `PENDING` |
| 7 | Road freight | `/services/road-freight` | **Essential launch** | Availability/specifics `PENDING` |
| 8 | Customs & international logistics | `/services/customs-logistics` | **Essential launch** | Wording `REQUIRES LEGAL REVIEW` |
| 9 | About the company | `/about` | **Essential launch** | Corporate facts `PENDING`; no invented history |
| 10 | Contact & customer assistance | `/contact` | **Essential launch** | Channels/hours `PENDING` |
| 11 | Track help / FAQ | `/support/tracking-help` | **Essential launch** | Reduces support load |
| 12 | FAQ / Help centre | `/support` | **Optional** | Can follow shortly after launch |
| 13 | Legal: Terms of service | `/legal/terms` | **Essential launch** | `REQUIRES LEGAL REVIEW` |
| 14 | Legal: Privacy policy | `/legal/privacy` | **Essential launch** | `REQUIRES LEGAL REVIEW` |
| 15 | Legal: Cookies | `/legal/cookies` | **Essential launch** | `REQUIRES LEGAL REVIEW` + consent |
| 16 | Legal: Prohibited/restricted items | `/legal/restricted-items` | **Optional** / requires info | `REQUIRES LEGAL REVIEW` |
| 17 | Legal: Claims & liability | `/legal/claims` | **Optional** / requires info | `REQUIRES LEGAL REVIEW` |
| 18 | Accessibility statement | `/accessibility` | **Essential launch** | Draft from §I commitments |
| 19 | Careers | `/careers` | **Optional** | `PENDING` decision |
| 20 | 404 / error | `/*` | **Essential launch** | Recovery links to track/quote/contact |

**Future expansion (not launch-blocking):** locations/coverage detail, API/integrations docs, news/insights, multi-language variants, customer portal.

### C.2 Navigation model (approved direction)

**Global header (available even during the cinematic pin):**
- Logo → Home
- **Services** (dropdown/mega-menu): Sea · Air · Road · Customs & Logistics · All services
- **Track** (direct link, no dropdown — high intent)
- **Quote** (primary button, distinct accent)
- Company: About · Contact · Careers (optional)
- Utility: language (future), **reduced-motion toggle**, **pause/resume motion**, contact/support
- Mobile: compact bar = Logo · Track · Menu; menu = full nav + Quote CTA + contact.

**Principles:**
- **Track and Quote never hidden behind a menu** on desktop; on mobile, one tap from the bar.
- Header transparent over Scene 01, solid on scroll (reduced-motion safe).
- **Skip-cinematic link** is the first focusable element, jumping to functional (Scene 07) content.
- Footer repeats sitemap groups (Services, Company, Support, Legal), contact, social (`PENDING`), languages (future).
- Real server-rendered text and links for SEO; no JS-only content.

---

## D. Business Fact Register

> This is the authoritative list of business information that must be confirmed before publishing claims. **Unknown facts are not converted into assumptions.** All items are currently unconfirmed; statuses are explicit. This register supersedes the informal list in Document C §7.

| ID | Item | Current status | Information required | Stage/feature blocked | Safe wording / approach until confirmed |
|---|---|---|---|---|---|
| F-01 | Legal company name & registered details | `PENDING` | Exact legal entity name, registration number, registered address, VAT/tax IDs | Footer, legal pages, `/about` | Use "Global Transport Network (GTN)" as brand; omit legal entity details until supplied |
| F-02 | Actual service offerings | `PENDING` | Confirmed list of services offered | Services pages, Scene 03/04 CTAs | Describe categories generically ("sea, air and road freight") without guarantees |
| F-03 | Geographic coverage & shipping lanes | `PENDING` | Countries/regions served; lane availability | Coverage visuals, route claims, quote form | Use a generic global motif; never name lanes/countries as served |
| F-04 | Sea freight availability & specifics | `PENDING` | FCL/LCL, ports, schedules | `/services/sea-freight`, Scene 03 | "Sea freight" as a category only; no ports/schedules |
| F-05 | Air freight availability & specifics | `PENDING` | Express/consolidated, airports, cut-offs | `/services/air-freight`, Scene 03 | Category only; no times/airports |
| F-06 | Road freight availability & specifics | `PENDING` | FTL/LTL, first/last-mile scope | `/services/road-freight`, Scene 03 | Category only; no service-area claims |
| F-07 | Pickup & last-mile capabilities | `PENDING` | Pickup availability, courier partners, delivery scope | Scene 06, quote, services | Show the concept of delivery; no "we deliver everywhere" claims |
| F-08 | Customs brokerage & documentation responsibilities | `PENDING` + `REQUIRES LEGAL REVIEW` | What GTN does vs customer/agent for customs & docs | Scene 04, customs page | "We help coordinate documentation and customs" — not "we clear all customs" |
| F-09 | Duties & taxes responsibility | `PENDING` + `REQUIRES LEGAL REVIEW` | Who pays what, per lane | Scene 04, checkout/quote, terms | Neutral: "We help you understand applicable duties and taxes." Never state GTN pays them |
| F-10 | Transit expectations & service guarantees | `PENDING` + `REQUIRES LEGAL REVIEW` | Typical transit ranges, guarantees, exclusions | Services, quote, FAQs | Do not state times or guarantees; no "fastest/guaranteed" |
| F-11 | Pricing & quotation model | `PENDING` | Instant vs request; rate sources; surcharges; currencies | `/quote`, pricing copy | "Get a quote" / "Request a quote" only; no displayed prices unless real engine |
| F-12 | Insurance, packaging & optional services | `PENDING` | Which services exist and whether included/optional | Services, quote, terms | Do not imply inclusion; avoid insurance promises |
| F-13 | Restricted & prohibited goods | `PENDING` + `REQUIRES LEGAL REVIEW` | Policy content | Legal restricted-items page, forms | Do not publish a list until legal-approved |
| F-14 | Licences, registrations & insurance credentials | `PENDING` + `REQUIRES LEGAL REVIEW` | Actual registrations, bonds, insurance | Trust badges, about, footer | Do not display any credential/badge until verified |
| F-15 | Contact channels, support hours & languages | `PENDING` | Real channels, hours, time zones, languages | Header/footer, `/contact`, Scene 07 | Provide contact form; avoid stating hours/languages until confirmed |
| F-16 | Company history & approved corporate information | `PENDING` | Approved narrative, dates, people (if any) | `/about`, brand copy | Do not invent history; use vision/values language only |

**Rules:** No item may be published as fact until moved to `CONFIRMED`. Any item touching money, duties, guarantees, credentials or legal terms must pass `REQUIRES LEGAL REVIEW` first.

---

## E. Technical Architecture Decision Register

> Evaluations only. **No repository, no dependency installation at Stage 0.** Each recommendation is marked approved/pending. The stack remains framework-agnostic in content model until confirmed.

| ID | Decision | Recommended choice | Reason | Alternative considered | Trade-offs | Status |
|---|---|---|---|---|---|---|
| T-01 | Framework | **Astro** | Content/SEO-heavy marketing site with selective islands; excellent static performance, minimal JS by default, ideal for progressive-enhancement cinematic layer | Next.js (App Router) | Astro smaller JS/island model but less built-in app framework; Next.js heavier baseline but stronger for app-like flows | **Recommended — `PENDING` approval** |
| T-02 | Rendering & SEO | **Static generation (SSG) + server-rendered text; SSR only where forms need it** | Fast first paint, crawlable real text, stable CWV | Full CSR / full SSR | SSG simplest for content; SSR adds infra complexity; forms can post to serverless endpoints | **Recommended — `PENDING`** |
| T-03 | Interactivity model | **Astro islands / partial hydration** for nav, tracking, quote, cinematic controller | Ships JS only where needed; keeps static content fast | Full React SPA | Islands add coordination complexity; SPA simpler mental model but hurts initial perf/SEO | **Recommended — `PENDING`** |
| T-04 | Animation orchestration | **GSAP + ScrollTrigger** (free core/ScrollTrigger; verify licence for any plugins) | Mature pin/scrub/reverse orchestration across coordinated timelines | CSS scroll-driven + IntersectionObserver; pure CSS | GSAP adds ~50–70KB gzip and a dependency; CSS-only insufficient for pin/handoff/reverse | **Recommended — `PENDING`** |
| T-05 | Styling & graphics | **CSS** for layout/UI; **SVG** for routes/marks/labels/data | GPU-friendly, accessible, tiny, crisp | Canvas for data; CSS-in-JS | SVG fine for editorial layer; canvas overkill/unaccessible for these motifs | **Recommended — `PENDING`** |
| T-06 | 3D & hero moves | **Pre-rendered frame sequences / short scrubbed video** (poster + fallback) | Cinematic realism, predictable perf, reverse-safe, no live 3D cost | Realtime WebGL/three.js for all 3D | Pre-render bandwidth vs realtime GPU/battery cost; pre-render looks better for less runtime cost | **Recommended — `PENDING`** |
| T-07 | Optional WebGL | **At most one moment** (world/route) with **automatic SVG/static fallback** + capability detection | Adds depth once without becoming a hard dependency | WebGL throughout | WebGL risks low-power devices/a11y; isolated use contains risk | **Recommended — `PENDING`** |
| T-08 | Content management | **Structured content (MDX + Git-based CMS or headless CMS), TBD** | Editors update copy/legal/FAQ without code; keeps content model clean | Hard-coded content | CMS adds setup/cost; hardcoding is fast but rigid | **`PENDING`** (choose Git-CMS vs headless) |
| T-09 | Package manager | **pnpm** | Fast, disk-efficient, strict dependency resolution | npm; yarn | pnpm requires team familiarity; npm universal | **Recommended — `PENDING`** |
| T-10 | Testing / lint / format / types | **TypeScript strict; ESLint + Prettier (or Biome); Vitest; Playwright; axe** | Type safety + unit/e2e + accessible CI gates | No types; Jest + Cypress | Tooling overhead vs reliability; Biome consolidates lint+format | **Recommended — `PENDING`** |
| T-11 | CI strategy | **GitHub Actions**: build, lint, typecheck, unit/e2e, axe, Lighthouse budget gates | Automated quality/performance gates per PR | Other CI (GitLab/Circle) | Depends on repo host; adds maintenance | **`PENDING`** (host decision) |
| T-12 | Environments | **Development, staging/preview, production** | Safe review of cinematic + integrations before launch | Single production env | More envs = more setup but safer | **Recommended — `PENDING`** |
| T-13 | Hosting / CDN / media | **Edge CDN static hosting + image/video optimization** (e.g. Vercel/Netlify/Cloudflare Pages) | Global performance, responsive media, preview deploys | Self-managed server | Managed cost/lock-in vs operational burden | **`PENDING`** (provider) |
| T-14 | Analytics & consent | **Privacy-first analytics + consent manager**; no analytics before consent | Compliance, lightweight, CWV-safe | GA4 default | GA4 powerful but heavier/consent-sensitive; privacy-first lighter | **`PENDING`** |

**Approved at Stage 0:** none of the technical choices are final; all require sign-off (see §L). The *principles* (progressive enhancement, GSAP orchestration, pre-rendered media, optional WebGL with fallback) are strongly recommended.

---

## F. Business Integrations

> Distinguishes **confirmed** from **future requirements**. **No integrations are confirmed yet.** All are future. Tracking must never display fabricated statuses or pretend to have live GPS data.

### F.1 Integration register

| # | Integration | Status | Requirement | Blocked features | Interim approach |
|---|---|---|---|---|---|
| I-1 | Shipment tracking | **Future — provider TBD** | Provider API/data contract | `/track`, Scene 07 live results | UI + validation against adapter interface; honest "not yet available" states; **no fake statuses** |
| I-2 | Quote requests / instant pricing | **Future — model TBD** | Request-form destination or real rate engine | `/quote`, quote CTAs | Request-based form to CRM/email until a real engine exists; no fabricated prices |
| I-3 | Contact & customer support | **Future — channels TBD** | Form destination, channels, hours | `/contact`, Scene 07 help | Contact form + placeholder confirmation; no invented hours |
| I-4 | Email notifications | **Future** | Transactional email provider + templates | Quote/contact confirmations | Route to a provider once chosen; avoid promising email delivery prematurely |
| I-5 | CRM / submission storage | **Future** | CRM or datastore + retention policy | Quote/contact storage | Documented submission contract; temporary secure store if needed |
| I-6 | Spam prevention | **Future** | Bot mitigation approach/provider | All public forms | Honeypot + server-side rate limiting; provider (Turnstile/hCaptcha TBD) |
| I-7 | Analytics & consent | **Future** | Privacy-first analytics + consent manager | Measurement, consent UX | No analytics until consent tooling configured; events defined but disabled |

### F.2 Tracking adapter approach (if no provider yet)

Implement tracking **against a documented adapter interface** so provider choice does not rewrite the UI:

**Adapter interface (planning contract):**
- `lookup(reference) -> TrackResult | NotFound | RateLimited | Error`
- `TrackResult`: normalised status taxonomy, timestamped events, current summary, optional milestones — **no GPS coordinates unless the provider genuinely supplies them.**
- Explicit `NotFound` and `Error` states; never synthesise events.

**Information required from the eventual provider:**
1. API base URL and environment/sandbox.
2. Authentication method (API key/OAuth) and key management.
3. Request/response schema and reference-number format.
4. Status taxonomy and event timestamp semantics (time zones).
5. Rate limits and error codes.
6. Test data/sandbox credentials.
7. PII/security/data-retention requirements.
8. SLA/uptime expectations.

**Hard rule:** until a provider is live, the tracking UI shows honest empty/error/coming-soon states. It must never show invented shipment events or a fake map marker.

---

## G. Cinematic Production Foundation

> Consolidates Document B. The cinematic experience is **progressive enhancement**: the website remains useful if cinematic assets fail, JavaScript is unavailable, or motion is disabled.

### G.1 Seven-scene storyboard (consolidated)

| Scene | Purpose | Key continuity element | Mode note |
|---|---|---|---|
| 01 The World Opens | Scale + protagonist container | Coral-accented container + orbit mark | Ship |
| 02 Every Shipment Matters | Care, inspection, human handling | Container opens → coral-sealed parcel | Facility |
| 03 Choosing the Journey | Capability/choice | Single parcel presented against alternatives | Sea / Air / Road **alternatives** |
| 04 Beyond Transportation | Trust in operations | Parcel motif among documentation/customs | Operations |
| 05 Across the World | Momentum + reach | Parcel marker on route | **Route-appropriate mode** |
| 06 The Human Destination | Emotional payoff | Coral seal at handover | Local courier / road |
| 07 Your Journey Starts Here | Conversion + real tools | Orbit mark as UI motif | Real tracking/quote/contact |

### G.2 Cargo continuity requirements

- **Container-to-parcel transformation:** the shell (container) opens into parcels; one **coral-sealed parcel** becomes the protagonist.
- **Persistent coral seal/brand mark:** one visual mark, one colour across container, parcel, label and UI; it is also the transition device.
- **One source-of-truth cargo model:** a single 3D model (or fixed pre-render pipeline) for container + parcel with locked texturing/mark placement. No per-scene variant models.
- **Consistent proportions and grade** across cuts; match-cut transitions masked by the coral seal.
- **Continuity QA** (per build): same mark geometry/colour, same parcel dimensions, grade match at every cut, coherent reverse-scroll, recognisable reduced-motion stills.

### G.3 Camera & transition grammar

- **Dolly-in** (intimacy/detail), **crane-down** (scale), **lateral tracking** (journey), **pull-back** (reveal/context). Movement must be motivated.
- Transition priority: coral-seal match wipe → light-driven bloom → geometry match-cut → warm cross-dissolve (Scene 06→07 only) → sparing motion-blur hard cut.
- Environment grades: cool dawn ocean, warm container interior, neutral facility, crisp triptych, warm documentation office, deep-navy global route, golden-hour delivery.

### G.4 Human photography requirements

- Documentary-authentic, diverse cast, real workers where possible.
- Moments: warehouse operator scanning; documentation/customs specialist; cargo handling team; local courier; recipient reaction; hands/handover detail.
- Shoot wide (environment) and tight (hands/faces/details); leave negative space for type/UI; filmic grade (cool environments, warm humans).
- Model/property releases and usage rights `PENDING` (see §J).

### G.5 Responsive composition strategy

- **Desktop:** cinematic stage with safe text zones; headline away from protagonist; triptych for Scene 03 alternatives; full-bleed human photography for Scene 06.
- **Tablet:** reorder rather than shrink; stacked mode cards; photography/text vertical splits; reduced pin distances; ≥44px targets; no hover-only info.
- **Mobile:** "re-author, don't scale" — vertical film strip; 2–3 key stills/loops per scene; shorter pins; vertical route map; Scene 07 tracking form first; native vertical scroll only; seven chapters remain seven.

### G.6 Required refinements (locked)

- **Scene 03 — alternatives:** Sea, air and road are **alternative shipping methods for the same shipment**, not simultaneous copies. Any repeated parcel is an *alternative preview*, not multiple shipments. Resolved state = one parcel on one chosen method.
- **Scene 05 — transport-mode accuracy:** the parcel boards the **mode appropriate to the represented route** (sea, air or road). Do **not** imply every shipment travels by air or default to aircraft for all routes.
- **Scene 06 — emotional pacing protection:** single soft headline only; **no data overlays, badges, promos, intrusive UI or premature CTAs**; decelerating motion; let the human moment breathe; the next action belongs to Scene 07.
- **Scene 07 — real functionality:** real tracking entry (adapter-backed), quote and contact; never fake tracking; autofocus not forced.

### G.7 Motion control (explicit)

In addition to `prefers-reduced-motion` and the **persistent reduced-motion toggle**, provide an explicit **Pause / Resume motion** control (keyboard-operable, state announced) that freezes cinematic timelines/sequences in place without losing scroll position, and resumes from the current state. This applies across all scenes.

### G.8 Progressive enhancement guarantee

If cinematic assets fail, JS is unavailable, or motion is disabled: all seven chapters render as accessible static sections with real headings, copy, CTAs, navigation and the full business functionality. The film is an enhancement, never a requirement.

---

## H. Performance and Media Budgets

> Targets are commitments; media numbers are **conservative planning ceilings**, explicitly **`PROVISIONAL — VALIDATE DURING STAGE 1/3`**. They are **not** verified results and must be tested on real devices/throttled networks before being treated as fact.

### H.1 Core Web Vitals targets (commitments)

| Metric | Target (mobile p75) |
|---|---|
| LCP | < 2.5 s |
| CLS | < 0.1 |
| INP | < 200 ms |

Scene 01 media is the primary LCP risk and must be prioritized.

### H.2 Transfer budgets — `PROVISIONAL — VALIDATE DURING STAGE 1/3`

| Budget | Desktop ≥1200px | Tablet 768–1199px | Mobile <768px |
|---|---|---|---|
| Initial critical transfer (shell + Scene 01, excl. lazy) | ≤ 2.5 MB | ≤ 1.8 MB | ≤ 1.2 MB |
| Hero LCP media (poster/first frames) | ≤ 350 KB | ≤ 280 KB | ≤ 200 KB |
| Per-scene media loaded on approach | ≤ 6 MB | ≤ 4 MB | ≤ 2.5 MB |
| Full-film cumulative media (never all at once) | ≤ 30 MB | ≤ 20 MB | ≤ 12 MB |
| Initial JS (gzip, deferred) | ≤ 170 KB | ≤ 150 KB | ≤ 130 KB |
| CSS (gzip) | ≤ 60 KB | ≤ 60 KB | ≤ 55 KB |
| Fonts (subset, total) | ≤ 120 KB | ≤ 120 KB | ≤ 100 KB |

### H.3 Per-scene media budget — `PROVISIONAL — VALIDATE DURING STAGE 1/3`

| Scene | Desktop | Tablet | Mobile | Notes |
|---|---|---|---|---|
| 01 World Opens | ≤ 6 MB | ≤ 4 MB | ≤ 2.5 MB | LCP-critical; ship + container sequence |
| 02 Every Shipment | ≤ 6 MB | ≤ 4 MB | ≤ 2.5 MB | Door-open sequence + operator photo |
| 03 Journey (alternatives) | ≤ 5 MB | ≤ 3.5 MB | ≤ 2 MB | Three short mode assemblies |
| 04 Beyond Transportation | ≤ 4 MB | ≤ 3 MB | ≤ 1.8 MB | Mostly photography |
| 05 Across the World | ≤ 5 MB | ≤ 3.5 MB | ≤ 2 MB | SVG route; optional WebGL budget separately |
| 06 Human Destination | ≤ 4 MB | ≤ 3 MB | ≤ 2 MB | Photography/film; quiet UI |
| 07 Starts Here | ≤ 1.5 MB | ≤ 1.2 MB | ≤ 1 MB | Mostly DOM |

### H.4 Image-sequence frame guidance — `PROVISIONAL — VALIDATE DURING STAGE 1/3`

| Scene | Desktop frames | Tablet frames | Mobile frames |
|---|---|---|---|
| 01 | ≤ 90 | ≤ 50 | ≤ 30 |
| 02 | ≤ 60 | ≤ 36 | ≤ 24 |
| 03 (per mode) | ≤ 45 | ≤ 30 | ≤ 18 |
| 04–06 | Prefer photo/film clips over sequences | | |
| 05 | SVG route + optional WebGL (separate budget) | | |
| 07 | None | | |

### H.5 Formats & delivery rules

- **Images:** AVIF primary, WebP fallback, responsive `srcset`/`sizes`, aspect-ratio boxes to prevent CLS.
- **Video:** short, muted, `playsinline`, poster-first; AV1/HEVC where supported, H.264 fallback; pause offscreen; never autoplay with sound.
- **Frame sequences:** WebP/AVIF; optionally decode via `createImageBitmap`; cap resolution and DPR.
- **SVG:** route/mark/labels; tiny and animatable.
- **Fonts:** self-hosted, subset, `font-display: swap`, metric fallbacks.

### H.6 Responsive resolution & DPR

- Provide breakpoint-appropriate media variants (not one oversized asset scaled down).
- **Cap DPR for heavy media** (e.g. ≤2 desktop/tablet; ≤1.5–2 mobile) to control transfer and decode cost.

### H.7 Lazy loading & preloading

- Preload **only the current scene + the next scene**.
- Lazy-load all subsequent media; load scenes on approach.
- Poster-first for video; never block first paint on cinematic assets.

### H.8 Offscreen unloading & playback suspension

- Pause GSAP tickers, video and frame sequences for inactive scenes.
- Release decoders/large buffers for far scenes.
- Use `content-visibility` for offscreen non-pinned content.

### H.9 Device & network testing

- Low-end Android + mid iPhone + tablet + desktop; 4× CPU throttle; "Slow 4G" and constrained network.
- Confirm targets across the device matrix before claiming performance success.

---

## I. Accessibility and Responsive Standards

**Target:** **WCAG 2.2 AA** across the whole site and the cinematic layer.

- **Keyboard navigation:** all interactive elements are real `<a>/<button>/<input>` in logical DOM order; pinned scenes never trap focus; visible focus states.
- **Screen-reader support:** labelled `<section>`s with headings; decorative media `aria-hidden`; meaningful media has descriptive alt text; `aria-live` for dynamic form/status; narrative copy always present as real text.
- **Contrast:** AA for all text; darker coral for small text on light; do not rely on colour alone (mark also has shape/label).
- **Skip-cinematic link:** first focusable element, jumps to functional content.
- **Reduced-motion preference:** honor `prefers-reduced-motion: reduce` automatically.
- **Persistent reduced-motion toggle:** user-facing, persisted (e.g. `localStorage`), with clear control.
- **Pause/resume motion control:** explicit, separate from reduced-motion; keyboard-operable; freezes/resumes cinematic motion without losing position.
- **No scroll hijacking:** native scroll is authoritative; any smoothing is optional, off by default, disabled for reduced motion.
- **No flashing or strobing:** avoid rapid luminance changes.
- **Mobile-first functional layout:** tasks usable one-handed; Scene 07 tracking form first.
- **Touch targets:** at least **44×44px**.
- **Responsive verification:** desktop, tablet, mobile **and landscape phone**; test touch, keyboard and assistive tech.
- **Layout stability:** reserved media space, metric-compatible font fallbacks, no reflowing late overlays.

---

## J. Asset and Licensing Register

> Planning specification only. **No assets generated or downloaded at Stage 0.** "3D" means technically-3D or cinema-grade pre-rendered 3D.

| ID | Asset | Source | Owner | Licensing / usage rights | Approval status | Production dependency |
|---|---|---|---|---|---|---|
| A-01 | Logo + monogram (SVG, variants) | To be created | GTN | `PENDING` trademark/usage | `PENDING` | Brand sign-off |
| A-02 | Hero container model/pre-render (coral livery + orbit mark) | To be created | GTN | `PENDING` | `PENDING` | Locked single source-of-truth model |
| A-03 | Parcel model/pre-render (coral seal) | To be created | GTN | `PENDING` | `PENDING` | Same SoT pipeline as A-02 |
| A-04 | Cargo seal/mark (SVG) | Derived from brand mark | GTN | `PENDING` | `PENDING` | Final monogram |
| A-05 | Ocean + ship environment | Film/3D to be produced | GTN | `PENDING` footage/3D rights | `PENDING` | Photographer/3D vendor |
| A-06 | Warehouse/facility environment | Real photography/3D | GTN/photographer | `PENDING` releases | `PENDING` | Facility access |
| A-07 | Sea transport visual | 3D pre-render | GTN | `PENDING` | `PENDING` | A-02 pipeline |
| A-08 | Air transport visual | 3D pre-render | GTN | `PENDING` | `PENDING` | 3D vendor |
| A-09 | Road transport visual | 3D pre-render | GTN | `PENDING` | `PENDING` | 3D vendor |
| A-10 | Human operators/specialists | Real photography/film | GTN/photographer | `PENDING` model/property releases | `PENDING` | Casting + access |
| A-11 | Customs/documentation imagery | Real photography | GTN/photographer | `PENDING` releases | `PENDING` | Access |
| A-12 | Global route visuals | SVG + optional WebGL | GTN | `PENDING` | `PENDING` | Frontend + optional 3D |
| A-13 | Courier + recipient photography | Real photography/film | GTN/photographer | `PENDING` releases | `PENDING` | Casting + location |
| A-14 | Typefaces | Licensable/open | Vendor | `PENDING` web licence | `PENDING` | Licensing budget |
| A-15 | Sound (only if ever introduced) | — | — | `PENDING`; must stay muted by default | `PENDING` | Decision to include audio |
| A-16 | Video/3D stock or custom | Vendor/to be produced | TBD | `PENDING` | `PENDING` | Production |

**Rules:** No asset is used in production until its **licensing/usage rights** and **approval status** are `CONFIRMED`. Real people require releases. No trademark or credential is implied before verification.

---

## K. Risk Register

> Consolidated and updated from Document C §6. Each risk has likelihood, impact, mitigation and the stage most affected.

| # | Risk | Likelihood | Impact | Mitigation | Stage affected |
|---|---|---|---|---|---|
| R1 | **Cargo continuity** breaks (object looks different across scenes) | Med | High | Lock one source-of-truth model + mark early; continuity QA per build; grade-match cuts | 3–5 |
| R2 | **Mobile performance** from heavy scrub/media | High | High | Enforce media/frame budgets; responsive media; pause offscreen; device-tier testing; shorter mobile pins | 3–6 |
| R3 | **Motion accessibility** (discomfort, ignored settings) | Med | High | Native scroll only; reduced-motion fallback; persistent toggle + pause/resume; no flashing | 1,3–6 |
| R4 | **Tracking integration delays** | Med | High | Build against adapter; honest empty/error states; never fake data; integrate when provider confirmed | 2,5 |
| R5 | **False business claims** creep into copy | Med | High | Business Fact Register (§D); legal review; qualitative defensible wording | 1–7 |
| R6 | **Licensing** (fonts, footage, GSAP plugins, trademark) | Low–Med | Med | Resolve rights in Stage 0/1; prefer free GSAP core/ScrollTrigger; verifiable licences only | 0–5 |
| R7 | **Browser compatibility** (iOS Safari autoplay/scrub, others) | Med | Med | Poster-first; image-sequence fallback; `playsinline`/muted; early cross-browser testing | 3–6 |
| R8 | **WebGL fallback** inconsistency/low-power failure | Med | Med | Capability/battery detection; default SVG; static final fallback; test on low-end | 5–6 |
| R9 | **Cumulative media weight** delays LCP | Med | High | Prioritize Scene 01 LCP; lazy-load; preload current+next only; budget gates | 3–6 |
| R10 | **Scope creep** (extra pages, WebGL everywhere) | High | Med | Stage gates; optional WebGL + fallback; defer non-essential pages | All |
| R11 | **Missing photography** (facilities/fleet/people) | Med | High | Confirm access/releases early; plan 3D/alternative compositions; avoid implying capabilities | 0,2,4–6 |
| R12 | **Customs and legal wording** inaccuracies | Med | High | `REQUIRES LEGAL REVIEW`; neutral copy; no duty-payment or clearance guarantees | 1,4–7 |
| R13 | **Framework/GSAP/media coupling** fragility | Med | Med | Progressive enhancement; film behind feature flag; static fallback always works | 3–6 |
| R14 | **SEO loss** from JS-only narrative | Low | Med | Static/SSR real text for all chapters/pages; truthful structured data | 1,6 |

---

## L. Stage 0 Approval Checklist

The repository must **not** be created until this foundation is explicitly approved.

### L.1 Decisions that can be approved now (recommended, low ambiguity)

- [ ] Creative direction, brand pillars and seven-scene narrative (Documents A/B).
- [ ] Colour tokens and colour hierarchy (§B.1).
- [ ] Typography *direction* (§B.2).
- [ ] Logo/mark *requirements* (§B.3) — creation still pending.
- [ ] Website IA, page categories and navigation model (§C, Document C §1).
- [ ] Progressive-enhancement architecture and animation approach (GSAP + ScrollTrigger; pre-rendered media; optional WebGL + fallback) (§E, §G).
- [ ] Accessibility & responsive standards, including pause/resume + reduced-motion toggle (§I).
- [ ] Performance targets and **provisional** media budgets (§H).
- [ ] Cinematic refinements: Scene 03 alternatives, Scene 05 mode accuracy, Scene 06 pacing, Scene 07 real functionality (§G.6).
- [ ] Risk register approach (§K) and asset/licensing register structure (§J).

### L.2 Decisions requiring **your input**

- [ ] Framework choice (Astro recommended) and content-management approach (Git-CMS vs headless).
- [ ] Package manager, CI host, hosting/CDN provider, analytics/consent tooling.
- [ ] Launch scope: which optional pages are included at launch (FAQ, restricted items, claims, careers).
- [ ] Whether to include the optional WebGL route moment at all.
- [ ] i18n/currencies/languages for launch.
- [ ] Approval of the **five refinements** as final (Section 2 of the Stage 0 brief).

### L.3 Decisions requiring **business documentation**

- [ ] Business Fact Register items F-01 to F-16 (§D) — legal entity, services, coverage, modes, pickup/last-mile, pricing, optional services, contact channels, history.
- [ ] Real tracking provider/contract and data fields (§F).
- [ ] Quote model (request vs instant) and destination (§F).
- [ ] Real photography/facility/fleet access and releases (§J).

### L.4 Decisions requiring **legal review**

- [ ] Duties & taxes responsibility wording (F-09).
- [ ] Customs/documentation responsibility wording (F-08).
- [ ] Transit expectations and service guarantees (F-10).
- [ ] Restricted/prohibited goods policy (F-13).
- [ ] Licences, registrations, insurance credentials (F-14).
- [ ] Terms of service, privacy, cookies, claims/liability, accessibility statement.
- [ ] Trademark clearance/usage for logo/monogram.

### L.5 Decisions that can safely remain **provisional** until later stages

- [ ] Exact media budgets and frame counts — `PROVISIONAL — VALIDATE DURING STAGE 1/3`.
- [ ] Final licensed typefaces (interim open fallbacks allowed).
- [ ] Specific 3D vendor/tooling (resource choice, not scope).
- [ ] Optional pages timing (FAQ, careers, restricted items, claims).
- [ ] Optional WebGL inclusion (must keep SVG/static fallback).
- [ ] Post-launch analytics dashboards and A/B plans.

### L.6 Stage 0 approval gate

> **Stage 0 is complete when the business, input and legal items above are resolved or safely deferred, and this foundation is explicitly approved.**
>
> **Do not create a repository, initialize Git, install dependencies, generate/download assets, or begin implementation until you explicitly approve this foundation.**
>
> On approval, the project proceeds to **Stage 1 — Repository, Design System & Static Skeleton** (per Document C), still without the cinematic layer, which arrives in later stages.

---

*End of GTN Stage 0 Foundation & Decisions Lock.*
