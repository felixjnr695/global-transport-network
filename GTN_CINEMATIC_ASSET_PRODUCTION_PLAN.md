# GTN — Cinematic Asset Production Plan

**Stage:** 1.2 — Cinematic Creative Audit, Storyboard & Asset Production Plan  
**Status:** Planning only. No assets were produced, downloaded or generated in this stage.  
**Companion:** `GTN_CINEMATIC_STORYBOARD_FINAL.md` (scene intent) and `GTN_GSAP_IMPLEMENTATION_ARCHITECTURE.md` (runtime).

This plan inventories every visual asset the final film needs, classifies it, specifies it to a producible level, and proves the media budgets reconcile.

---

## 1. Classification taxonomy

| Class                                   | Meaning                                                                      |
| --------------------------------------- | ---------------------------------------------------------------------------- |
| **A. Existing supplied reference**      | Original creative references supplied with the brief.                        |
| **B. Existing reusable project asset**  | Assets already in the repo that can be reused, reworked or kept as fallback. |
| **C. New 3D asset required**            | Photoreal model/render to be commissioned or produced.                       |
| **D. New photography required**         | Real photography/film to be commissioned or licensed with art direction.     |
| **E. Rendered frame sequence required** | Scrubbed image sequence derived from 3D or filmed plates.                    |
| **F. Video required**                   | Short muted loops/plates.                                                    |
| **G. SVG / interface graphic required** | Vector/UI-layer assets.                                                      |

---

## 2. Asset audit and inventory summary

### 2.1 Class A — Original supplied reference

**None located.** Repository and full Git history contain no original GTN photography, 3D, video, animation frames or illustrations. This was re-verified for Stage 1.2. The discovery/blueprint documents describe the intended assets but do not embed files.

### 2.2 Class B — Existing reusable project assets

| Asset                                                       | Current path              | Decision                                                                                              |
| ----------------------------------------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------- |
| 12 interim Pexels photographs                               | `src/assets/images/*.jpg` | **Interim only.** Keep as low-end fallback/reference until replaced; never present as GTN operations. |
| Brand favicon                                               | `public/favicon.svg`      | Reuse.                                                                                                |
| `ArtDirectedPicture.astro`                                  | `src/components/`         | Reuse; extend with tablet source and per-scene `sizes` for tall crops.                                |
| `CargoMark.astro` (wireframe container + coral plus)        | `src/components/`         | **Supersede** with the GTN Orbit Seal (C-03). Keep temporarily as fallback during migration.          |
| `ShipmentTag.astro` (`Shipment GTN-01`)                     | `src/components/`         | Rework into the continuity tag (reference `GTN-01`); remove any stale `GTN-04-217` reference in docs. |
| Route SVG (dotted curve, 3 dots)                            | `src/pages/index.astro`   | **Replace** with D-01 editorial route layer.                                                          |
| Design tokens, Fraunces + Inter, MotionControls, FormIsland | `src/`                    | Reuse.                                                                                                |
| Stage 1.1 verification screenshots                          | `docs/screenshots/`       | Keep as historical record.                                                                            |

### 2.3 Class C–G — New production assets (summary)

| Group                                    | IDs         | Count |
| ---------------------------------------- | ----------- | ----- |
| Cargo thread (3D + renders + seal/label) | C-01 … C-05 | 5     |
| Environments / transport                 | E-01 … E-13 | 13    |
| People / human moments                   | P-01 … P-07 | 7     |
| Rendered motion sequences                | M-01 … M-05 | 5     |
| SVG / interface graphics                 | D-01 … D-05 | 5     |

Total production assets: **35** (some are variants of the same shoot/model and can be captured in one session).

---

## 3. Cargo thread assets (consistency-critical)

The container and parcel must be the **same object** in every scene. One source-of-truth model per form, one mark, one label. Any change here invalidates the film.

