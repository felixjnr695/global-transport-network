# GTN — Website & Implementation Roadmap

**Document:** C of 3 — Planning deliverable
**Project:** Global Transport Network (GTN)
**Stage:** Creative discovery & planning (pre-Stage-0 source of truth; consolidated into `GTN_STAGE_0_FOUNDATION_AND_DECISIONS_LOCK.md`)
**Companion:** Read with Document A (Brand Direction) and Document B (Cinematic Homepage Blueprint).

> Planning only. No repository, Git, application code or assets exist. This document defines **future** structure and staged delivery, plus the decisions and risks to resolve before implementation.

---

## 1. Website Architecture (Information Architecture)

The cinematic homepage is the signature, but the site must function as a complete courier/logistics business platform. The film is an experience layered on top of a **clear, conventional, fast** site — never a gate.

### 1.1 Page inventory

| # | Page | Path | Category | Primary purpose | Key functionality |
|---|---|---|---|---|---|
| 1 | Homepage | `/` | Essential launch | Cinematic story + conversion hub | 7-chapter film, tracking CTA, quote CTA, contact |
| 2 | Shipment tracking | `/track` | Essential launch | Track a shipment | Reference input, status timeline, help |
| 3 | Get a quote | `/quote` | Essential launch | Request/obtain pricing | Multi-step form, route/mode, summary, submit |
| 4 | Shipping services (hub) | `/services` | Essential launch | Overview of capabilities | Links to modes + customs + logistics |
| 5 | Sea freight | `/services/sea-freight` | Essential launch | Sea freight detail | FCL/LCL explainers **[TO CONFIRM]**, CTA |
| 6 | Air freight | `/services/air-freight` | Essential launch | Air freight detail | Express/consolidated explainers **[TO CONFIRM]**, CTA |
| 7 | Road freight | `/services/road-freight` | Essential launch | Road freight detail | FTL/LTL, first/last mile **[TO CONFIRM]**, CTA |
| 8 | Customs & international logistics | `/services/customs-logistics` | Essential launch (wording `REQUIRES LEGAL REVIEW`) | Documentation/customs/duties/regs | Explain process honestly; CTA |
| 9 | About the company | `/about` | Essential launch (facts `PENDING`) | Trust & brand | Vision, people, values (no invented history) |
| 10 | Contact & customer assistance | `/contact` | Essential launch (channels `PENDING`) | Support access | Form, channels, FAQ, hours **[TO CONFIRM]** |
| 11 | Track help / FAQ | `/support/tracking-help` | Essential launch | Reduce support load | Where to find reference, common statuses |
| 12 | FAQ / Help centre | `/support` | Optional | Self-serve answers | Searchable FAQ |
| 13 | Legal: Terms of service | `/legal/terms` | Essential launch (`REQUIRES LEGAL REVIEW`) | Legal | Static legal content **[TO CONFIRM/legal]** |
| 14 | Legal: Privacy policy | `/legal/privacy` | Essential launch (`REQUIRES LEGAL REVIEW`) | Legal + consent | Static + cookie/consent links |
| 15 | Legal: Cookies | `/legal/cookies` | Essential launch (`REQUIRES LEGAL REVIEW`) | Consent transparency | Preference controls |
| 16 | Legal: Prohibited/restricted items | `/legal/restricted-items` | Optional (requires info; `REQUIRES LEGAL REVIEW`) | Compliance | Static **[TO CONFIRM]** |
| 17 | Legal: Claims & liability | `/legal/claims` | Optional (requires info; `REQUIRES LEGAL REVIEW`) | Policy | Static **[TO CONFIRM]** |
| 18 | Accessibility statement | `/accessibility` | Essential launch | Commitment | Static |
| 19 | Careers (optional) | `/careers` | Optional (`PENDING`) | Hiring **[TO CONFIRM]** | Listings |
| 20 | 404 / error | `/*` | Essential launch | Recovery | Helpful links to track/quote/contact |

> The authoritative business/legal dependencies for each page are in `GTN_STAGE_0_FOUNDATION_AND_DECISIONS_LOCK.md` §D. Extra pages (locations, integrations, API, news, multi-language) are **Future expansion**, not launch-blocking.

