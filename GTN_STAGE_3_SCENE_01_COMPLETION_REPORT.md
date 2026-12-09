# GTN Stage 3 — Scene 01 — The World Opens — Completion Report

**Stage:** 3 — Cinematic Scene 01  
**Status:** Implemented, browser-verified, committed and pushed  
**Date:** 9 December 2026  
**Repository:** `https://github.com/felixjnr695/global-transport-network.git`  
**Branch / remote:** `main` → `origin/main`  
**Latest implementation commit:** `58fba08d8f8dc064f4da64b38a72a6025a8a9307`  
**Push result:** succeeded — `8b8716e..58fba08 main -> main`; remote `refs/heads/main` resolves to `58fba08d8f8dc064f4da64b38a72a6025a8a9307`.

---

## 1. Objective and implementation summary

Scene 01 now opens the homepage as a scroll-driven, pinned cinematic stage instead of a static hero
image. The stage combines a graded sea plate, a masked container-berth plate, inline SVG cranes and
ship, a CSS quay/deck, and a detailed GTN-01 container built from the approved C-01 identity master.
A coral Orbit Seal glow becomes the transition point into the next chapter.

The headline remains **Your World. Connected.** with the required supporting message **We move what
matters, wherever life takes it.** Both are real server-rendered text. The CTAs, meta line, shipment
tag, skip link and seven-section structure remain in the static document.

The implementation deliberately uses native scrolling, 2D layering, transforms and opacity only. It
does not claim a 3D render, a physical container loading sequence, or commissioned GTN footage.

---

## 2. Files created and modified

### Created

| File                                             | Purpose                                                                              |
| ------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `src/components/cinematic/CargoDefs.astro`       | Hidden SVG sprite: C-01 container derivative, C-03 Orbit Seal, gradients and glow.    |
| `src/components/cinematic/Scene01.astro`         | Scene 01 markup, media imports, full/detail cargo crops, copy, actions, rail, caption. |
| `src/scripts/cinematic/index.ts`                 | Motion-state reader, `gtn:motionchange` bridge, dynamic import, route-swap cleanup.  |
| `src/scripts/cinematic/scene-01.ts`              | GSAP timeline, ScrollTrigger pin, portal positioning, pause ticker, lifecycle.       |
| `GTN_STAGE_3_SCENE_01_COMPLETION_REPORT.md`      | This report.                                                                         |

### Modified

| File                   | Change                                                                                       |
| ---------------------- | -------------------------------------------------------------------------------------------- |
| `src/pages/index.astro` | Replaced the old static hero with `<Scene01 />`; removed the two old hero image imports.     |
| `src/styles/global.css` | New Scene 01 visual system, responsive/static overrides, header overlay, CTA stacking fix.   |
| `package.json`          | Added `gsap` `^3.15.1`.                                                                      |
| `pnpm-lock.yaml`        | Locked GSAP.                                                                                 |
| `.prettierignore`       | Ignores `.agents/` and `GTN_*.md` so repository-wide formatting checks remain meaningful.     |

The Stage 1.3 cargo identity masters were not modified. `prompt.txt` and unrelated untracked user
files were not committed.

---

## 3. GSAP architecture and timeline

### Loading and state

- The page is static Astro. Scene animation is loaded with a dynamic `import('./scene-01')` after the
  DOM is ready, so GSAP is not in the critical server-rendered HTML path.
- Initial motion state is read from `localStorage` (`gtn:motion`, `gtn:motion:paused`) and from
  `prefers-reduced-motion: reduce`, then updated by the existing Preact `MotionControls` through the
  `gtn:motionchange` event.
- JavaScript sets `html.cine-ready` only after the scene is built. Text is never hidden by server CSS
  while waiting for animation.
- `html.cine-active` is added by an `IntersectionObserver` only while the hero is on screen, so
  `will-change` is not left promoted across the whole homepage.
- If the dynamic GSAP import fails, `cine-ready` is removed and the static composition remains.

### ScrollTrigger

- One ScrollTrigger pins the **stage**, never an animated child.
- `start: 'top top'`, `scrub: 0.65`, `anticipatePin: 1`, `invalidateOnRefresh: true`,
  `pinSpacing: true`.
- The timeline is always paused. ScrollTrigger scrub drives `totalProgress`; the timeline cannot
  free-run away from the scroll position.
