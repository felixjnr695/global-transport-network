# GTN — GSAP Implementation Architecture

**Stage:** 1.2 — Cinematic Creative Audit, Storyboard & Asset Production Plan  
**Status:** Planning only. GSAP is **not installed**; no animation code was added. `package.json` currently has no `gsap` dependency.  
**Target stack:** Astro 7.4.14, Preact islands, TypeScript, native scroll, no Lenis, no WebGL at launch.

This document defines how the approved seven-scene film is built so it remains Astro-native, reversible, accessible, responsive and inside the media budgets.

---

## 1. Non-negotiable principles

Derived from `gsap-core`, `gsap-scrolltrigger`, `gsap-performance`, `gsap-frameworks` and `scrollytelling-director`:

1. **Native scroll is authoritative.** No scroll hijacking. No Lenis unless measured testing proves a real benefit (it does not at this stage).
2. **Scroll-linked, reversible timelines.** Prefer `scrub` timelines over one-shot enter animations so reverse scroll is coherent.
3. **Animate transform and opacity only.** Never animate `top`/`left`/`width`/`height` for movement.
4. **Pin only what is needed**, and never animate the pinned element itself — animate its children.
5. **Progressive enhancement.** With no JS, every chapter, headline, CTA and the form still works.
6. **One source of truth for progress.** Read progress from ScrollTrigger; never maintain parallel ad-hoc scroll listeners.
7. **Reduced motion is a full alternate edit**, not a disabled afterthought.
8. **No WebGL at launch.** The route is SVG. Realtime 3D is not required for the cargo thread.
9. **Clean up everything.** `gsap.context()`/`matchMedia` revert on breakpoint changes and navigation.
10. **Respect the existing architecture.** Astro renders the DOM; Preact islands stay isolated; the film controller is a plain module script, not a React app.

---

## 2. Current baseline vs target

| Aspect           | Current build                  | Target build                                    |
| ---------------- | ------------------------------ | ----------------------------------------------- |
| GSAP             | Not installed                  | `gsap` (core) + `ScrollTrigger` + `Flip`        |
| Scroll behaviour | Native, no triggers            | Native + per-scene scrub                        |
| Pinned stages    | None                           | 6 pinned chapters desktop/tablet; 3–4 on mobile |
| Transitions      | Background cuts                | Shared coral-seal transition layer              |
| Reduced motion   | CSS only (no motion to reduce) | Full static edit, no pins                       |
| Pause/resume     | Buttons set `data-motion` only | Buttons pause timelines + disable triggers      |
| Bundle           | ~14 KB JS                      | ≤170 / 150 / 130 KB gzip (D/T/M)                |

---

## 3. The “persistent cinematic stage”, precisely

A true realtime 3D object cannot persist across pre-rendered photographic plates. So the persistent stage is a **hybrid of three layers**, not one WebGL canvas:

1. **Per-chapter pinned stage** (`[data-cine-stage]`): each chapter owns a pinned viewport in which its pre-rendered media, copy and overlays are choreographed.
2. **Global transition layer** (`#gtn-transition`): a single full-viewport element reused by every boundary for the coral-seal wipe. One element avoids stacking crossfades and keeps the mark consistent.
3. **Cargo continuity proxies** (`.gtn-cargo-proxy`): the seal (C-03) and reference tag (D-03) are real DOM/SVG elements whose position/scale/opacity are handed from scene to scene so the eye reads one object. The _physical_ container/parcel motion lives inside the pre-rendered frames; the proxies carry identity across cuts.

**Rejected:** a single fixed stage containing all seven chapters. It complicates focus order, SEO, memory, and offscreen release, and provides no visual benefit because the cargo is media, not live 3D.

The chapter progress indicator and the transition layer are the only truly global cinematic elements.

---

## 4. Module and file structure (proposed)