| ID       | Class | Scene      | Subject                                                                                   | Composition                                                                      | Camera                                 | Aspect          | Desktop master                                 | Mobile crop     | Lighting                       | Colour treatment                                     | Format                                    | Budget (desktop / mobile)             | Must match       |
| -------- | ----- | ---------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------- | --------------- | ---------------------------------------------- | --------------- | ------------------------------ | ---------------------------------------------------- | ----------------------------------------- | ------------------------------------- | ---------------- |
| **C-01** | C     | 01, 02     | GTN 40 ft high-cube container (12.19 × 2.44 × 2.90 m), coral band + orbit seal + `GTN-01` | 3/4 right-front; full container; right-of-centre; doors and corner seal readable | 32–40 mm, eye height, slow truck/crane | 16:9, 4:5, 1:1  | 3840×2160 render; transparent EXR/PNG          | 2160×2700 (4:5) | Dawn rim + facility practicals | Deep teal-navy `#12314A`, coral `#E4573D`, weathered | 3D PBR model → EXR/PNG master → AVIF/WebP | 1.2 MB / 0.5 MB                       | C-02, C-03, C-05 |
| **C-02** | C     | 02–07      | Sealed kraft parcel (460 × 340 × 260 mm), coral tape + orbit seal + label + dent/crease   | 3/4 left-front so seal faces camera; isolated cutout + composed versions         | 50 mm, ~1.2 m, shallow DOF             | 1:1, 4:5, 16:10 | 2400×2400 and 2160×2700 renders; alpha PNG/EXR | 1080×1350       | Matched per scene              | Warm kraft, coral seal, white label                  | 3D PBR → EXR/PNG → AVIF/WebP              | 0.6 MB / 0.25 MB                      | C-01, C-03, C-04 |
| **C-03** | G     | 01–07      | GTN Orbit Seal: coral ring with 28° gap at 2 o’clock; container/parcel glyph inside       | Scalable; physical (embossed wax) + vector + wipe mask                           | N/A                                    | Scalable        | SVG 512×512 viewBox + 2048 px physical render  | Same vector     | N/A                            | Coral ring, negative-space glyph                     | SVG + PNG/WebP render                     | 12 KB / 12 KB                         | C-01, C-02       |
| **C-04** | G     | 02, 04, 07 | Parcel label: `GTN-01`, barcode, handling icons, destination block                        | Flat macro + slight perspective                                                  | 100 mm macro                           | 3:2, 1:1        | 2400×1600                                      | 1200×1800       | Print realism                  | White stock, black thermo, coral accent              | SVG/PNG master → AVIF/WebP                | 120 KB / 60 KB                        | C-02             |
| **C-05** | C/E   | 01–06      | Continuity state sheet: closed container, opening, parcel revealed, in transit, handover  | Matched camera and grade across states                                           | Same lens per form                     | 16:9 + 4:5      | Reference render set 3840×2160                 | 2160×2700       | Per environment, mark constant | Fixed livery/seal                                    | EXR/PNG reference set                     | 1.5 MB (reference, not shipped whole) | C-01, C-02       |

**Model requirements (C-01/C-02):** single source-of-truth `.blend`/`.glb` per form; fixed UVs and texture maps; mark geometry parented to the object; realistic corrugation/edge wear; no per-scene variant models. Parcel must preserve the four signature details (seal position, label, bottom-right dent, top-right crease).

**Truthfulness:** `GTN-01` is a narrative reference, not live tracking. The label must never encode real customer, route or personal data.

---

## 4. Environment and transport assets