- Pin distance is `window.innerHeight * factor`:
  - desktop: `1.32`
  - tablet: `0.95`
  - mobile: `0.60`
  - short landscape: `0.34`
- `gsap.matchMedia()` scopes the timeline to:
  - `isDesktop`: `(min-width: 64rem)`
  - `isTablet`: `(min-width: 40rem) and (max-width: 63.999rem)`
  - `isMobile`: `(max-width: 39.999rem)`
  - `isShort`: `(min-width: 40rem) and (max-height: 32rem)`

### Timeline

| Element        | Start                         | End                            | Position |
| -------------- | ----------------------------- | ------------------------------ | -------- |
| Sea plate      | `yPercent 2`, `scale 1.08`    | `yPercent -4`, `scale 1`       | `0`      |
| Berth plate    | `yPercent 3`                  | `yPercent -6`                  | `0`      |
| Cranes         | `xPercent 0.6`, `yPercent 2`  | `xPercent -1.6`, `yPercent 0`  | `0`      |
| Ship           | `xPercent 0.8`, `yPercent 1.4`| `xPercent -3.4`, `yPercent -1` | `0`      |
| Haze           | `opacity 0.5`                 | `opacity 0.82`                 | `0`      |
| Cargo subject  | `yPercent 0`, `scale 0.975`   | `yPercent -1.5`, `scale 1.035` | `0`      |
| Copy           | `yPercent 0`                  | `yPercent -4`                  | `0`      |
| Seal glows     | `opacity 0.35`                | `opacity 0.95`                 | `0.34`   |
| Focus wash     | `opacity 0`                   | `opacity 0.55`                 | `0.72`   |
| Portal fill    | `opacity 0`, `scale 0.55`     | `opacity 0.2`, `scale 1`       | `0.72`   |
| Portal ring    | `opacity 0`, `scale 0.42`, `rotate -10` | `opacity 0.9`, `scale 1`, `rotate 0` | `0.72` |
| Cargo push     | —                             | `scale 1.06`                   | `0.72`   |

The portal center is measured from the visible seal-glow bounding box, then written to
`--portal-x` / `--portal-y` on the stage. The portal ring stays aligned with the seal at the reveal
and remains fully inside the viewport.

### Pause, resume and cleanup

- Pausing records `tl.totalProgress()` and a GSAP ticker holds that progress while native scrolling
  continues.
- Resuming removes the ticker, sets `tl.totalProgress(trigger.progress)` and calls
  `ScrollTrigger.update()`, so the scene resumes at the correct scroll position.
- `gsap.matchMedia()` revert, the observer disconnect, CSS custom-property removal, event-listener
  removal and `astro:before-swap` teardown are all wired. No ScrollTriggers are left after route
  navigation.
- No Lenis, no ScrollSmoother, no WebGL and no scroll hijacking.

---

## 4. Cargo identity and art direction

- `CargoDefs.astro` is a clean scene derivative of:
  - `src/assets/cargo/gtn-container-c01-identity-master.svg`
  - `src/assets/cargo/gtn-orbit-seal-master.svg`
- The container keeps the approved front three-quarter geometry, coral band placement, corrugation,
  stencil zone, door seam, GTN-01 identification and Orbit Seal relationship. Production-sheet
  annotations and dimension lines are omitted.
- The Orbit Seal is also used as the portal ring at the end of the scroll.
- The shipment tag uses the existing `ShipmentTag` component with **Sea freight · GTN-01**.
- Photography reuses two already-committed art-directed plates:
  `journey-sea.jpg` for the ocean and `final-containers.jpg` for the masked, desaturated berth band.

**Documented deviation:** the container is intentionally staged on the foreground quay/deck rather
than floating at sea. This preserves the readability of the approved identity and keeps the
container as the protagonist. The ship is an offshore inline SVG illustration; this is a layered 2D
composition, not a photoreal 3D shot. A visible desktop caption states this honestly.

C-02 parcel, C-04 label production sheet and the full C-05 state sheet are reserved for later
chapters; Scene 01 uses the C-01 and C-03 identity only.

---

## 5. Responsive art direction

