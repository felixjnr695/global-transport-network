# GTN Stage 1.3 — Cargo Identity Specification

## Status
Planning/identity production stage. **No genuine 3D model was produced in this environment** (Blender/Maya/Cinema4D unavailable). This spec locks the visual identity and provides production-ready 2D master references for external 3D/photoreal execution.

## Environment / tool check (evidence)
- 3D/DCC: `blender` / `blender3d` not installed.
- Image/vector tools found: `sharp` (Node), Playwright available; no ImageMagick, no Inkscape, no ffmpeg.
- Existing repo assets: interim Pexels photos + favicon + generated Astro dist images only; no source 3D models.
- Conclusion: genuine 3D container/parcel models cannot be fabricated here; SVG identity masters + raster previews produced as authoritative 2D references.

## C-01 — GTN Shipping Container (identity master)

| Property | Value |
|---|---|
| Asset ID | C-01 |
| Form | 40 ft high-cube dry shipping container |
| Real dimensions | 12.19 m (L) × 2.44 m (W) × 2.90 m (H) |
| Proportions | 12.19 : 2.44 : 2.90 |
| Base colour | Deep Harbour `#12314A` (body) with darker steel shadows `#091D2E`/`#0D2638` |
| Accent colour | Signal Coral `#E4573D` (identifying band, seal) |
| Stencil | `GTN-01` in white `#E8EEF2`, right door, upper-right area; stencil breaks visible |
| Mark | GTN Orbit Seal (C-03), right door centred below/around band area; also specified for left side repetition in 3D production |
| Material cues | Corrugated Corten steel panels, vertical ribs, door locking bars, corner castings, gasket/frame lines |
| Weathering | Restrained: vertical rust weep below left twist lock, minor edge wear, salt bloom, small chips near coral band/right edge; no heavy damage |
| Primary composition | Front 3/4 view (front doors + right side + top visible), camera ~human eye height, 35mm equivalent |
| Master source | `src/assets/cargo/gtn-container-c01-identity-master.svg` |
| Preview renders | `previews/cargo/gtn-container-c01-identity-master.png` (1600w WebP also) |
| 3D source | **NOT PRODUCED** (external DCC required). Required deliverable: `.blend`/`.glb` + PBR textures + EXR/PNG renders |

## C-02 — GTN Parcel (identity master)

| Property | Value |
|---|---|
| Asset ID | C-02 |
| Form | Rigid corrugated kraft parcel |
| Real dimensions | 460 × 340 × 260 mm |
| Proportions | 4 : 3 : 2.3 (W:H:D visual) |
| Material | Warm kraft cardboard `#B89464` mid, `#D4B88A` top highlight, `#8F6D45` shadow |
| Tape | Signal Coral sealing tape `#E4573D` vertical strip over front/top seam |
| Seal | GTN Orbit Seal on top face, front-left, straddling tape seam (white backing + coral seal) |
| Label | White shipment label (C-04) front face upper-centre: GTN-01, barcode, destination block, handling icons |
| Signature feature 1 | Coral Orbit Seal, consistent position/geometry |
| Signature feature 2 | White label with GTN-01 and barcode |
| Signature feature 3 | Bottom-front-right dent (~12 mm equivalent), visible in close/medium views |
| Signature feature 4 | Top-right tape corner crease/wrinkle |
| Primary composition | Front 3/4 left-front view so seal faces camera; 50mm equivalent, ~1.2m eye height |
| Master source | `src/assets/cargo/gtn-parcel-c02-identity-master.svg` |
| Preview renders | `previews/cargo/gtn-parcel-c02-identity-master.png` / webp |
| 3D source | **NOT PRODUCED** (external DCC required). Required deliverable: `.blend`/`.glb` + PBR textures |

## C-03 — GTN Orbit Seal (master)

| Property | Value |
|---|---|
| Asset ID | C-03 |
| Form | Circular orbit seal with cargo glyph |
| Geometry | 512×512 viewBox; centre (256,256); ring radius 192; stroke 56 |
| Gap | 28° total gap centred at 2 o’clock (angle -30° in SVG coords), gap endpoints at -16° and -44° |
| Colour | Coral `#E4573D` on light/transparent; inverse use allowed for dark UI |
| Glyph | Container/parcel silhouette with horizontal livery band in negative space, single-weight linework |
| Accent | Small orbit dot near gap (`cx=448,cy=162,r=12`) |
| Usage | Container doors/side, parcel seal, label mark, UI accent, transition mask source |
| Master source | `src/assets/cargo/gtn-orbit-seal-master.svg` |
| Preview | `previews/cargo/gtn-orbit-seal-master.png` / webp |
| Production rule | One geometry only. No alternate logos per scene. Physical renders may add emboss/wax texture but must keep ring/gap/glyph proportions. |

## C-04 — GTN Shipment Label (master)

| Property | Value |
|---|---|
| Asset ID | C-04 |
| Size | 120 × 80 mm physical equivalent (master artboard 720×480 px, 3:2) |
| Stock | White `#FBFAF7` with light border `#D7D2C8` |
| Header | Deep Harbour `#0B1B2B` bar with “GLOBAL TRANSPORT NETWORK” |
| Reference | `GTN-01` (narrative reference only; non-live) |
| Barcode | Decorative non-encoding barcode motif + `GTN 01 0000 0000` text; no real tracking data |
| Destination/origin | Placeholder blocks only (`DESTINATION CITY`, `COUNTRY / REGION`, `[TO BE CONFIRMED]`) |
| Handling icons | Handle-with-care, This way up, Keep dry, Checked |
| Accent | Coral strip + small Orbit Seal |
| Master source | `src/assets/cargo/gtn-shipment-label-master.svg` |
| Preview | `previews/cargo/gtn-shipment-label-master.png` / webp |

## Colour / material reference

| Token | Hex | Use |
|---|---:|---|
| Deep Harbour | `#12314A` | Container body base |
| Abyss Shadow | `#091D2E` | Container recess/shadow |
| Signal Coral | `#E4573D` | Band, seal, tape, accents |
| Stencil White | `#E8EEF2` | Container stencil |
| Kraft Mid | `#B89464` | Parcel face |
| Kraft Light | `#D4B88A` | Parcel top highlight |
| Kraft Shadow | `#8F6D45` | Parcel side/shadow |
| Label Stock | `#FBFAF7` | Label/parchment |
| Ink | `#0B1B2B` | Typography/barcode |

## Approval notes
- These masters define identity, proportions, placement and continuity cues.
- They are **not** photoreal 3D renders and must not be described as such.
- Before full cinematic implementation, C-01/C-02 should be commissioned as real 3D assets using these masters as the visual contract.