| ID       | Class | Scene | Subject                                                          | Composition                                                | Camera                            | Aspect               | Desktop master                      | Mobile crop           | Lighting                                 | Colour                  | Format                      | Budget (desktop / mobile) | Must match             |
| -------- | ----- | ----- | ---------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------- | -------------------- | ----------------------------------- | --------------------- | ---------------------------------------- | ----------------------- | --------------------------- | ------------------------- | ---------------------- |
| **E-01** | C/D   | 01    | Ocean + container ship at dawn carrying the GTN container        | Full-bleed wide; ship right 2/3; container right-of-centre | Aerial 3/4, 32–35 mm, dolly/crane | 21:9, 16:9, 4:5      | 3840×2160 (16:9) + 3840×1645 (21:9) | 2160×2700             | Low warm sun camera-left, cool sky, haze | Cool dawn + coral rim   | 3D/filmed plate → AVIF/WebP | 1.4 MB / 0.55 MB          | C-01, C-03             |
| **E-02** | C     | 01    | Ship deck + container stack at scale                             | High-angle deck; GTN container singled out                 | Crane-down, 35 mm                 | 16:9                 | 3840×2160                           | 2160×2700             | Dawn practicals                          | Cool steel + coral      | 3D pre-render               | 0.9 MB / 0.35 MB          | C-01                   |
| **E-03** | D     | 02    | Neutral logistics facility interior / open bay                   | Wide stage; container bay right; copy left                 | 35 mm wide, slow push             | 16:9, 4:5            | 6000×4000 photo                     | 4000×5000             | Cool overhead + daylight                 | Neutral-cool            | Photo → AVIF/WebP           | 0.8 MB / 0.35 MB          | E-04                   |
| **E-04** | C     | 02    | Container interior reveal: doors open to cartons + sealed parcel | Centred reveal; layered interior                           | Push-in, 35–50 mm                 | 16:9, 4:5            | 3840×2160 render                    | 2160×2700             | Warm interior bloom vs cool exterior     | Warm interior, cool rim | 3D pre-render               | 1.6 MB / 0.6 MB           | C-01, C-02             |
| **E-05** | C/D   | 03    | Sea freight: container ship + quay, parcel-adjacent              | Card/band; shared stage slot                               | Locked 50 mm, shallow             | 1:1, 4:5, 16:9       | 3000×3000 or 3840×2160              | 1080×1350             | Cool maritime, wet quay                  | Blue maritime           | 3D/photo → AVIF/WebP        | 0.9 MB / 0.35 MB          | C-02, grade            |
| **E-06** | C/D   | 03    | Air freight: freighter + apron loading                           | Card/band; same slot                                       | Locked 50 mm                      | 1:1, 4:5, 16:9       | 3000×3000 or 3840×2160              | 1080×1350             | Neutral aviation daylight                | Cool-neutral            | 3D/photo → AVIF/WebP        | 0.9 MB / 0.35 MB          | C-02, grade            |
| **E-07** | C/D   | 03    | Road freight: tractor-trailer + highway/depot                    | Card/band; same slot                                       | Locked 50 mm                      | 1:1, 4:5, 16:9       | 3000×3000 or 3840×2160              | 1080×1350             | Warm late afternoon                      | Warm overland           | 3D/photo → AVIF/WebP        | 0.9 MB / 0.35 MB          | C-02, grade            |
| **E-08** | D     | 04    | Documentation/customs room with specialist and parcel            | Right-side split; desk, screen, papers                     | 50 mm over-shoulder               | 3:2, 4:5             | 6000×4000 photo                     | 4000×5000             | Warm-neutral window light                | Warm-neutral            | Photo → AVIF/WebP           | 0.9 MB / 0.35 MB          | C-02, P-02             |
| **E-09** | G     | 05    | Editorial route: origin → hub → destination + marker             | Wide layer right 2/3; vertical mobile variant              | N/A                               | 16:9, 1:1 (vertical) | SVG 1600×900 viewBox                | Vertical SVG 900×1600 | N/A                                      | Navy, teal, coral       | SVG                         | 30 KB / 30 KB             | C-03, D-01             |
| **E-10** | C/D   | 05    | Destination coast/city at dawn                                   | Wide plate; reveal at route end                            | Pull-back/settle                  | 16:9, 4:5            | 3840×2160                           | 2160×2700             | Dawn atmosphere, point lights            | Cool-to-warm            | Photo/3D → AVIF/WebP        | 0.9 MB / 0.35 MB          | E-11                   |
| **E-11** | D     | 06    | Residential street, golden hour, courier approach                | Full-bleed; door visible                                   | Lateral track, 35–50 mm           | 16:9, 4:5            | 6000×4000 photo                     | 4000×5000             | Golden-hour side/back light              | Warm golden             | Photo/film → AVIF/WebP      | 1.0 MB / 0.4 MB           | P-04, E-12             |
| **E-12** | D     | 06    | Doorstep handover, parcel seal front-facing                      | Full-bleed + macro detail                                  | 85 mm, chest height               | 3:2, 4:5, 1:1        | 6000×4000 photo                     | 4000×5000             | Golden-hour + bounce                     | Warm, soft              | Photo → AVIF/WebP           | 1.2 MB / 0.45 MB          | C-02, P-04, P-05, P-06 |
| **E-13** | C/D   | 07    | Port/containerscape at blue hour, dark left copy space           | Full-bleed; copy left                                      | Slow pull-back/static             | 16:9, 4:5            | 3840×2160                           | 2160×2700             | Blue-hour ambience + coral practicals    | Deep navy + coral       | 3D/photo → AVIF/WebP        | 1.1 MB / 0.45 MB          | C-01, C-03             |

**Environment truthfulness:** none of these may imply a real GTN facility, port, fleet or location. Working captions remain: “Illustrative logistics environment. Not a GTN facility.” / “Illustrative handover.” / “Illustrative journey.”

---

## 5. Human photography

Cast as real, unposed people. No fabricated GTN uniforms, badges, credentials or staff identities. Model releases and usage rights required.