| Viewport              | Composition                                                                                       | Pin spacer |
| --------------------- | ------------------------------------------------------------------------------------------------- | ---------: |
| Desktop `1440×900`    | Two-column grid, full container SVG (`viewBox 230 160 1010 570`), rail and caption.                | `2088 px`  |
| Tablet `820×1180`     | Single column; detail crop (`viewBox 600 360 560 390`); larger copy; actions and meta below.      | `2301 px`  |
| Mobile `390×844`      | Single column; detail crop; supporting second sentence hidden; subject capped at `92% / 20rem`.   | `1350 px`  |
| Landscape `844×390`   | Compact two-column arrangement; lead/meta hidden; subject capped at `22rem`.                      | `523 px`   |
| Short `≤704 px` tall  | Lead and foot hidden; copy, subject and actions remain.                                          | varies     |

The full desktop crop and the tighter detail crop are deliberate edits, not a scaled-down desktop
image. The detail crop keeps the coral band, seal and GTN-01 identification visible.

The header overlays the stage with a negative margin (`-4.8125rem` desktop, `-7.125rem` below
`64rem`) so the cinematic stage starts at the top of the viewport beneath the sticky header. The
mobile motion control duplicate in the header is hidden to avoid layout shift; motion controls
remain available in the mobile menu and footer.

The mobile cargo subject was moved from an initial downward offset to `yPercent: 0` and constrained
to `min(92%, 20rem)`. This removed the earlier subject-to-CTA box overlap at 390 px and 360 px.
At the tablet edge (`768×1024`) the decorative subject is `pointer-events: none` and the action row
has `z-index: 3`, so the CTAs stay clickable even where the transparent bottom of the crop meets the
button row.

---

## 6. Reduced motion, pause and resilience

- **Reduced motion:** `state.mode === 'reduced'` adds `html.cine-static`, removes `cine-ready` and
  returns before the timeline is built. There is no pin, no portal and no scrub. The same copy,
  cargo still, image plates and CTAs form the static alternate edit.
- **Manual pause:** freezes the timeline while native scrolling continues. The stage and content
  remain visible; the animation resumes in sync.
- **No JavaScript:** the server-rendered hero remains visible. The no-JS check showed 7 sections,
  1 `h1`, no horizontal overflow and the portal ring at `opacity: 0`; no essential content depends on
  animation.
- **Failure fallback:** if the GSAP module fails to load, `cine-ready` is removed and the static hero
  is used.
- **Semantics and controls:** one scene `h1`, skip link, keyboard-reachable CTAs, visible focus
  styles, `aria-pressed` motion controls and a pre-existing accessible mobile menu were preserved.

The header descriptor contrast was corrected to `#53606a` for the dark hero (measured axe contrast
approximately 4.96:1). The final accessibility e2e run passes.

---

## 7. Browser verification and screenshots

Verification used Playwright Chromium at desktop, tablet, mobile, landscape, reduced-motion and
no-JavaScript settings. The scene was checked at four scroll positions per animated viewport: top,
middle, pin end and post-pin.

| Viewport              | Title at top (`y`, lines) | Subject top / height | End subject | Errors | Overflow |
| --------------------- | ------------------------: | -------------------: | ----------: | -----: | -------: |
| Desktop `1440×900`    | `387`, ~2 lines          | `487 / 373`          | `465 / 405` | 0      | no       |
| Tablet `820×1180`     | `189`, ~2 lines          | `493 / 435`          | `467 / 472` | 0      | no       |
| Mobile `390×844`      | `194`, ~2 lines          | `340 / 217`          | `327 / 236` | 0      | no       |
| Landscape `844×390`   | `212`, ~2 lines          | `134 / 239`          | `119 / 260` | 0      | no       |

- Reduced-motion: `cine-static` true, no timeline, portal width `0`, title at `y 387`, motion state
  `reduced`, no overflow.
- No-JS: title at `y 387`, stage `1440×900`, portal `block` with ring `opacity 0`, 7 sections,
  1 `h1`, no overflow.
- Pin spacers: `2088 / 2301 / 1350 / 523` px.
- CTA hit-test at the `768×1024` pin end returned the button, not the decorative cargo layer.
- Pixel analysis confirmed the coral container identity is visible on every viewport, not only the
  desktop composition.

Screenshots and raw geometry are in `/tmp/opencode/final/`:

```
desktop-top.png, desktop-mid.png, desktop-end.png, desktop-post.png
tablet-top.png, tablet-mid.png, tablet-end.png, tablet-post.png
mobile-top.png, mobile-mid.png, mobile-end.png, mobile-post.png
landscape-top.png, landscape-mid.png, landscape-end.png, landscape-post.png
reduced-top.png, nojs-top.png, results.json
```

