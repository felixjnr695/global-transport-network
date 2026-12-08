# GTN Stage 1.3 — Cargo Continuity Reference

## Purpose
Lock the continuity rules for the cinematic protagonist: one GTN container (C-01) becomes one GTN parcel (C-02), carrying one seal (C-03) and one label system (C-04).

## Continuity states (required)

| State | Scene context | Required visual proof | Source |
|---|---|---|---|
| 1. Container closed | Scene 01 | C-01 front 3/4, doors closed, coral band, GTN-01 stencil, Orbit Seal visible | `previews/cargo/gtn-cargo-continuity-reference-1600.webp` (panel 1) |
| 2. Container doors opening | Scene 02 | Same container, doors open, warm interior bloom, parcel bed visible | panel 2 |
| 3. Parcel revealed inside | Scene 02 | Same container interior, hero parcel with seal/label/dent/crease visible | panel 3 |
| 4. Parcel isolated | Scene 02/03 | C-02 alone, all four signature cues called out | panel 4 |
| 5. Parcel in transit | Scene 03/05 | Same parcel on illustrative route context; single parcel only | panel 5 |
| 6. Parcel at handover | Scene 06 | Same parcel between hands, seal facing camera | panel 6 |

Master board: `src/assets/cargo/gtn-cargo-continuity-reference.svg` (PNG/WebP previews in `previews/cargo/`).

## Container continuity rules (C-01)
- Dimensions: 12.19 × 2.44 × 2.90 m (40ft HC).
- View default: front 3/4 right, eye-level camera.
- Deep Harbour base `#12314A` must remain the dominant body colour.
- Coral band `#E4573D` at ~62% door height, full visible width.
- `GTN-01` stencil on right door, white, stencil breaks retained.
- Orbit Seal: right door primary; secondary side placement allowed only with same geometry.
- Weathering is restrained and fixed: left-lock rust weep, edge wear, small chips near band edge. No random new damage.
- Never mirror the container in ways that break door hardware/stencil logic.

## Parcel continuity rules (C-02)
- Dimensions: 460 × 340 × 260 mm.
- View default: front 3/4 left-front so seal faces camera.
- Kraft board warm tone; no white/cartoon box.
- Coral tape vertical over seam.
- Four signature cues must remain consistent in every render:
  1. Orbit Seal on top face, front-left, straddling tape seam.
  2. White label front face upper-centre with `GTN-01`, barcode, destination block.
  3. Bottom-front-right dent (~12 mm equivalent).
  4. Top-right tape crease.
- Parcel never changes proportions or label layout.
- At handover, the seal faces camera; thumb/hand placement must not cover the seal.

## Seal and label rules
- C-03 geometry is fixed: 512 viewBox, r=192 stroke 56, 28° gap at 2 o’clock.
- C-04 label uses `GTN-01` as narrative reference only. No real tracking numbers, names, addresses, phone numbers, or live route data.
- Barcode is decorative/non-encoding.
- Destination/origin fields remain placeholders until real business data is confirmed.

## Camera / lighting guidance

| Context | Camera | Lens eq. | Lighting |
|---|---|---:|---|
| Container hero | 3/4 right-front, eye level | 32–40mm | Dawn rim + cool ambience; coral band catches key |
| Container open | Same side bias, slight push-in | 35mm | Cool exterior + warm interior bloom |
| Parcel isolated | 3/4 left-front, table/hand height | 50mm | Soft key, controlled shadow, seal readable |
| Transit | Parcel anchored, environment moves | 50mm | Mode-specific environment, matched parcel key |
| Handover | Chest height, close-medium | 85mm | Golden hour, warm bounce, seal front-lit |

## Desktop / tablet / mobile composition guidance
- Desktop: full-bleed cinematic stage; cargo occupies focal third; copy safe zones preserved.
- Tablet: dedicated crop (not desktop squeeze); parcel/seal remains readable at 768–1024 widths.
- Mobile: vertical composition; single cargo anchor; no three-card generic layout for Scene 03.

## Continuity QA checklist
- [ ] Same container livery/stencil/seal placement in all container scenes.
- [ ] Same parcel dent/crease/label/seal in all parcel scenes.
- [ ] No duplicated parcel in transit alternatives.
- [ ] Coral value reads as `#E4573D` consistently (grade may shift surroundings only).
- [ ] GTN-01 appears as narrative reference, never as live tracking claim.
- [ ] No generic box icon substitutes for C-02 in hero moments.