```
src/
  components/
    CinematicStage.astro        // optional wrappers + data attributes, no logic
    TransitionLayer.astro       // #gtn-transition seal mask (server-rendered)
    CargoProxy.astro            // seal/tag proxies
  scripts/
    cinematic/
      index.ts                  // entry: feature detect, register, boot, cleanup
      context.ts                // gsap.context root + shared state
      motion-prefs.ts           // data-motion, CustomEvent bridge, reduced detection
      scenes/
        scene-01.ts             // each exports build(ctx)
        scene-02.ts
        scene-03.ts
        scene-04.ts
        scene-05.ts
        scene-06.ts
        scene-07.ts
      transitions.ts            // seal wipe, match cut, warm dissolve helpers
      media-scheduler.ts        // preload/decode/release current±1
      route.ts                  // SVG stroke-draw + marker travel
      progress.ts               // chapter ticks, active scene
      debug.ts                  // dev-only window.__GTN_CINEMATIC__
  pages/
    index.astro                 // <script> import '../scripts/cinematic/index' (deferred)
```

**Astro integration:** load the controller with a bundled `<script>` in `index.astro`:

```astro
<script>
  import '../scripts/cinematic/index';
</script>
```

Astro emits a deferred module. This avoids hydrating the whole film through Preact and keeps GSAP out of every page. `MotionControls` and `FormIsland` remain Preact islands. Do **not** wrap the film in a Preact island unless a real state interaction demands it; the DOM is already server-rendered.

---

## 5. Boot sequence

```ts
// scripts/cinematic/index.ts
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, Flip);
ScrollTrigger.config({ ignoreMobileResize: true });

const root = document.querySelector<HTMLElement>('main');
if (!root) throw new Error('GTN cinematic: main not found');

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const stored = localStorage.getItem('gtn:motion');
const reduced = stored === 'reduced' || (stored !== 'full' && prefersReduced.matches);

root.classList.add('gsap-ready');
document.documentElement.classList.toggle('cine-reduced', reduced);

const mm = gsap.matchMedia();
mm.add(
  {
    isDesktop: '(min-width: 64rem)',
    isTablet: '(min-width: 48rem) and (max-width: 63.99rem)',
    isMobile: '(max-width: 47.99rem)',
    reduce: '(prefers-reduced-motion: reduce)',
  },
  (context) => {
    const { isDesktop, isMobile, reduce } = context.conditions!;
    const mode = reduce || document.documentElement.dataset.motion === 'reduced';
    const ctx = gsap.context(() => {
      if (mode) {
        buildStaticEdit();
        return;
      }
      buildFilm({ isDesktop, isMobile });
    }, root);
    return () => ctx.revert();
  },
);
```

Rules:

- Content is **visible by default** in CSS. `.gsap-ready` may only introduce transform states when it is safe; never hide text behind `opacity: 0` in server CSS.
- If GSAP fails to load, `.gsap-ready` is never added and the static page remains.
- `gsap.matchMedia()` owns all breakpoint-specific timelines and reverts them automatically on change.

---

## 6. ScrollTrigger scene contract

Each scene exports a builder:

```ts
export interface SceneContext {
  scene: HTMLElement;
  stage: HTMLElement;
  index: number;
  isDesktop: boolean;
  isMobile: boolean;
  scheduler: MediaScheduler;
}

export interface SceneModule {
  id: string;
  build(ctx: SceneContext): void;
}
```

Scene build pattern:

```ts
const pinVh = isMobile ? 80 : 140;

const tl = gsap.timeline({
  defaults: { ease: 'none' },
  scrollTrigger: {
    trigger: scene,
    start: 'top top',
    end: () => `+=${(pinVh * window.innerHeight) / 100}`,
    pin: stage,
    pinSpacing: true,
    scrub: isMobile ? true : 0.8,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    refreshPriority: index,
    fastScrollEnd: !isMobile,
    onToggle: (self) => {
      stage.classList.toggle('is-active', self.isActive);
      self.isActive ? scheduler.enterScene(id) : scheduler.leaveScene(id);
    },
  },
});

// Example: Scene 01
tl.fromTo(
  '[data-layer="ship"]',
  { scale: 1.14, yPercent: 4 },
  { scale: 1, yPercent: 0, duration: 0.25 },
  0,
)
  .to('[data-layer="deck"]', { yPercent: -6, duration: 0.35 }, 0.2)
  .to('[data-cargo="container"]', { '--coral-glow': 1, duration: 0.25 }, 0.45)
  .fromTo(
    '[data-copy] > *',
    { yPercent: 40, autoAlpha: 0 },
    { yPercent: 0, autoAlpha: 1, stagger: 0.08, duration: 0.2 },
    0.55,
  );
```