### 1.2 Navigation model

**Global header (always available, including during the cinematic pin):**

- **Logo** → Home
- **Services** (dropdown/mega-menu): Sea · Air · Road · Customs & Logistics · All services
- **Track** (direct link — no dropdown; high-intent)
- **Quote** (primary button — distinct accent)
- **Company**: About · Contact · Careers(optional)
- **Utility**: language (future), **reduced-motion toggle**, contact/support
- **Mobile:** compact bar = Logo · Track · Menu; menu = full nav + Quote CTA + contact.

**Principles:**
- **Track and Quote are never behind a menu** on desktop; on mobile both are one tap from the bar.
- Header sits above the film and is **transparent over Scene 01**, switching to solid on scroll (with reduced-motion safe transition).
- **Skip link** ("Skip cinematic experience") is the first focusable element, jumping to Scene 07 functional content.
- Footer: sitemap groups (Services, Company, Support, Legal), contact, social **[TO CONFIRM]**, languages (future).

### 1.3 Content & URL conventions

- Semantic, human-readable slugs; stable URLs.
- Each service page follows a consistent template (hero, what it is, how it works, process, FAQ, CTA).
- Legal/policy pages are plain, readable, linked from footer everywhere.
- **SEO:** real server-rendered text for all headings/body; metadata per page; structured data where truthful (Organization/Service); no content hidden behind JS-only rendering.

---

## 2. Delivery Model & Guiding Standards

A recommended default stack is proposed to make the roadmap concrete, but it is **not yet committed** and should be confirmed in **Stage 0** (see `GTN_STAGE_0_FOUNDATION_AND_DECISIONS_LOCK.md` §E). The architecture should remain framework-agnostic in its content model.

**Recommended (to confirm):**
- Static/SSR framework for fast first paint and SEO (e.g., **Astro** or **Next.js**), with the cinematic layer as progressive enhancement.
- **GSAP + ScrollTrigger** for scene orchestration (per Document B).
- **CSS** for layout/UI; **SVG** for editorial/data; **pre-rendered media** for 3D moves; optional single **WebGL** route moment with SVG fallback.
- Content in a structured source (MDX/CMS) so copy and legal pages are editable without code changes.
- Hosting with **edge CDN**, image/video optimization, and analytics gated by consent.

**Non-negotiable standards (apply to every stage):**
- No scroll hijacking; native scroll authoritative.
- Real text and real CTAs exist without JS.
- `prefers-reduced-motion` honored + persistent toggle + explicit **pause/resume motion** control.
- WCAG 2.2 AA, keyboard operable, screen-reader sensible.
- Core Web Vitals budgets enforced (LCP < 2.5s, CLS < 0.1, INP < 200ms, mobile p75).
- No fabricated business claims or live-tracking data.
- Real, working business functionality outranks cinematic polish.

---

## 3. Implementation Stages

Each stage is **small, independently deliverable, and independently verifiable**. Stages are sequenced by dependency. "Verification" lists concrete checks, not vibes. `[GATE]` marks approval checkpoints.

---

### Stage 0 — Foundation & Decisions Lock

**Objective:** Lock the decisions that everything downstream depends on, and record them in the Stage 0 foundation document before any code exists.
**Expected outcome:** Approved foundation (`GTN_STAGE_0_FOUNDATION_AND_DECISIONS_LOCK.md`) covering brand, IA, business fact register, technical decisions, integrations, cinematic foundation, media budgets, accessibility standards, asset/licensing register, risks and approval gate. No cinematic code yet.
**Technical considerations:**
- Confirm stack, package manager, repo strategy (**repository not created in Stage 0**), environments (dev/staging/prod), CI approach.
- Confirm fonts (licensing), palette tokens, logo assets.
- Confirm **business fact register** (Foundation §D; mirrored §7) — nothing may be claimed before it's filled.
- Define content model for pages, services, legal, FAQ.
- Define performance budget, provisional media budgets (Foundation §H) and device test matrix.
- Record motion-control requirements: reduced-motion + persistent toggle + explicit pause/resume.
**Dependencies:** GTN sign-off on Documents A/B/C; legal input on policies and duty/tax messaging; brand asset delivery.
**Responsive requirements:** Define breakpoints (mobile `<768`, tablet `768–1199`, desktop `≥1200`) and the device test list (low-end Android, mid iPhone, tablet, desktop, landscape phone).
**Verification requirements:**
- [ ] Signed-off token/type/logo set.
- [ ] Completed fact register for launch-critical claims.
- [ ] Stack + hosting decision recorded (or explicitly deferred as provisional).
- [ ] Approved IA (page inventory) and nav model.
- [ ] Media budgets, accessibility standards and pause/resume motion control recorded.
- [ ] `[GATE]` Stage 0 approval to create repository and begin build.