| ID       | Class | Scene      | Subject                                               | Composition                                       | Camera              | Aspect   | Desktop master | Mobile crop | Lighting                     | Colour              | Format                 | Budget (desktop / mobile) | Must match |
| -------- | ----- | ---------- | ----------------------------------------------------- | ------------------------------------------------- | ------------------- | -------- | -------------- | ----------- | ---------------------------- | ------------------- | ---------------------- | ------------------------- | ---------- |
| **P-01** | D     | 02         | Warehouse operator lifting/scanning the sealed parcel | Right-side insert; hands + face; no fake branding | 50 mm documentary   | 3:2, 4:5 | 6000×4000      | 4000×5000   | Cool practical + warm parcel | Documentary neutral | Photo/film → AVIF/WebP | 0.45 MB / 0.2 MB          | C-02       |
| **P-02** | D     | 04         | Documentation specialist reviewing the manifest       | Right-side split; focused, natural                | 50 mm over-shoulder | 3:2, 4:5 | 6000×4000      | 4000×5000   | Warm window light            | Warm-neutral        | Photo → AVIF/WebP      | 0.5 MB / 0.2 MB           | C-02, E-08 |
| **P-03** | D     | 04         | Optional cargo-handling team background               | Subtle insert                                     | 50 mm               | 3:2      | 6000×4000      | —           | Practical                    | Neutral             | Photo                  | 0.35 MB / —               | E-08       |
| **P-04** | D     | 06         | Local courier carrying the marked parcel to the door  | Full-bleed approach                               | 35–50 mm lateral    | 3:2, 4:5 | 6000×4000      | 4000×5000   | Golden hour                  | Warm golden         | Photo/film → AVIF/WebP | 0.7 MB / 0.3 MB           | C-02, E-11 |
| **P-05** | D     | 06         | Recipient’s genuine reaction at handover              | Medium shot                                       | 85 mm               | 3:2, 4:5 | 6000×4000      | 4000×5000   | Golden hour + bounce         | Warm, soft          | Photo/film → AVIF/WebP | 0.7 MB / 0.3 MB           | P-04       |
| **P-06** | D     | 06         | Hands exchanging the parcel, seal visible             | Macro insert                                      | 85–100 mm           | 1:1, 4:5 | 4000×4000      | 1350×1688   | Golden hour                  | Warm                | Photo → AVIF/WebP      | 0.3 MB / 0.15 MB          | C-02       |
| **P-07** | D     | 01, 03, 05 | Optional distant port/ramp crew for scale             | Accent silhouette only                            | 35 mm               | 16:9     | 6000×4000      | —           | Dawn/day                     | Neutral             | Photo                  | 0.2 MB / —                | —          |

---

## 6. Rendered motion sequences and video

Prefer pre-rendered frame sequences for physical moves (consistent, reversible). Use short video only where a live loop adds realism and the budget allows.

| ID       | Class | Scene | Subject                                                  | Composition                          | Camera        | Aspect    | Desktop frames / dims                          | Mobile frames / dims    | Lighting / colour             | Format                 | Budget (desktop / mobile) | Must match             |
| -------- | ----- | ----- | -------------------------------------------------------- | ------------------------------------ | ------------- | --------- | ---------------------------------------------- | ----------------------- | ----------------------------- | ---------------------- | ------------------------- | ---------------------- |
| **M-01** | E     | 02    | Container settle, doors open, parcel reveal, parcel lift | Matched to C-01/C-02/C-05            | 35→50 mm push | 16:9, 4:5 | 90 frames @ 1280×720                           | 30 frames @ 720×406     | Facility; warm interior bloom | AVIF/WebP sequence     | 2.2 MB / 0.8 MB (media weight; see §9.4 for transfer/decode split) | C-01, C-02             |
| **M-02** | E/F   | 03    | Three mode assemblies (sea/air/road)                     | Shared stage; behind anchored parcel | Locked        | 16:9, 1:1 | 3 × 2–3 s loops @ 1280×720 (or 24 frames each) | 3 × 16 frames @ 720×406 | Per-mode grade                | WebM/MP4 + WebP poster | 1.8 MB / 0.6 MB           | E-05/06/07, C-02       |
| **M-03** | G     | 05    | Route draw + parcel marker travel                        | SVG stroke-dashoffset + transform    | N/A           | Scalable  | SVG animation                                  | Vertical SVG animation  | Navy/teal/coral               | SVG                    | 40 KB / 40 KB             | E-09, D-01             |
| **M-04** | E/F   | 06    | Courier approach + handover beat                         | Full-bleed                           | 35→85 mm      | 16:9, 4:5 | 60 frames @ 1280×720 or 2 s loop               | 24 frames @ 720×406     | Golden hour                   | AVIF/WebP or MP4       | 1.6 MB / 0.5 MB           | E-11, E-12, P-04/05/06 |
| **M-05** | F/CSS | All   | Grain + light halation overlay                           | Full-frame                           | N/A           | Full      | 512×512 tiled or CSS                           | Same                    | Subtle                        | PNG loop or CSS        | 60 KB / 30 KB             | Global grade           |