Rules:

- `start: 'top top'`, `end` by viewport height, not fixed pixels.
- `scrub: 0.6–1` desktop/tablet; `true` on mobile for lower latency.
- `pin: stage`, not the whole `<section>`, and never animate `stage` itself.
- `invalidateOnRefresh: true` so `end` recalculates after resize/fonts/images.
- `refreshPriority` in document order.
- `fastScrollEnd` only where sensible; test on low-end devices.
- Do not call `ScrollTrigger.refresh()` on every resize; let matchMedia + explicit refresh points handle it.

### 6.1 Timeline progress map (desktop reference)

| Scene | 0.0             | 0.2               | 0.4             | 0.6            | 0.8                | 1.0                 |
| ----- | --------------- | ----------------- | --------------- | -------------- | ------------------ | ------------------- |
| 01    | Ship enters     | Container settles | Crane down      | Highlight      | Copy settled       | Isolate → wipe      |
| 02    | Set down        | Doors opening     | Parcel revealed | Scan/label     | Copy settled       | Parcel exits → wipe |
| 03    | Parcel anchored | Sea assembles     | Air assembles   | Road assembles | Copy/CTAs          | Resolve sea → wipe  |
| 04    | Enter office    | Docs beat         | Customs beat    | Parcel motif   | Copy/ops           | Stamp → wipe        |
| 05    | Board           | Route forms       | Arc draws       | Marker travels | Destination + copy | Funnel to street    |
| 06    | Take parcel     | Approach          | To door         | Handover       | Reaction + copy    | Warm dissolve       |
| 07    | Card reveals    | —                 | —               | —              | —                  | Footer              |

Mobile timelines use the same labels with shorter distances and fewer properties; see §7.

---

## 7. Responsive timelines with `gsap.matchMedia()`

```ts
mm.add(
  {
    desktop: '(min-width: 64rem)',
    tablet: '(min-width: 48rem) and (max-width: 63.99rem)',
    mobile: '(max-width: 47.99rem)',
  },
  (ctx) => {
    const { desktop, tablet, mobile } = ctx.conditions!;
    if (desktop) buildDesktopFilm();
    if (tablet) buildTabletFilm();
    if (mobile) buildMobileFilm();
    return () => {
      /* revert() happens via ctx */
    };
  },
);
```

Per-breakpoint decisions:

| Chapter | Desktop                              | Tablet                                | Mobile                             |
| ------- | ------------------------------------ | ------------------------------------- | ---------------------------------- |
| 01      | Full pin 140 vh, crane, copy stagger | Pin ~110 vh, tighter crop, copy above | Pin ~70 vh, single scale, no crane |
| 02      | 130 vh, frame sequence doors         | 100 vh, poster + short sequence       | 60 vh, 30-frame loop or stills     |
| 03      | 180 vh triptych                      | 120 vh stacked                        | **No pin**, three stacked cards    |
| 04      | 140 vh split                         | 100 vh stacked                        | No pin, short reveals              |
| 05      | 160 vh SVG route                     | 120 vh route full-width               | No pin, vertical route column      |
| 06      | 150 vh human sequence                | 110 vh                                | ~90 vh, decelerating               |
| 07      | 0–60 vh                              | 0 vh                                  | 0 vh                               |

**Mobile is not a scaled desktop.** Prefer stills and short sequences; total mobile media stays under 12 MB.

Bootstrap mobile detection:

```ts
const isTouch = window.matchMedia('(pointer: coarse)').matches;
const cores = navigator.hardwareConcurrency ?? 8;
const memory = (navigator as any).deviceMemory ?? 8;
const lowEnd = isTouch && (cores <= 4 || memory <= 4);
```

`lowEnd` skips frame sequences and pins, using posters + fades.

---

## 8. Scene transitions and cargo continuity

One global transition layer, driven by the outgoing scene so there is a single owner.