---

### Stage 1 — Repository, Design System & Static Skeleton

**Objective:** Create the project base, design tokens, and the accessible static website (all pages, real text, working nav) **without** the cinematic layer.
**Expected outcome:** A deployable, fully navigable, accessible multi-page site shell with placeholder-but-honest content and functional layout at all breakpoints.
**Technical considerations:**
- Scaffold framework; lint/format/typecheck; base CI (build + a11y/format checks).
- Implement design tokens (CSS custom properties) from Document A §5.
- Self-host subset fonts with `font-display: swap` + metric fallbacks.
- Shared layout: header (with Track/Quote/Contact), footer, skip link, reduced-motion toggle (functional, persisted), and pause/resume motion control.
- Build all page routes from §1.1 with real semantic structure; **stub** tracking/quote with clearly labelled "not yet live" behaviour (no fake data).
- SEO metadata, sitemap, robots, structured data scaffolding.
**Dependencies:** Stage 0 complete.
**Responsive requirements:** All pages usable at 3 breakpoints; 44px touch targets; fluid type via `clamp()`; no horizontal overflow.
**Verification requirements:**
- [ ] Builds cleanly; lint/type passes.
- [ ] Automated a11y scan (axe) on key templates passes with no critical issues.
- [ ] Keyboard-only navigation works across header/nav/forms/footer.
- [ ] Lighthouse baseline recorded (structure/CWV baseline).
- [ ] All page URLs resolve; 404 page works.
- [ ] `[GATE]` Design-system + skeleton review.

---

### Stage 2 — Business Functionality (Tracking, Quote, Contact) — Non-Cinematic

**Objective:** Deliver the real business tools as fast, accessible pages independent of the film, so the site is useful before the cinematic build.
**Expected outcome:** Working tracking flow (against a real/confirmed backend or an explicit integration-ready contract), quote request flow, and contact/support, all validated and accessible.
**Technical considerations:**
- **Tracking backend is external and TBD [TO CONFIRM provider/API].** Until confirmed, implement the **UI + validation + states** against a documented adapter interface; never fabricate statuses.
- Quote: multi-step form with validation, save/resume, clear "what happens next"; no fake pricing unless a real rate engine exists.
- Contact: validation, spam mitigation, confirmation, response expectation copy.
- Error/empty/loading states; `aria-live` announcements; server-side validation mirroring client.
- Privacy/consent for any analytics; data handling per policy.
**Dependencies:** Stage 1; confirmed tracking provider/contract; confirmed quote model; legal/privacy copy.
**Responsive requirements:** Forms fully usable one-handed on mobile; large targets; visible labels (no placeholder-only); errors adjacent and announced.
**Verification requirements:**
- [ ] Tracking: valid/invalid/not-found/error states behave correctly against the adapter (mock until real API).
- [ ] Quote: validation, multi-step persistence, successful submit path verified end-to-end in staging.
- [ ] Contact: submit path + confirmation + spam guard verified.
- [ ] Keyboard + screen-reader pass on all forms.
- [ ] No PII leaked to logs/analytics; consent gating verified.
- [ ] `[GATE]` Business-tools sign-off (site is already useful).

---

### Stage 3 — Cinematic Scene 01 (Hero) in Isolation