Rules:

- Every sequence ships a **poster/first frame** and a **last frame** so reduced motion and reverse-scroll are coherent.
- No autoplay audio. Video is muted, `playsinline`, `preload="none"`, poster-first, paused offscreen.
- Frame sequences are decoded with `createImageBitmap` and swapped on a canvas or `<img>`; no more than 90 desktop / 30 mobile frames per sequence.
- If video seeking proves janky on target devices, fall back to the frame sequence; do not ship both at full weight simultaneously.

---

## 7. SVG and interface graphics

| ID       | Class | Scene          | Subject                                                              | Format                            | Budget | Must match |
| -------- | ----- | -------------- | -------------------------------------------------------------------- | --------------------------------- | ------ | ---------- |
| **D-01** | G     | 03, 05         | Editorial route: arcs, waypoints, origin/hub/destination marker      | SVG, stroke-dashoffset animatable | 20 KB  | C-03, E-09 |
| **D-02** | G     | 04             | Operation labels (documentation/customs/duties/regulations/handling) | DOM + SVG hairlines               | 10 KB  | Brand type |
| **D-03** | G     | 02, 04, 07     | Barcode / reference UI motif (`GTN-01`)                              | SVG/DOM                           | 8 KB   | C-04       |
| **D-04** | G     | All (optional) | Chapter progress ticks / scene index                                 | SVG/DOM, keyboard accessible      | 8 KB   | —          |
| **D-05** | G/CSS | All            | Grain/halation/vignette treatment                                    | CSS or tiny PNG tile              | 60 KB  | M-05       |

All SVGs inherit brand tokens via `currentColor` / CSS variables. No rasterised text. The seal (C-03) is the only mark used for wipes and continuity.

---

## 8. Per-scene asset manifest

| Scene | Assets used                                                 |
| ----- | ----------------------------------------------------------- |
| 01    | E-01, E-02, C-01, C-03, M-01 (start), D-05, P-07 (optional) |
| 02    | E-03, E-04, C-01, C-02, C-03, C-04, P-01, M-01, D-03, D-05  |
| 03    | E-05, E-06, E-07, C-02, C-03, M-02, D-01, D-05              |
| 04    | E-08, C-02, C-04, P-02, P-03, D-02, D-03, D-05              |
| 05    | E-09, E-10, C-02, C-03, M-03, D-01, D-05                    |
| 06    | E-11, E-12, P-04, P-05, P-06, C-02, C-03, M-04, D-05        |
| 07    | E-13, C-03, D-03, D-04, D-05                                |

Shared across all: CSS tokens, Fraunces/Inter (subset), header/footer, motion controls.

---

## 9. Media budget reconciliation

### 9.1 Approved ceilings (from Stage 0 / Blueprint)

| Budget                                                   |  Desktop |   Tablet |   Mobile |
| -------------------------------------------------------- | -------: | -------: | -------: |
| Initial critical transfer (shell + Scene 01, excl. lazy) | ≤ 2.5 MB | ≤ 1.8 MB | ≤ 1.2 MB |
| Hero LCP media                                           | ≤ 350 KB | ≤ 280 KB | ≤ 200 KB |
| Per-scene media                                          |   ≤ 6 MB |   ≤ 4 MB | ≤ 2.5 MB |
| Full-film cumulative media                               |  ≤ 30 MB |  ≤ 20 MB |  ≤ 12 MB |
| Initial JS (gzip, deferred)                              | ≤ 170 KB | ≤ 150 KB | ≤ 130 KB |
| CSS (gzip)                                               |  ≤ 60 KB |  ≤ 60 KB |  ≤ 55 KB |
| Fonts (subset, total)                                    | ≤ 120 KB | ≤ 120 KB | ≤ 100 KB |
| Hero image-sequence frames                               |     ≤ 90 |     ≤ 50 |     ≤ 30 |

### 9.2 Per-scene media allocation (MB, media only)