These artifacts are local verification outputs and are not committed. They were inspected through
DOM geometry, element hit-testing, computed styles and pixel/colour statistics; automated checks
cannot substitute for a final human art-direction review.

---

## 8. Performance

Measured on headless Chromium at `390×844`, 4× CPU throttling, 1.6 Mbps down / 150 ms latency:

| Metric                         | Result |
| ------------------------------ | ------ |
| LCP                            | ~2.5 s |
| CLS                            | 0.0065 (one font/mobile-menu shift); a separate cold run reported 0 |
| Initial transfer               | 272.8 KB across 21 resources |
| Long tasks on load             | 3 tasks, 62–347 ms |
| Warm scroll frame interval     | median 16.7 ms, p95 ~100 ms, max 200 ms, 1/45 frames >100 ms |
| Cold scroll frame interval     | average 34.4 ms, p95 99.9 ms, 10/45 frames >50 ms |

The Scene 01 route bundle is about 115 KB raw / 45 KB gzip. The sea plate is eager/high priority; the
berth plate is eager/low priority; later scene media keep their existing lazy loading. Only transform
and opacity are animated. `will-change` is scoped to the visible hero via `cine-active`, then removed.
No WebGL, Lenis or additional animation dependency was introduced.

The environment is noisy; the occasional >100 ms frame on 4× CPU is a real limitation, not a claim of
perfect smoothness on low-end hardware.

---

## 9. Build and test results

| Command            | Result |
| ------------------ | ------ |
| `pnpm build`       | Passed |
| `pnpm typecheck`   | 0 errors, 0 warnings, 0 hints |
| `pnpm lint`        | Passed (`prettier --check .`) |
| `pnpm test:unit`   | 30 / 30 passed |
| `pnpm test:e2e`    | 82 / 82 passed (desktop + mobile Chromium) |

The e2e suite includes route inventory, responsive overflow/CTA checks, accessibility/axe checks,
motion control behavior, forms and no-JS readability. The motion tests cover pause/resume and
reduced-motion behavior.

---

## 10. Known limitations and remaining visual gaps

1. **2D, not photoreal 3D.** The container and seal are layered SVG derivatives. There is no
   volumetric lighting, true perspective camera or physical cargo transformation. The caption says
   so on desktop.
2. **No commissioned GTN footage.** The plates are existing art-directed stock/site photography. The
   ship and cranes are illustrated inline SVG assets, not photographed GTN operations.
3. **Quay staging deviation.** The container is composed on the quay rather than at sea to preserve
   identity readability. This is an art-direction decision, not a literal terminal simulation.
4. **No human handover or loading choreography.** Those moments belong to later scenes and require
   assets that do not exist yet.
5. **Tight 360 px composition.** The small-phone layout has only 3–4 px of box clearance between the
   cargo and the CTA row at some positions. Nothing overlaps or blocks input, but it has less
   breathing room than the 390 px composition and would benefit from a dedicated small-phone still.
6. **Occasional throttled-mobile frame spikes.** Warm scrolling is usually ~16.7 ms, but 4× CPU runs
   still show occasional 100–200 ms frames. There is no claim of guaranteed 60 fps on low-end
   phones.
7. **Chromium-only automated verification.** The implementation uses standard CSS/SVG/GSAP APIs, but
   Safari and Firefox were not manually exercised in this stage.
8. **Cache-busting and image art direction.** The two photographic plates are graded and masked to
   fit the palette; a future production pass should replace them with commissioned GTN plates if the
   visual direction is approved.

---

## 11. Git

- Implementation commit: `8b8716e3587868e37e0dd38e15feee9f7fc44d7a`
  (`feat: implement Stage 3 cinematic Scene 01`).
- CTA stacking/pointer-events follow-up: `58fba08d8f8dc064f4da64b38a72a6025a8a9307`
  (`fix: keep cinematic CTAs above decorative cargo layer`).
- Push: `8b8716e..58fba08 main -> main` succeeded. Remote `refs/heads/main` resolves to
  `58fba08d8f8dc064f4da64b38a72a6025a8a9307`.
- This report is committed in a follow-up documentation commit on `main`; see `git log -3`.
- Intentionally not committed: `prompt.txt`, `.agents/`, `skills-lock.json`, pre-existing Stage 1.2
  audit/report files, and the empty temporary file at the repository root.