**Objective:** Prove the hardest technical/craft pattern on the most important scene: pinned, scroll-scrubbed, reversible hero with the cargo reveal.
**Expected outcome:** Scene 01 implemented behind a feature flag with a static reduced-motion fallback, within performance budget, reversible, and accessible.
**Technical considerations:**
- Integrate GSAP + ScrollTrigger; establish the **scene master-timeline pattern**, shared transition overlay (coral seal), and media scheduler.
- Ship hero via image sequence / scrubbed video with poster + responsive frames.
- Implement cargo continuity mark on container; headline/CTA reveal on scroll progress.
- Feature-flag the film so it can be disabled per environment.
- Enforce animation on transform/opacity only; pause when offscreen.
**Dependencies:** Stage 1; locked cargo container asset/model pre-render; confirmed transition-overlay component.
**Responsive requirements:** Dedicated mobile composition (shorter pin, fewer frames, vertical text/stage); tablet intermediate; no layout shift; DT/tablet/mobile each verified.
**Verification requirements:**
- [ ] Scroll forward and backward renders coherently (no state drift).
- [ ] Reduced-motion shows static fallback with identical copy/CTAs.
- [ ] Explicit **pause/resume** control freezes and resumes motion without losing scroll position, keyboard-operable and announced.
- [ ] Offscreen scene pauses tickers/video (profiler-verified).
- [ ] CWV/LCP within budget on throttled mid-tier mobile.
- [ ] Keyboard: skip link works; header Track/Quote reachable during pin.
- [ ] `[GATE]` Scene 01 craft + performance review before scaling the pattern.

---

### Stage 4 — Scenes 02–04 (Facility, Modes, Operations)

**Objective:** Extend the proven pattern across the facility reveal, the three-mode triptych, and the human operations chapter.
**Expected outcome:** Scenes 02–04 fully built, reversible, responsive, reduced-motion safe, with cargo continuity preserved and service-page CTAs wired.
**Technical considerations:**
- Container→parcel reveal via frame sequence; parcel singled out with persistent coral seal.
- Real human photography integration (operator, specialists, handling) with grade matching.
- Scene 03 shared-stage mode assembly; **service CTAs link to real modes pages**.
- Scene 04 honest documentation/customs language; overlay system for operation labels.
- Asset preloading/`content-visibility`; release decoders after scenes.
**Dependencies:** Stage 3 pattern; locked parcel model; real photography/footage for P-01..P-03; confirmed customs/duty wording.
**Responsive requirements:** Scene 03 triptych → stacked mode cards on mobile; Scene 04 photo/text alternation on tablet/mobile; shorter pins on touch; all CTAs full-width.
**Verification requirements:**
- [ ] Cargo continuity QA checklist (Doc B §3.4) passes across 01→04.
- [ ] Scene 03 presents sea/air/road as **alternatives for one shipment** (no simultaneous duplicate cargo).
- [ ] Service CTAs navigate to correct pages (no dead links).
- [ ] Reduced-motion fallback for 02–04 verified.
- [ ] Reverse-scroll coherent across 02–04 boundaries.
- [ ] Performance: frame/media budget respected on low-end mobile.
- [ ] `[GATE]` Narrative-through-Scene-04 review.

---

### Stage 5 — Scenes 05–07 (Global Route, Delivery, Conversion Hub)

**Objective:** Complete the narrative with the global route, the emotional delivery, and the functional conversion finale.
**Expected outcome:** Full seven-scene film; route visualization (SVG/optional WebGL + fallback); warm delivery sequence; Scene 07 hosting the real tracking/quote/contact tools from Stage 2.
**Technical considerations:**
- Scene 05: SVG route draw + marker travel; optional single WebGL globe with **automatic SVG/static fallback**; vertical route map on mobile.
- Scene 06: real photography/film; warm grade; decelerating motion; emotional pacing.
- Scene 07: real DOM tracking form (from Stage 2), quote/contact CTAs, help links; autofocus **not** forced.
- Warm dissolve 06→07; scene progress indicator complete and keyboard navigable.
**Dependencies:** Stage 4; route/destination assets; confirmed tracking adapter; delivery photography/footage (P-04..P-06).
**Responsive requirements:** Vertical route map on mobile; full-width delivery photography; Scene 07 form first and tappable on mobile.
**Verification requirements:**
- [ ] Full 7-chapter story reads correctly start→finish and finish→start.
- [ ] Scene 05 reflects the **mode appropriate to the represented route** (not always air).
- [ ] Scene 06 emotional pacing protected — single headline, no overlays/promos/premature CTAs.
- [ ] WebGL fallback triggers correctly where unsupported/low-power.
- [ ] Scene 07 tracking/quote/contact fully functional (per Stage 2 backend contract).
- [ ] Reduced-motion full-film fallback verified end to end.
- [ ] `[GATE]` Full-film narrative + functionality review.

