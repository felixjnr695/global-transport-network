# GTN Stage 1.1 — Visual Recovery & Creative Direction Restoration

**Report date:** 7 December 2026  
**Repository:** `https://github.com/felixjnr695/global-transport-network.git`  
**Branch:** `main`  
**Scope:** Homepage visual recovery only; no business claims, routes or integrations were expanded.

## 1. Executive summary

Stage 1.1 replaced the CSS-illustration homepage with a photography-led, seven-scene cinematic narrative built on the approved headlines. The homepage now uses real licensed photographs, an art-directed responsive image component, editorial layouts, a recurring coral parcel seal and a consistent shipment tag.

The original GTN reference imagery and 3D cargo assets do not exist in the repository or its Git history. They were therefore replaced with clearly documented interim Pexels photography, not passed off as original or as GTN operations. A full production asset specification has been written in `GTN_VISUAL_ASSET_SPECIFICATION.md`.

The seven required scenes, headline contracts, route count, SEO, accessibility, motion controls, no-JavaScript fallback and business-truthfulness safeguards are preserved. Typecheck, formatting, unit tests, build and all 82 Playwright tests pass locally.

The main remaining limitation is visual: the screenshots and imagery could not be reviewed by a human or vision-capable reviewer in this session. Screenshots are committed for human inspection, and the source images were checked programmatically for valid structure and non-blank content. Final cinematic quality and the true 3D cargo continuity remain production work.

## 2. What was missing

The repository contained only `public/favicon.svg` as a visual file. Git history contains no deleted images, video, 3D models or animation frames. Stage 1 records that no real photography or cinematic media were produced.

Consequences:

- The approved blueprint’s GTN container, parcel, seal, route and handover assets did not exist.
- The previous homepage used CSS gradients, orbit graphics and cards. These are legitimate design elements, but they are not a substitute for the missing cinematic assets.
- No claim can be made that the final 3D cargo thread, commissioned photography or original GTN film was delivered.

Stage 1.1 therefore had two jobs: recover the homepage visually with honest interim assets, and specify exactly what production still owes.

## 3. What changed

### 3.1 New and changed files