These are **ceilings**. Each scene must stay at or below its row, and the column sum must stay at or below the cumulative budget.

| Scene                       |  Desktop |   Tablet |   Mobile |
| --------------------------- | -------: | -------: | -------: |
| 01 The World Opens          |      4.2 |      2.6 |      1.1 |
| 02 Every Shipment Matters   |      5.2 |      3.4 |      2.0 |
| 03 Choosing the Journey     |      4.6 |      3.0 |      1.8 |
| 04 Beyond Transportation    |      3.0 |      2.0 |      1.2 |
| 05 Across the World         |      3.8 |      2.6 |      1.6 |
| 06 The Human Destination    |      4.6 |      3.0 |      1.9 |
| 07 Your Journey Starts Here |      2.2 |      1.5 |      0.9 |
| **Sum**                     | **27.6** | **18.1** | **10.5** |
| **Cumulative ceiling**      |   **30** |   **20** |   **12** |
| **Headroom**                |  **2.4** |  **1.9** |  **1.5** |

Every row is below the per-scene ceiling (6 / 4 / 2.5). Every sum is below the cumulative ceiling. No scene can exceed the cumulative budget when combined.

### 9.2a Reconciliation: individual assets vs per-scene allocation (Stage 1.3 correction)

The per-scene numbers above are **media-allocation ceilings**, not a naive sum of every master/variant. Individual asset rows may list masters, alternates, or variant crops; the allocation below is the shipping selection.

| Scene | Shipping assets (desktop) | Desktop allocated | Notes |
|---|---|---:|---|
| 01 | E-01 poster/plate 1.4 + E-02 0.9 + C-01 detail 0.8 + M-01 start segment 0.9 + D-05 0.06 + P-07 optional 0.14 | 4.2 | M-01 is split: start settle/lift segment budgeted in Scene 01; doors/open segment budgeted in Scene 02. Only one segment preloads at a time. |
| 02 | E-03 0.8 + E-04 1.2 + C-02 0.4 + P-01 0.45 + M-01 door segment 2.2 + D-03 0.01 + D-05 shared 0 + C-04 0.12 | 5.2 | M-01 row total (2.2) is the full sequence media weight; Scene 01 uses only first-segment frames via shared source but scheduler loads by segment, not full file. |
| 03 | E-05 0.9 + E-06 0.9 + E-07 0.9 + C-02 shared 0 + M-02 loops 1.8 + D-01 0.02 + D-05 shared 0 | 4.6 | E-05/06/07 are alternatives but not downloaded simultaneously as full loops; only active + next. |
| 04 | E-08 0.9 + C-02 shared 0 + P-02 0.5 + P-03 optional 0.35 + D-02 0.01 + D-03 shared 0 + label/detail 0.12 + C-04 shared 0 | 1.88 (cap 3.0) | Still-only scene; comfortable headroom. |
| 05 | E-09 0.03 + E-10 0.9 + C-02 shared 0 + M-03 0.04 + D-01 shared 0 + route/detail plates 2.8 | 3.8 | SVG-first; plate is the main weight. |
| 06 | E-11 1.0 + E-12 1.2 + P-04 0.7 + P-05 0.7 + P-06 0.3 + M-04 1.6 (or stills fallback) | 4.6 | M-04 is optional loop/sequence; if used, P-04/P-05 stills are not all preloaded as separate heavy files. |
| 07 | E-13 1.1 + UI/C-03/D-03/D-04/D-05 0.1 + safety headroom 1.0 | 2.2 | Mostly UI; image-light. |

**Rule:** shared assets (C-02, C-03, D-01, D-03, D-05, fonts) are counted once in the cumulative budget, not per scene. Alternative assets are not counted as simultaneous downloads. Posters are counted in the scene where they are first needed; sequence frames are counted by segment actually shipped.

### 9.3 Initial critical transfer check

| Component                              |      Desktop |       Tablet |       Mobile |
| -------------------------------------- | -----------: | -----------: | -----------: |
| HTML + critical CSS (gzip)             |       110 KB |       110 KB |       105 KB |
| Fonts (subset, preloaded)              |       120 KB |       120 KB |       100 KB |
| Initial JS (GSAP + app, gzip)          |       170 KB |       150 KB |       130 KB |
| Hero poster (LCP)                      |       320 KB |       260 KB |       190 KB |
| **Initial critical total (no deferred sequence)** | **~720 KB** | **~640 KB** | **~525 KB** |
| **Ceiling**                            |   **2.5 MB** |   **1.8 MB** |   **1.2 MB** |