---

### Stage 6 — Hardening: Performance, Accessibility, Resilience

**Objective:** Take the complete experience to production quality under real-world constraints.
**Expected outcome:** Meets CWV and a11y targets on the device matrix; robust no-JS/degraded states; stable layouts; tested across browsers.
**Technical considerations:**
- Media budget audit; frame counts/resolution per breakpoint; DPR caps; code/image/video compression.
- `content-visibility`, lazy loading, preload strategy (current+next only), decoder release.
- Animation profiling on low-end devices (4× CPU throttle); eliminate layout-triggering properties.
- No-JS: all seven chapters render as static accessible sections; forms degrade with clear messaging.
- Cross-browser (iOS Safari autoplay/scrub, Firefox, Chrome/Edge) testing.
- Consent-gated, lightweight analytics; no scene tracking that harms INP.
**Dependencies:** Stage 5 complete.
**Responsive requirements:** Full pass at all breakpoints + landscape phone; touch, keyboard, and switch/assistive tech checks.
**Verification requirements:**
- [ ] CWV green (p75 mobile) on staging: LCP < 2.5s, CLS < 0.1, INP < 200ms.
- [ ] Automated + manual a11y audit (WCAG 2.2 AA): keyboard, SR, contrast, focus, reduced motion.
- [ ] No-JS/degraded render verified (all copy/CTAs/nav present).
- [ ] Cross-browser + device matrix sign-off.
- [ ] Analytics consent + data-handling verified.
- [ ] `[GATE]` Production-readiness review.

---

### Stage 7 — Launch Readiness & Go-Live

**Objective:** Final QA, content/legal completeness, SEO, monitoring, and a controlled launch.
**Expected outcome:** A launched, monitored site with complete legal/functional pages and rollback/feature-flag control.
**Technical considerations:**
- Final content/legal review (all **[TO BE CONFIRMED]** items resolved or safely worded).
- SEO: metadata, sitemap, canonical, structured data (truthful), redirects.
- Monitoring: error tracking, Web Vitals RUM, uptime, alerting; feature flags for the film.
- Backup/rollback plan; hosting/env hardening; security headers/CSP compatible with media.
- Post-launch analytics dashboards (consent-respecting).
**Dependencies:** Stage 6; legal sign-off; resolved fact register; tracking provider live.
**Responsive requirements:** Final spot-check at all breakpoints on real devices; verify degraded networks (Slow 4G / offline-ish).
**Verification requirements:**
- [ ] Legal/privacy/cookie/accessibility pages live and linked.
- [ ] All CTAs/forms verified in production with real services.
- [ ] Monitoring + alerts firing correctly.
- [ ] Feature-flag kill-switch for cinematic layer tested.
- [ ] Launch checklist complete; rollback rehearsed.
- [ ] `[GATE]` Go-live approval.

---

### Stage 8 — Post-Launch Iteration (ongoing)

**Objective:** Improve based on real data and feedback without destabilising the experience.
**Expected outcome:** Measurable improvements in conversion, performance and support reduction.
**Technical considerations:** A/B or gradual feature-flag rollouts; RUM review; do not add motion that harms CWV/a11y; keep localisation/extensibility in mind.
**Dependencies:** Live site + analytics.
**Responsive requirements:** Re-check any change across breakpoints and reduced-motion.
**Verification requirements:** Each change passes the same CWV/a11y gates before release; regressions monitored.

---

## 4. Dependency Map (condensed)

```
Stage 0 (decisions/foundation)
  └─> Stage 1 (repo, design system, static site)
        └─> Stage 2 (real tracking/quote/contact)
        └─> Stage 3 (Scene 01 pattern) ──> Stage 4 (Scenes 02–04) ──> Stage 5 (Scenes 05–07)
                                                        │
Stage 2 ───────────────────────────────────────────────┴─> Stage 5 (Scene 07 wiring)
        └─> Stage 6 (hardening) ──> Stage 7 (launch) ──> Stage 8 (iterate)
```