```html
<div id="gtn-transition" aria-hidden="true">
  <svg class="gtn-transition__seal" viewBox="0 0 64 64">…C-03…</svg>
  <div class="gtn-transition__fill"></div>
</div>
```

```ts
export function sealWipe(tl: gsap.core.Timeline, at: number, direction: 'in' | 'out') {
  const layer = document.querySelector<HTMLElement>('#gtn-transition')!;
  const seal = layer.querySelector('.gtn-transition__seal')!;
  const fill = layer.querySelector('.gtn-transition__fill')!;

  tl.set(layer, { autoAlpha: 1 }, at)
    .fromTo(
      seal,
      { scale: direction === 'in' ? 0.2 : 1 },
      { scale: direction === 'in' ? 1 : 8, duration: 0.12 },
      at,
    )
    .fromTo(
      fill,
      { clipPath: 'circle(0% at 50% 50%)' },
      { clipPath: 'circle(150% at 50% 50%)', duration: 0.18, ease: 'power2.inOut' },
      at + 0.06,
    )
    .to(layer, { autoAlpha: 0, duration: 0.01 }, at + 0.24);
}
```

For the tender 06→07 handoff, use a warm cross-dissolve, not the seal:

```ts
tl.to('[data-scene="06"]', { autoAlpha: 0, duration: 0.2 }, 0.8).fromTo(
  '[data-scene="07"]',
  { autoAlpha: 0 },
  { autoAlpha: 1, duration: 0.2 },
  0.85,
);
```

Continuity proxies:

```ts
// Move the same seal element between DOM slots with Flip (2D only).
const seal = document.querySelector('.gtn-cargo-proxy[data-proxy="seal"]')!;
const state = Flip.getState(seal);
document.querySelector('[data-slot="scene-07-tracking"]')!.appendChild(seal);
Flip.from(state, { duration: 0.5, ease: 'power2.inOut', absolute: true });
```

**Explicit boundary:** GSAP Flip animates **DOM/SVG layout** (seal, tag, labels). It **cannot** open container doors, transform a container into a parcel, move a camera through ocean geometry or relight a scene. Those are pre-rendered 3D/composited frames (M-01, M-02, M-04) scrubbed by the timeline. Do not attempt to fake 3D with Flip.

---

## 9. Route animation (SVG, no WebGL)

```ts
export function buildRoute(tl: gsap.core.Timeline, scene: HTMLElement) {
  const path = scene.querySelector<SVGPathElement>('[data-route-path]')!;
  const marker = scene.querySelector<SVGElement>('[data-route-marker]')!;
  const len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

  tl.to(path, { strokeDashoffset: 0, duration: 0.55 }, 0.3);

  const st = tl.scrollTrigger!;
  st.vars.onUpdate = () => {
    const p = gsap.utils.clamp(0, 1, (st.progress - 0.3) / 0.55);
    const point = path.getPointAtLength(len * p);
    gsap.set(marker, { x: point.x, y: point.y });
  };
}
```

- Use `getPointAtLength` rather than adding MotionPathPlugin, keeping the bundle lean.
- Marker uses `x`/`y` transforms only.
- SVG is decorative (`aria-hidden`); the origin/hub/destination meaning lives in real text.
- Mobile uses a vertical path variant; both are the same D-01 asset family.

---

## 10. Media loading, decode and release