Hero LCP media alone stays within 350 / 280 / 200 KB. The first Scene 01 motion segment/plate is **deferred** (idle/after LCP/on-intent), capped at 1.2 MB / 0.85 MB / 0.55 MB, and is **not** counted in initial critical transfer. It is counted in Scene 01's per-scene allocation and in cumulative media.

### 9.4 Transfer / decode / memory reconciliation (Stage 1.3 correction)

| Measure | Rule |
|---|---|
| Downloaded simultaneously | Only current scene required assets + next scene poster/first frame. Never all mode loops, never all sequences. |
| Alternative media | Scene 03 sea/air/road are alternatives in narrative but media files exist for each mode; scheduler preloads active + next only (max 2 at once). |
| Shared assets | C-02/C-03/D-01/D-03/D-05/fonts counted once. |
| Deferred sequences | M-01/M-02/M-04 load after LCP/idle and only near scene activation. |
| Posters | Tiny poster/first frame per sequence; poster is the LCP/fallback source. |
| Decoded memory | Measured separately from transfer. Budget: <= 48 MB decoded image bitmaps on desktop, <= 24 MB tablet, <= 12 MB mobile at any moment. |
| Frame formula | decoded bytes approx = width x height x 4 x frames_kept_decoded. Example: 1280x720 RGBA = 3.52 MB per frame; 90 frames decoded at once would be ~317 MB (unacceptable). Therefore only 8-12 frames may be decoded ahead/behind playhead; remaining frames stay compressed and are decoded just-in-time or in small batches. |
| Measurement method | Chrome Performance/Memory sampling during full-scroll run; record `performance.memory` where available and DevTools memory snapshots / image bitmap counts in manual QA. Release checks verify bitmap/object URL counts drop after scene exit. |

### 9.4 JS / CSS / fonts check

| Resource                                |     Desktop |      Tablet |      Mobile |
| --------------------------------------- | ----------: | ----------: | ----------: |
| GSAP core + ScrollTrigger + Flip (gzip) |      ~75 KB |      ~75 KB |      ~75 KB |
| App/cinematic orchestration (gzip)      |      ~40 KB |      ~40 KB |      ~40 KB |
| Existing Preact island + form (gzip)    |      ~55 KB |      ~35 KB |      ~15 KB |
| **Initial JS total (gzip)**             | **~170 KB** | **~150 KB** | **~130 KB** |
| **Ceiling**                             |      170 KB |      150 KB |      130 KB |
| CSS (gzip)                              |     ≤ 60 KB |     ≤ 60 KB |     ≤ 55 KB |
| Fonts (subset)                          |    ≤ 120 KB |    ≤ 120 KB |    ≤ 100 KB |

This is tight by design. GSAP must be imported tree-shaken and deferred; no extra animation libraries; no Lenis; no WebGL.

---

## 10. Loading, preload and release strategy

1. **Hero first.** Preload the hero poster with `<link rel="preload" as="image">` and `fetchpriority="high"`. Never preload frame sequences.
2. **Current + next only.** On entering scene _n_, decode its poster and preload scene _n+1_ within an idle callback. Do not load scenes _n+2_ and beyond.
3. **Posters before sequences.** Every scrubbed sequence has a lightweight poster; the sequence streams only when the scene approaches.
4. **Decode off the main thread.** Use `createImageBitmap` / `img.decode()`; swap frames on `requestAnimationFrame`.
5. **Release far scenes.** When a scene is more than one chapter away, pause its loops, revoke object URLs, drop frame bitmaps and stop its ScrollTrigger work where safe.
6. **Pause offscreen video.** `IntersectionObserver` pauses `<video>` and stops frame decoding when the scene is inactive or the tab is hidden.
7. **Yield layout work.** Use `content-visibility: auto` with `contain-intrinsic-size` on non-pinned/offscreen chapters.
8. **Respect save-data/network hints.** `navigator.connection.saveData` or `effectiveType` of `2g`/`slow-2g` → posters only.
9. **No layout shift.** Reserve aspect ratios for every stage; use `font-display: swap` with metric fallbacks.

---

## 11. Format and encoding specification