Note Stage 2 and Stage 3 can run in parallel after Stage 1; Stage 5 depends on both.

---

## 5. Cross-Cutting Verification Matrix

Every stage is checked against these before its gate:

| Area | Check |
|---|---|
| Narrative | Story continuity, cargo thread identity, headline accuracy |
| Responsive | Mobile / tablet / desktop + landscape phone |
| Motion | Forward + reverse coherence; reduced-motion fallback complete; pause/resume control works |
| Performance | Media budget; CWV; offscreen pause; low-end throttle |
| Accessibility | Keyboard, SR, contrast (AA), focus, forms, skip link |
| Honesty | No fabricated claims, statuses, coverage or pricing |
| Resilience | No-JS/degraded render; feature-flag kill-switch; browser matrix |
| SEO | Real text, metadata, sitemap, truthful structured data |

---

## 6. Technical Risks

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | **Cargo continuity breaks** across scenes (object looks different) | Med | High | Lock one source-of-truth 3D model + mark early; continuity QA checklist per build; grade matching at cuts |
| R2 | **Mobile performance** from heavy scrub/media | High | High | Enforce media/frame budgets; image sequences + responsive frames; pause offscreen; device-tier testing; reduce pin lengths |
| R3 | **Scroll-linked motion harms accessibility / causes discomfort** | Med | High | Native scroll only; robust reduced-motion fallback + persistent toggle + explicit pause/resume control; no flashing |
| R4 | **Tracking backend** integration delays or unavailable | Med | High | Build UI against adapter contract now; don't fake data; integrate when provider confirmed |
| R5 | **Fake/inflated business claims** creep into copy | Med | High | Fact register (§7); legal review; qualitative defensible language only |
| R6 | **Framework/GSAP/media coupling** makes the film fragile | Med | Med | Progressive enhancement; film behind feature flag; static fallback always works |
| R7 | **iOS Safari quirks** (autoplay, scrubbed video seeking) | Med | Med | Poster-first; image-sequence fallback; `playsinline`/muted; test Early |
| R8 | **Licensing** (fonts, footage, GSAP plugins) | Low–Med | Med | Confirm rights in Stage 0; prefer free GSAP core/ScrollTrigger or licensed Club plugins |
| R9 | **SEO loss** from JS-only narrative | Low | Med | SSR/static real text for all chapters and pages |
| R10 | **Scope creep** (extra pages, WebGL everywhere) | High | Med | Stage gates; WebGL optional + fallback; defer non-essential pages |
| R11 | **WebGL fallback** inconsistency on low-power devices | Med | Med | Detect capability/battery; default to SVG; static final fallback |
| R12 | **Cumulative media weight** delays LCP | Med | High | Prioritize Scene 01 LCP; lazy-load; preload current+next only |

---

## 7. Unresolved Business Decisions & Information To Confirm

> These must be resolved (or safely worded) before the affected stage. Nothing here may be invented in copy. The authoritative, status-tracked version is `GTN_STAGE_0_FOUNDATION_AND_DECISIONS_LOCK.md` §D (Business Fact Register).

**Business / commercial**
1. Actual **service coverage**, lanes, transit expectations and SLAs.
2. **Pricing model** — instant quote vs. request; rate sources; surcharges.
3. **Duties & taxes responsibility** per lane (who pays what) — critical for Scene 04 copy.
4. Which services are **included vs. optional** (insurance, packaging, customs brokerage, last-mile).
5. **Contact channels**, support hours, response-time expectations, languages.
6. Legal entity name, registered address, company history/facts (only if GTN approves publishing).
7. Regulatory registrations, licenses, insurance and **liability/claims** terms.
8. **Prohibited/restricted items** policy.

**Brand / assets**
9. Final **logo/monogram** and trademark status/usage rights.
10. Licensed **typefaces** (or approved open alternatives) and weights.
11. Availability and rights of **real photography/footage** (facilities, fleet, people) with releases.
12. Final **cargo model** approval (container livery + parcel seal mark geometry).
13. Brand voice samples and approved legal-adjacent copy.

