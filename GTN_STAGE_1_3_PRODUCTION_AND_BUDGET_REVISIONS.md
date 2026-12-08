# GTN Stage 1.3 — Production & Budget Revisions

## Scope
This note records Stage 1.3 corrections to planning docs (no homepage rebuild, no GSAP install, no animation implementation).

## 1) Scene 03 correction (storyboard)
**Problem:** Scene 03 could be read as a conventional triptych/card grid.

**Revision (applied in `GTN_CINEMATIC_STORYBOARD_FINAL.md`):**
- Scene 03 is explicitly one **continuous cinematic environment** with three connected zones (sea/air/road) on a shared stage.
- The same parcel remains the anchored protagonist; modes are temporal alternatives, never simultaneous copies.
- Desktop is no card triptych / no independent stock-photo panels.
- Tablet/mobile receive dedicated vertical cinematic compositions (full-bleed scenes with same parcel anchor), not generic service cards.
- QA checklist updated to forbid triptych/card-grid interpretation.

## 2) Scene 05 route/mode truthfulness correction
**Problem:** Scene 05 risked implying every shipment follows the same sea route.

**Revision (applied in storyboard):**
- Scene 05 is explicitly an **illustrative** chosen route for one example journey.
- Default storyboard shows sea for continuity with Scenes 01/03, but copy/captions must state route/mode are examples, not universal.
- Accessibility caption requires the same illustrative/non-universal note.

## 3) GSAP architecture corrections
**Applied in `GTN_GSAP_IMPLEMENTATION_ARCHITECTURE.md`:**

| Issue | Correction |
|---|---|
| Motion preference changes must rebuild correct experience | Added requirement to listen to media-query `change` + `gtn:motion` event and rebuild via `mm.revert()`/context rebuild (not class-only toggle). |
| Pause/resume must be verified with scrubbed ScrollTriggers | Removed global `ScrollTrigger.disable()` pause pattern; pause pauses timelines/loops and gates non-scrub visual work; scrubbed triggers remain position source of truth. Added verification: pause mid-scene, scroll, resume, no jump. |
| Static fallback must survive initialization failures | Explicit rule: default server HTML/CSS remains readable if GSAP fails to load/init; no hidden content behind JS-only states. |
| Media decoding must use bounded cache | Replaced Map-of-all-bitmaps with bounded per-scene window (`maxDecodedPerScene` / keep window around playhead); decode just-in-time in small batches. |
| Initial critical transfer must be separated from deferred animation downloads | Initial critical total now excludes deferred hero sequence segment; segment is deferred (idle/after LCP/on-intent) but counted in Scene 01 allocation/cumulative. |
| Decoded image memory must be measured | Added explicit decoded-memory budget and formula; transfer size is not sufficient. QA requires DevTools memory/bitmap checks. |
| Avoid `content-visibility` on pinned stages/ancestors | Added explicit prohibition for pinned stages/ancestors; use containment/release on non-pinned sections only. |
| Scene 03 mobile treatment must match cinematic storyboard | Mobile timeline table changed to “No pin, dedicated vertical cinematic sequence (not cards)”. |

## 4) Media production plan reconciliation
**Applied in `GTN_CINEMATIC_ASSET_PRODUCTION_PLAN.md`:**

- M-01 row corrected to 2.2 MB / 0.8 MB media weight and marked as segment-split (Scene 01 start + Scene 02 doors).
- Added §9.2a reconciliation table mapping individual assets to scene ceilings.
- Clarified that shared assets are counted once; alternatives are not simultaneous downloads.
- Added §9.4 transfer/decode/memory reconciliation:
  - initial critical transfer excludes deferred sequence;
  - only current + next poster/frame preloaded;
  - max 2 alternative mode assets active/next;
  - decoded bitmap window bounded (8–12 frames) with formula showing why full decode is unacceptable;
  - memory measurement method defined.

## 5) Cumulative budgets unchanged
No cumulative ceiling values were changed. The fix was reconciliation/measurement clarity, not budget inflation.

| Budget | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Initial critical transfer | ≤ 2.5 MB | ≤ 1.8 MB | ≤ 1.2 MB |
| Hero LCP media | ≤ 350 KB | ≤ 280 KB | ≤ 200 KB |
| Per-scene media | ≤ 6 MB | ≤ 4 MB | ≤ 2.5 MB |
| Full-film cumulative media | ≤ 30 MB | ≤ 20 MB | ≤ 12 MB |
| Initial JS (gzip) | ≤ 170 KB | ≤ 150 KB | ≤ 130 KB |
| CSS (gzip) | ≤ 60 KB | ≤ 60 KB | ≤ 55 KB |
| Fonts total | ≤ 120 KB | ≤ 120 KB | ≤ 100 KB |