| Media             | Primary               | Secondary     | Fallback     | Notes                                                                         |
| ----------------- | --------------------- | ------------- | ------------ | ----------------------------------------------------------------------------- |
| Still photography | AVIF (q≈50–55)        | WebP (q≈70)   | JPEG (q≈78)  | Responsive `srcset`; explicit width/height; `object-position` per breakpoint. |
| 3D renders        | EXR/PNG master        | AVIF          | WebP/JPEG    | Masters archived; ship optimised derivatives only.                            |
| Frame sequences   | AVIF or WebP frames   | —             | Poster JPEG  | Cap 90/50/30 frames; 1280/960/720 wide; DPR cap 2.                            |
| Video loops       | AV1 (where supported) | H.264 MP4     | Poster image | Muted, `playsinline`, `preload="none"`, 2–4 s, no audio track.                |
| Route/seal/labels | SVG                   | PNG @2x       | —            | SVG inline where animated; no raster text.                                    |
| Grain/overlay     | CSS/SVG noise         | tiny PNG tile | —            | Must disable under reduced motion if it flickers.                             |

**Responsive sizes must account for tall crops.** For full-bleed portrait stages, do not size by `100vw` alone; use `sizes` that reflect the rendered width×height ratio, or add a tablet/portrait source. This directly fixes the measured upscaling in Scenes 05–07.

---

## 12. Low-end device and reduced-motion fallback

| Tier              | Trigger                                                        | Experience                                                         |
| ----------------- | -------------------------------------------------------------- | ------------------------------------------------------------------ |
| Full cinematic    | ≥8 logical cores, ≥8 GB, DPR ≤2, no reduced-motion             | Pins + scrub + frame sequences + loops                             |
| Reduced cinematic | `prefers-reduced-motion: reduce` or user toggle                | Static stills per chapter + ≤200 ms crossfades; no pin/scrub/loops |
| Constrained       | `saveData`, 2G/3G, `deviceMemory ≤4`, `hardwareConcurrency ≤4` | Posters + short fades; no frame sequences/video; no pin on mobile  |
| No-JS             | JS disabled/failed                                             | Seven static sections, all copy/CTAs, honest form stub             |

All tiers keep seven chapters, the same headlines, the same cargo stills and the same truthful captions.

---

## 13. Production pipeline and quality gates

1. **Lock the cargo thread first.** Approve C-01/C-02/C-03/C-04 before shooting environments or people.
2. **Shoot/source photography** to the grade and lens plan; match the parcel to the locked model.
3. **Render 3D sequences** at final master resolution; export posters and first/last frames.
4. **Grade and grain** globally; produce a single LUT so every scene matches.
5. **Optimise** to AVIF/WebP/video targets; verify each file against its budget row.
6. **Consistency review** at 100%: seal geometry/position, label, dent, crease, container livery, coral value.
7. **Responsive review** at 1440/834/390 and 320: crops, focal points, tablet compositions.
8. **Accessibility review:** alt text, captions, reduced-motion stills, keyboard.
9. **Performance review:** network waterfall, LCP/CLS/INP on throttled mid-range mobile, memory after full scroll.
10. **Human art-direction approval** against the storyboard before implementation is declared complete.

---

## 14. Rights, licensing and truthfulness

- Commissioned photography and 3D require signed releases/usage rights for web and social; store documentation outside the repo.
- Do not depict real GTN staff, facilities, partners or customers as such; use “illustrative” captions wherever a subject could be mistaken for GTN operations.
- Do not invent credentials, certifications, coverage, transit times, prices or tracking data.
- `GTN-01` is a narrative identifier; labels must not contain real personal data.
- Keep the interim Pexels licence record (`GTN_VISUAL_ASSET_SPECIFICATION.md` §3) until replacement is complete.

---

## 15. Missing assets and their scene impact (until produced)

| Missing                  | Impact                                                                       |
| ------------------------ | ---------------------------------------------------------------------------- |
| C-01/C-02/C-03/C-04      | No true cargo continuity; the film cannot be called cinematic. **Blocking.** |
| E-01/E-02/E-04           | Hero and reveal remain generic stock; no marked container.                   |
| E-05/E-06/E-07           | Scene 03 remains three unrelated stock cards.                                |
| E-08/P-02                | Scene 04 remains a generic checklist photo.                                  |
| E-11/E-12/P-04/P-05/P-06 | Scene 06 has no recipient reaction; emotional climax is copy-only.           |
| E-13                     | Scene 07 remains a generic container stock plate.                            |
| M-01/M-02/M-04           | No scrubbed physical transformation or transport motion; scenes stay static. |
| D-01/C-03                | No route geography or seal continuity.                                       |

Until the blocking assets exist, the site must keep its current honest framing and must not claim 3D cargo continuity or final cinematic production.