**Technical / integration**
14. **Tracking provider/API** and data contract (statuses, auth, rate limits).
15. **Quote engine** integration (if instant pricing) or CRM/form destination.
16. CRM/email routing for contact and quote submissions; spam strategy.
17. Analytics/consent tooling and privacy requirements (GDPR/CCPA/other jurisdictions).
18. Hosting/platform preferences, existing accounts, domain/DNS ownership.
19. Launch markets/currencies/languages (i18n scope).
20. SEO ownership of existing domain/history (redirects, canonical).

**Legal / compliance**
21. Terms of service, privacy policy, cookie policy content (legal-authored).
22. Accessibility statement wording and compliance target confirmation.
23. Jurisdiction-specific advertising/claim restrictions.

---

## 8. Final Recommendations

**As creative director:** Protect the single-story concept. The cargo thread is the brand. Invest early in one locked cargo model and a disciplined continuity/marking system; it is the difference between "cool scroll site" and "unforgettable brand film."

**As motion designer:** Favor restraint and reversibility. Use a small motion grammar (calm easing, forward cargo travel, match-cut through the seal). Treat every transition as a craft moment, not a transition to hide. Keep the emotional Scene 06 quiet.

**As UX strategist:** The film must never block the task. Ship real tracking/quote/contact **before** the cinematic layer (Stage 2 precedes Stage 3/5) so the site earns money while the film is built. Keep Track and Quote one action away at all times. Be scrupulously honest about what is live.

**As senior frontend architect:** Build the film as progressive enhancement over a fast, accessible, server-rendered site. Use GSAP + ScrollTrigger for orchestration, pre-rendered media for realism, SVG/CSS for editorial/UI, and at most one optional WebGL moment with a fallback. Enforce media and CWV budgets as gates, not afterthoughts. Never fake tracking data or business claims.

**Definition of done for this stage:** Documents A, B and C are complete and mutually consistent; the seven-scene narrative, cargo continuity strategy, responsive re-authoring, asset inventory, animation architecture, website IA, staged roadmap, risks and decision register are all defined; decisions requiring GTN input are clearly flagged.

---

## 9. Planning Phase (pre-Stage-0) Completion Report

**Deliverables produced (planning only):**
1. `GTN_CREATIVE_DISCOVERY_AND_BRAND_DIRECTION.md` — vision, positioning, audiences, creative direction, visual identity, storytelling principles, human photography direction, messaging.
2. `GTN_CINEMATIC_HOMEPAGE_BLUEPRINT.md` — seven-scene storyboard, scene animation behavior, cargo continuity, camera/environment transitions, desktop/tablet/mobile compositions, asset inventory, animation architecture, performance/accessibility, conversion strategy.
3. `GTN_WEBSITE_AND_IMPLEMENTATION_ROADMAP.md` (this document) — website IA & navigation, staged implementation roadmap with verification, dependency map, risks, decision register.

**Consistency check:** ✅ Brand palette/tokens, cargo continuity mark, motion grammar, seven-chapter narrative, CTA hierarchy, and accessibility/performance standards are referenced identically across all three documents.

**Constraints honored:** ✅ No repository created, no Git initialized, no commits/pushes, no application code, no assets generated or downloaded, no implementation started. No company history, capabilities, coverage or credentials invented; all such facts are marked **[TO BE CONFIRMED]**.

**Outstanding decisions blocking implementation:** see §7 and Foundation §D (notably cargo model approval, tracking provider, duty/tax responsibility, real photography rights, pricing model).

**Recommended next step:** Review and approve Documents A–C and the Stage 0 foundation (`GTN_STAGE_0_FOUNDATION_AND_DECISIONS_LOCK.md`). Complete the **Stage 0 approval gate** (Foundation §L). The repository must not be created until Stage 0 is explicitly approved; only then proceed to **Stage 1 (Repository, Design System & Static Skeleton)**. Do not begin cinematic implementation before the foundation is approved.

---

*End of Document C — planning phase deliverables, consolidated into GTN Stage 0.*