| File                                      | Change                                                                                                                                          |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/assets/images/*.jpg`                 | 12 curated interim photographs added, with desktop/mobile art-directed pairs where needed                                                       |
| `src/components/ArtDirectedPicture.astro` | New responsive picture component: AVIF and WebP sources, mobile/desktop media queries, JPEG fallback, explicit dimensions and priority controls |
| `src/components/ShipmentTag.astro`        | New recurring shipment tag used to suggest continuity across scenes                                                                             |
| `src/components/CargoMark.astro`          | New coral parcel seal motif used as the recurring cargo identity                                                                                |
| `src/pages/index.astro`                   | Full rewrite as seven labelled scenes with photography, editorial copy, tags, seals and the tracking form                                       |
| `src/styles/global.css`                   | Cinematic scene styles, responsive art direction, route legend, cargo/parcel motifs and reduced-motion rules                                    |
| `src/components/FormIsland.tsx`           | Tracking form hydration changed from `client:visible` to `client:idle` for faster test/axe readiness and less layout blocking                   |
| `package.json`, `pnpm-lock.yaml`          | `sharp@0.35.6` added as a dev dependency for Astro image optimisation                                                                           |
| `docs/screenshots/*.jpg`                  | Desktop and mobile hero/full-page verification screenshots added                                                                                |
| `GTN_VISUAL_ASSET_SPECIFICATION.md`       | New asset audit, interim credits and production asset specification                                                                             |

No coordinates, coverage, transit times, customer names, certifications, pricing, tracking data or legal identities were invented.

### 3.2 Design direction implemented

- Deep ocean navy, warm sand and coral signal palette carried through every scene.
- Fraunces display typography for editorial headlines; Inter for controls and body copy.
- Full-bleed photography with gradient veils for readable white text.
- Alternating editorial splits rather than repeated card grids.
- A recurring coral seal and shipment reference (`GTN-04-217`) to create visual continuity between otherwise separate photographs.
- Documentary-style scene numbering (`Cargo Story / 01`, etc.) and shipment metadata as texture, not as fabricated live data.
- A route legend in Scene 05 that describes an illustrative departure–hub–destination journey without inventing real checkpoints.
- Deliberate dark final scene with a single tracking action.

## 4. Scene-by-scene implementation

| Scene | Section heading                                                         | Visual approach                                                                                                        | Key evidence                                                             |
| ----- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 01    | “Your World. Connected.”                                                | Full-bleed dawn cargo-ship hero; portrait art-directed mobile crop; coral seal; shipment tag; primary quote action     | `#scene-hero`, `hero-ship.jpg`, `hero-ship-mobile.jpg`                   |
| 02    | “Every shipment has a destination. Every detail matters.”               | Warehouse operator insert plus parcel-documentation inset in offset frames; cargo tag ties the container to the parcel | `#scene-details`, `warehouse-inspect.jpg`, `parcel-documentation.jpg`    |
| 03    | “Three ways forward. One shipment.”                                     | Three full-height transport panels for sea, air and road with graded labels and coral active marker                    | `#scene-modes`, `sea-freight.jpg`, `air-freight.jpg`, `road-freight.jpg` |
| 04    | “There is more to a shipment than transportation.”                      | Editorial split with customs/documentation photography and numbered handling capabilities                              | `#scene-customs`, `customs-coordination.jpg`, `parcel-documentation.jpg` |
| 05    | “From departure to destination, we keep things moving.”                 | Dark full-bleed journey plate with illustrative route legend and four movement stages                                  | `#scene-journey`, `journey-sea.jpg`                                      |
| 06    | “The destination was never just a place. It was someone’s expectation.” | Warm human handover scene with full-bleed delivery image and close detail inset                                        | `#scene-human`, `delivery-handover.jpg`, `delivery-detail.jpg`           |
| 07    | “Where is your shipment?”                                               | Dark containerscape leading into the real tracking form; `#destination` is the anchor target                           | `#destination`, `final-containers.jpg`, `FormIsland`                     |

All seven sections are direct children of `<main>` and carry `aria-labelledby` pointing at their visible headings, preserving the approved seven-scene contract.

## 5. Preserved contracts

### 5.1 Routes and SEO

- All 20 approved routes still build.
- Header links for `Track`, `Request a quote`/`Quote`, `Contact`, services and support remain present.
- Per-page titles, descriptions, canonical URLs, Open Graph/Twitter metadata, sitemap and robots output are unchanged.
- Legal pages remain draft and excluded from indexing.
- No new claims about GTN coverage, capabilities, partners or credentials were added.

### 5.2 Accessibility

- The first Tab stop still exposes text containing `Skip cinematic experience` and targets `#destination`.
- All seven scenes have labelled headings and valid heading order.
- The motion control group remains named `Motion preferences` with Reduce/Restore and Pause/Resume buttons.
- OS reduced-motion is respected; stored motion choices persist.
- Images use meaningful alt text where they convey content and empty alt text where they are decorative.
- The form remains labelled, keyboard-operable and announces honest unconfigured states.
- Axe checks pass with zero violations on the audited routes in both desktop and mobile projects.

### 5.3 No-JavaScript fallback

Without JavaScript the homepage still renders:

- the heading containing `Your World.`; and
- the text `An illustrative journey`;
- all seven scenes, all headings and all static content;
- the skip links and navigation.

The tracking form is progressively enhanced through a Preact island. Its no-JS fallback does not claim that a submission occurred.

### 5.4 Business truthfulness

- The homepage says the journey is illustrative.
- The shipment tag is a visual narrative device, not a live tracking result.
- Integration stubs still return `configured: false` and `transmitted: false`, with honest messages that nothing was sent.
- No real GTN staff, facilities, fleets, coverage, certifications, pricing or delivery commitments are depicted or claimed.

## 6. Responsive and art-direction work

- Desktop and mobile use different hero photographs, not a single centre crop.
- Full-bleed scene heights use viewport units with minimum fallbacks.
- Editorial splits collapse to a single column below `47.99rem`; insert frames stay readable rather than shrinking to thumbnails.
- Transport panels stack vertically on mobile with full-width media and readable labels.
- The route legend converts from a horizontal line to a vertical/simplified layout on small screens.
- The human scene keeps the faces and parcel crop visible on portrait screens.
- The final tracking form is usable at 320 px and above.
- No horizontal overflow was detected at 1440×900, 834×1112 or 390×844.

## 7. Performance and media evidence

Measurements were taken locally against a production build with a cold cache and unthrottled localhost. They are transfer-size evidence, not field Core Web Vitals.

| Viewport         | Initial transfer | Initial images | Hero media | Console errors | Failed requests |
| ---------------- | ---------------: | -------------: | ---------: | -------------: | --------------: |
| Desktop 1440×900 |          ~414 KB |        ~257 KB |    ~106 KB |              0 |               0 |
| Tablet 834×1112  |          ~336 KB |              — |     ~39 KB |              0 |               0 |
| Mobile 390×844   |          ~204 KB |              — |      ~6 KB |              0 |               0 |

After scrolling the entire page:

| Viewport | Total transfer | Image transfer |                                               Images loaded |
| -------- | -------------: | -------------: | ----------------------------------------------------------: |
| Desktop  |        ~711 KB |        ~554 KB |                                                          12 |
| Mobile   |        ~276 KB |        ~144 KB | 11 (the deliberately hidden handover detail is not fetched) |

Build output:

- 20 pages built.
- 166 optimised image variants generated.
- Hero output is eager and `fetchpriority="high"`; below-the-fold images are lazy.
- AVIF is served first, WebP second, JPEG fallback last.
- Only the hero is preloaded by priority; no WebGL, GSAP or heavy animation runtime was added.

These figures remain far below the provisional Stage 0 media budgets. Field LCP, CLS and INP have not been measured.

## 8. Verification performed

Commands run from the repository root:

- `pnpm typecheck` — 55 files checked, 0 errors, 0 warnings, 0 hints.
- `pnpm lint` — all matched files pass Prettier, including the new Markdown documents.
- `pnpm test:unit` — 30 tests passed.
- `pnpm build` — 20 pages and 166 image variants built successfully.
- `pnpm test:e2e` — 82 tests passed across desktop-chromium and mobile-chromium, covering routes, forms, motion, responsiveness and axe accessibility.

Additional checks:

- All homepage images were verified to decode and load after scrolling.
- The source photographs were checked with `sharp` metadata and statistics; none were blank or corrupt.
- No console errors, failed requests, bad responses or horizontal overflow were observed.
- Screenshots were captured and compressed for human review:
  - `docs/screenshots/homepage-desktop-hero.jpg` (~104 KB)
  - `docs/screenshots/homepage-desktop-full.jpg` (~746 KB)
  - `docs/screenshots/homepage-mobile-hero.jpg` (~34 KB)
  - `docs/screenshots/homepage-mobile-full.jpg` (~400 KB)

Local Playwright requires Chromium system libraries. On this machine they were extracted to a temporary prefix and supplied via:

```bash
LD_LIBRARY_PATH=/tmp/opencode/playwright-libs/usr/lib/x86_64-linux-gnu pnpm test:e2e
```

CI installs the libraries normally with `pnpm exec playwright install --with-deps chromium`.

## 9. README or portfolio framing

The implementation supports this honest description:

> A seven-scene, photography-led logistics homepage with art-directed responsive imagery, a recurring cargo identity and a real tracking-form entry point. The scene is built as a static, accessible, performant narrative rather than a 3D film. Original GTN campaign photography and the 3D cargo thread remain in production.

It must not be described as:

- “Original GTN photography”
- “Real GTN operations”
- “Live tracking”
- “3D cargo continuity delivered”
- “Final cinematic production”

## 10. Limitations and honest gaps

1. **No original visual assets were recovered.** Interim Pexels photography is used and credited in the asset specification.
2. **No 3D cargo continuity exists.** The container is not a persistent 3D protagonist. Continuity is suggested through a coral seal, a shipment tag and editorial sequencing.
3. **Human visual review is still required.** The screenshots could not be viewed in this session. Layout, loading, overflow and accessibility were verified programmatically; aesthetic judgement and final art direction approval remain human work.
4. **Interim photos are not GTN operations.** They must be replaced before any claim of real operational imagery.
5. **Performance is local, not field data.** No Lighthouse/field LCP, CLS or INP results are claimed.
6. **Integrations remain stubs.** Tracking, quote and contact still do not transmit data.
7. **Production domain and business facts remain pending.** Coverage, credentials, legal identity and contact channels must be confirmed before launch copy is expanded.

## 11. Stage 2 handoff

Stage 2 should begin only after the following are supplied or approved:

1. The C-01 container and C-02 parcel production assets, including the seal and label.
2. Approved real photography or commissioned imagery for environments, people and handover.
3. A decision on whether to build true 3D continuity or retain the photographic/editorial approach.
4. A mobile performance test on representative mid-range devices.
5. Human art-direction review of the committed screenshots.

Recommended Stage 2 sequence:

1. Replace interim hero and scene photography with approved production assets.
2. Add the container/parcel continuity sequence, keeping static posters and reduced-motion fallbacks.
3. Add the route draw and transport-mode motion only after posters and JS budgets are validated.
4. Re-run media budgets, axe, all routes and no-JS fallback checks.
5. Only then connect the tracking, quote and contact integrations.

## 12. Git commit and push

- Implementation commit: `a3c0e608692a20b8d75ec2cad43422c7a542cfa7` — `feat: restore homepage visual direction (Stage 1.1)`
- Documentation finalisation commit: the documentation-only commit immediately following the implementation commit; `git log --oneline -2` shows both.
- Push result: succeeded; `main` pushed to `origin/main`.
- Remote: `origin/main` — `https://github.com/felixjnr695/global-transport-network.git`

The implementation commit contains the 12 interim photographs, the new visual components, the seven-scene homepage, the cinematic styles, the verification screenshots and both Stage 1.1 documents. The documentation finalisation commit records the exact implementation hash and push result without altering the delivered site.