```ts
class MediaScheduler {
  private bitmaps = new Map<string, Map<number, ImageBitmap>>(); // scene -> frameIndex -> bitmap
  private maxDecodedPerScene = 10; // bounded window around playhead
  private inflight = new Map<string, Promise<void>>();

  async enterScene(id: string) {
    await this.preloadPoster(id);
    void this.preloadPoster(nextId(id)); // only next poster
  }

  leaveScene(id: string) {
    this.pauseLoops(id);
    if (this.isFar(id)) this.releaseScene(id);
  }

  async ensureFrameWindow(id: string, frame: number, urls: string[]) {
    const keepStart = Math.max(0, frame - 2);
    const keepEnd = Math.min(urls.length - 1, frame + this.maxDecodedPerScene - 3);
    for (let i = keepStart; i <= keepEnd; i++) await this.decodeFrame(id, i, urls[i]);
    this.releaseOutsideWindow(id, keepStart, keepEnd);
  }

  private releaseOutsideWindow(id: string, keepStart: number, keepEnd: number) {
    const scene = this.bitmaps.get(id);
    if (!scene) return;
    for (const [index, bmp] of scene) {
      if (index < keepStart || index > keepEnd) {
        bmp.close();
        scene.delete(index);
      }
    }
  }

  releaseScene(id: string) {
    const scene = this.bitmaps.get(id);
    scene?.forEach((bmp) => bmp.close());
    this.bitmaps.delete(id);
    document.querySelectorAll<HTMLVideoElement>(`[data-scene="${id}"] video`).forEach((v) => {
      v.pause();
      v.removeAttribute('src');
      v.load();
    });
  }
}
```

- Preload **current + next poster/first frame** only. Do not preload next scene full sequence.
- `img.decode()` / `createImageBitmap` before swapping frames.
- Decode window is bounded (8–12 frames near playhead). Never decode all 90 desktop frames at once.
- Release bitmaps outside the active window and release far scenes completely.
- `IntersectionObserver` pauses video; `visibilitychange` pauses all loops/decoding work.
- **Do not use `content-visibility: auto` on pinned stages or their ancestors**; it can conflict with pin measurement/painting. Use containment/overflow controls on non-pinned offscreen sections only, and verify no layout jumps.
- Hook entry/exit from ScrollTrigger `onToggle`, not from global scroll listeners.
- Measure decoded bitmap memory during QA (DevTools memory snapshots / bitmap counts); transfer size alone is insufficient.

---

## 11. Reduced motion

Two triggers must be honored together:

1. OS `prefers-reduced-motion: reduce`.
2. The existing user setting (`localStorage['gtn:motion']` + `<html data-motion>`).

```ts
function buildStaticEdit() {
  document.documentElement.classList.add('cine-reduced');
  gsap.set('[data-copy] > *', { clearProps: 'all' });
  gsap.set('[data-cine-stage]', { clearProps: 'all' });
  // No ScrollTrigger instances are created.
  // CSS handles ≤200 ms crossfades between stills.
}
```

- No pin, no scrub, no parallax, no loops, no frame decoding.
- Each chapter renders its static still and the same copy; seven chapters remain.
- The cargo stills must show the same seal/livery so continuity survives.
- The transition layer is disabled; use CSS crossfades.
- If the user changes the toggle at runtime, the controller must listen for both `change` on the media query and the `gtn:motion` CustomEvent, then run `mm.revert()` / context rebuild and construct the correct edit (full or static). A static-class-only toggle is insufficient.
- Static fallback must also survive GSAP load/init failure: default server HTML/CSS remains readable with no hidden content.

---

## 12. Pause / resume integration

The existing `MotionControls` island already writes `data-motion` and `localStorage`. Extend it (Stage 3) to dispatch a CustomEvent:

```ts
window.dispatchEvent(
  new CustomEvent('gtn:motion', { detail: { mode: 'full' | 'reduced', paused: boolean } }),
);
```

The film controller listens:

```ts
let paused = false;
const sceneTimelines: gsap.core.Timeline[] = [];

function setPaused(next: boolean) {
  if (next === paused) return;
  paused = next;

  sceneTimelines.forEach((tl) => {
    if (paused) {
      tl.pause(); // freeze scrub-driven scene timelines
    } else {
      tl.play();
    }
  });

  // Pause/resume non-scrub decorative loops (e.g. grain/video) separately.
  document.querySelectorAll<HTMLVideoElement>('[data-cine-loop]').forEach((v) => {
    if (paused) v.pause();
    else void v.play().catch(() => {});
  });

  document.documentElement.dataset.cinePaused = paused ? 'true' : 'false';
}

window.addEventListener('gtn:motion', (e) => {
  const { paused: p } = (e as CustomEvent).detail ?? {};
  setPaused(Boolean(p));
});
```

- Pausing freezes cinematic timelines/loops in place and does **not** move scroll position.
- Native scrolling still works while paused.
- **Scrubbed ScrollTriggers remain the source of truth for position.** Do not globally `disable()` scrubbed ScrollTriggers during pause; disabling can desync scrub state. Instead pause scene timelines/loops and gate any non-scrubbed visual updates behind the paused flag.
- If a scene uses non-scrubbed `onUpdate` visual work, that work must check `paused` before applying frame swaps.
- On resume, timelines/loops continue from current state; call `ScrollTrigger.refresh()` only if layout changed while paused.
- The reduced-motion toggle (not pause) rebuilds the static/reduced edit via matchMedia.
- Verification must include: pause mid-scene, scroll while paused, resume, and confirm scene position matches scroll progress (no jump).

---

## 13. Resize and refresh handling

```ts
document.fonts.ready.then(() => ScrollTrigger.refresh());

window.addEventListener('orientationchange', () => {
  setTimeout(() => ScrollTrigger.refresh(), 200);
});

// After each scene poster/sequence first frame decodes:
poster
  .decode()
  .then(() => ScrollTrigger.refresh())
  .catch(() => {});
```

- `ScrollTrigger.config({ ignoreMobileResize: true })` avoids address-bar-triggered refreshes.
- `gsap.matchMedia()` reverts and rebuilds timelines on breakpoint change; do not manually kill per-scene triggers outside it.
- Do not refresh on every `resize` event; debounce if a custom refresh is unavoidable.
- Verify pinned spacing after font load; Fraunces/Inter metrics can change heights.

---

## 14. Flip: where it helps and where it cannot

**Use Flip for:**

- Moving the coral seal proxy from a scene overlay into the Scene 07 tracking card.
- The `GTN-01` reference tag reflowing between two DOM slots on breakpoint change.
- An operation list or label group changing layout when the grid reflows.
- Any “same element, new container” DOM transition where layout genuinely changes.

**Never use Flip for:**

- Container door opening.
- Container → parcel transformation.
- Camera moves, lighting changes, ocean motion.
- Implying 3D depth.

Those require pre-rendered frames/compositing (M-01, M-02, M-04). Flip is a 2D layout interpolator.

```ts
function moveSealToTracking() {
  const seal = document.querySelector<HTMLElement>('[data-cargo-proxy="seal"]')!;
  const slot = document.querySelector<HTMLElement>('[data-slot="tracking"]')!;
  const state = Flip.getState(seal);
  slot.appendChild(seal);
  Flip.from(state, { duration: 0.5, ease: 'power2.inOut', absolute: true });
}
```

---

## 15. Accessibility contract

- Pinned stages must not trap focus; DOM order is unchanged, so focus follows document order.
- Skip links (`Skip cinematic experience` → `#destination`) stay first and functional.
- Headings remain real `<h1>/<h2>`; each section keeps `aria-labelledby`.
- Copy is never hidden behind animation; server CSS keeps it visible.
- Decorative media is `aria-hidden`; meaningful media keeps alt text.
- The tracking form remains real DOM, labelled, keyboard-operable and `aria-live` for status.
- Pause and reduced-motion controls stay reachable in the header, keyboard-operable and state-announced.
- No strobing; no rapid full-screen flashing; grain/halation disabled under reduced motion.
- Focus styles remain visible on all CTAs and links during and after pinning.

---

## 16. Performance engineering

| Concern         | Rule                                                                            |
| --------------- | ------------------------------------------------------------------------------- |
| Properties      | `transform`, `opacity`, `clip-path` only. Never layout properties in scrub.     |
| Pinning         | Pin the stage, not the section; one active pin per scene; `anticipatePin: 1`.   |
| `will-change`   | Add only while a stage is active (toggle class in `onToggle`), remove after.    |
| `force3D`       | Only on elements that actually animate; not globally.                           |
| Frame sequences | ≤90/50/30 frames; decode via `createImageBitmap`; cap DPR 2.                    |
| Video           | Muted, `preload="none"`, poster-first, paused offscreen, no audio track.        |
| Offscreen       | Contain/release non-pinned offscreen sections; avoid `content-visibility` on pinned stages/ancestors. |
| Refresh         | Only after fonts/images/orientation, debounced.                                 |
| Scrub           | `0.6–1` desktop; `true` mobile; test on 4× CPU throttle.                        |
| Tickers         | No extra `requestAnimationFrame` loops; rely on GSAP ticker; pause when hidden. |
| JS budget       | GSAP + ScrollTrigger + Flip ≈75 KB gzip; app ≈40 KB; total ≤170/150/130.        |
| No extra libs   | No Lenis, no scroll library, no WebGL, no icon font.                            |

---

## 17. Failure modes and mitigations

| Risk                              | Mitigation                                                                     |
| --------------------------------- | ------------------------------------------------------------------------------ |
| Pin jank on low-end Android       | Skip pins/frames via `lowEnd`; shorten pin distances; test 4× throttle.        |
| CLS from pinned stages            | Reserve aspect-ratio boxes; `invalidateOnRefresh`; refresh after fonts/images. |
| iOS address-bar resize            | `ignoreMobileResize: true`; orientation debounce.                              |
| Focus lost during pin             | Pin a stage without removing focusable content from DOM order; verify Tab.     |
| Reduced motion rebuilt at runtime | `gsap.matchMedia` + `context.revert()`; rebuild both edits.                    |
| Pause leaves triggers advancing   | `ScrollTrigger.disable(false)` on pause; `enable(false)` + refresh on resume.  |
| Memory growth after full scroll   | MediaScheduler releases far scenes; close ImageBitmaps; pause video.           |
| GSAP fails to load                | No `.gsap-ready`; static page remains; all copy/CTAs/form usable.              |
| Tablet crop mismatch              | Dedicated tablet source/crop; `sizes` accounts for tall stages.                |
| Transition layer blocks clicks    | `pointer-events: none`; `aria-hidden`; autoAlpha 0 when idle.                  |

---

## 18. Verification plan (Stage 3+)

Playwright / browser checks:

1. **Static/no-JS:** all seven headings, CTAs and form visible; `#destination` skip works.
2. **Full motion:** `.gsap-ready` present; expected ScrollTrigger count; each scene pins and reverses cleanly.
3. **Reverse scroll:** scroll to bottom and back; cargo/seal/scene states remain coherent.
4. **Reduced motion:** `prefers-reduced-motion` → zero ScrollTriggers, stills + copy present; toggle rebuilds.
5. **Pause/resume:** progress freezes while paused; native scroll still works; resume continues.
6. **Resize:** 1440→834→390→320; matchMedia reverts/rebuilds; no overflow; no stuck pins.
7. **Assets:** every poster/sequence decodes; no 404s; lazy images load on approach.
8. **Performance:** network waterfall under budgets; LCP hero; CLS < 0.1; INP < 200 ms on throttled mobile.
9. **Accessibility:** axe zero violations; keyboard-only pass; focus visible through pinned scenes.
10. **Memory:** after a full scroll cycle, released scenes drop bitmaps/video and do not retain decoders.

---

## 19. Implementation sequencing (for approval)

1. Approve storyboard + asset plan.
2. Produce/approve C-01/C-02/C-03/C-04 (cargo thread) and the Scene 01/02 plates.
3. Install GSAP; add the controller shell, transition layer and media scheduler (no visual change yet).
4. Build Scene 01 + reduced-motion static edit; validate LCP, pinning, reverse scroll.
5. Build Scene 02 (frame sequence) and the container→parcel reveal.
6. Build Scenes 03–04 with the shared-stage and split layouts.
7. Build Scene 05 (SVG route) and Scene 06 (human sequence).
8. Build Scene 07 form/transition and Flip seal handoff.
9. Tablet + mobile re-authoring; low-end fallback.
10. Full performance, a11y, memory and human visual review.

No step may merge until the prior step passes verification and art-direction review.

---

## 20. Explicit non-goals

- No Lenis or scroll smoothing.
- No WebGL/three.js at launch.
- No realtime 3D cargo.
- No scroll hijacking or horizontal scroll hijacking.
- No animation that hides content from no-JS or assistive tech.
- No GSAP Flip used as a fake 3D transformation.
- No dependency added in Stage 1.2.
