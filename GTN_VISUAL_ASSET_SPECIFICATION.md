# GTN Visual Asset Specification

**Stage:** 1.1 — Visual Recovery & Creative Direction Restoration  
**Status:** Interim photography implemented; original cinematic asset production still required  
**Last updated:** 7 December 2026

## 1. Purpose

This document specifies the visual assets the approved GTN homepage direction requires, records what was actually found in the repository, and distinguishes clearly between:

1. **Original reference assets** supplied for the project.
2. **Interim licensed photography** used in Stage 1.1 so the homepage could be visually recovered.
3. **Production assets** that still need to be created or supplied before the full cinematic experience is complete.

It exists because the original GTN visual references and production assets could not be located in the repository or its Git history.

## 2. Asset audit result

The repository contained no original GTN photography, 3D cargo renders, video plates, animation frames or reference illustrations.

Evidence from the audit:

- Tracked visual files before Stage 1.1: `public/favicon.svg` only.
- Deleted visual files in Git history: none.
- No `.glb`, `.gltf`, `.blend`, `.obj`, `.fbx`, `.mp4`, `.webm` or `.mov` assets existed.
- Stage 1 explicitly recorded that “no real photography, 3D assets or cinematic media were generated.”
- The discovery, blueprint and roadmap documents describe the intended assets but do not contain the image files themselves.

The previous homepage therefore used CSS gradients, CSS orbit graphics and text cards. Per the Stage 1.1 brief, those were not treated as substitutes for the missing cinematic assets.

## 3. Current interim photography

These Pexels images are used as **interim, licensed art direction references** only. They are not original GTN assets and do not depict real GTN staff, facilities, vehicles, customers or operations. Every scene that uses them is labelled as illustrative where the subject could be mistaken for GTN operations.

License: [Pexels License](https://www.pexels.com/license/) — free to use, attribution not required. Attribution is recorded here as good practice.

| Local file                 | Scene / use                           | Pexels title                                     | Photographer              | Source                                                                                  |
| -------------------------- | ------------------------------------- | ------------------------------------------------ | ------------------------- | --------------------------------------------------------------------------------------- |
| `hero-ship.jpg`            | Scene 01 hero, desktop                | An Aerial Shot of a Cargo Ship                   | Robert So                 | https://www.pexels.com/photo/an-aerial-shot-of-a-cargo-ship-11820859/                   |
| `hero-ship-mobile.jpg`     | Scene 01 hero, mobile crop            | Scenic View of Cargo Ship at Sunrise on the Sea  | Emre Ayata                | https://www.pexels.com/photo/scenic-view-of-cargo-ship-at-sunrise-on-the-sea-31093842/  |
| `warehouse-inspect.jpg`    | Scene 02 warehouse operator           | A Man Inspecting Parcels on a Shelves            | Tima Miroshnichenko       | https://www.pexels.com/photo/a-man-inspecting-parcels-on-a-shelves-6170405/             |
| `parcel-documentation.jpg` | Scenes 02 and 04 documentation detail | Close-up Photo of Documents on a Clipboard       | Tima Miroshnichenko       | https://www.pexels.com/photo/close-up-photo-of-documents-on-a-clipboard-6169133/        |
| `sea-freight.jpg`          | Scene 03 sea alternative              | Aerial View of Cargo Ship with Containers at Sea | Norbert Jakab             | https://www.pexels.com/photo/aerial-view-of-cargo-ship-with-containers-at-sea-40027582/ |
| `air-freight.jpg`          | Scene 03 air alternative              | Airplane Cargo Loading at Airport Terminal       | Anderson Wei              | https://www.pexels.com/photo/airplane-cargo-loading-at-airport-terminal-32642359/       |
| `road-freight.jpg`         | Scene 03 road alternative             | Freight Trucks Traveling on a Scenic Highway     | R9 Media Photo Collective | https://www.pexels.com/photo/freight-trucks-traveling-on-a-scenic-highway-40226285/     |
| `customs-coordination.jpg` | Scene 04 customs specialist           | Close-Up Shot of a Person Doing a Checklist      | Daniel Andraski           | https://www.pexels.com/photo/close-up-shot-of-a-person-doing-a-checklist-12234106/      |
| `journey-sea.jpg`          | Scene 05 continuous journey           | Aerial View of Cargo Ship on Open Sea            | Aleksandr Sochnev         | https://www.pexels.com/photo/aerial-view-of-cargo-ship-on-open-sea-30463262/            |
| `delivery-handover.jpg`    | Scene 06 human destination            | A Man Delivering a Package                       | ROMAN ODINTSOV            | https://www.pexels.com/photo/a-man-delivering-a-package-12725400/                       |
| `delivery-detail.jpg`      | Scene 06 handover detail              | Man Delivering Packages To A Person              | Khwanchai Phanthong       | https://www.pexels.com/photo/man-delivering-packages-to-a-person-4175032/               |
| `final-containers.jpg`     | Scene 07 tracking transition          | Cargo Containers in a Ship                       | Pankaj Mishra             | https://www.pexels.com/photo/cargo-containers-in-a-ship-11825325/                       |

All files were downloaded from the Pexels CDN and stored locally under `src/assets/images/` so Astro can generate responsive AVIF, WebP and JPEG derivatives at build time.

## 4. Production asset specification

The following specification is derived from the approved cinematic homepage blueprint. It defines the assets required to replace the interim photography and to create the continuous cargo thread properly.

### 4.1 Cargo thread — protagonist assets

| ID   | Asset                   | Required subject                                                                            | Composition / crop                                                                    | Aspect ratio | Visual treatment                                                                  | Intended scenes |
| ---- | ----------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------ | --------------------------------------------------------------------------------- | --------------- |
| C-01 | GTN 40 ft container     | One identifiable container with a coral livery stripe and GTN cargo seal                    | Three-quarter view; large right-of-centre on desktop; centred portrait crop on mobile | 16:9 and 4:5 | Photoreal PBR render, consistent corrugation, weathering and coral mark           | 01, 02          |
| C-02 | Sealed parcel           | One parcel carrying the same coral seal and reference label                                 | Three-quarter and front views; isolated cutout plus composited versions               | 1:1 and 4:5  | Photoreal, consistent kraft texture, coral wax-seal mark, readable handling label | 02–07           |
| C-03 | Cargo seal / mark       | The same coral identification mark                                                          | Scalable vector plus rendered physical seal                                           | Scalable     | Crisp vector at small sizes; embossed/wax treatment when rendered in 3D           | 01–07           |
| C-04 | Parcel label            | Barcode, destination block and shipment reference                                           | Macro detail insert                                                                   | 3:2 and 1:1  | Realistic print texture, no fabricated live tracking data                         | 02, 04, 07      |
| C-05 | Cargo continuity states | Container closed, container opening, parcel revealed, parcel in transit, parcel handed over | Matched camera language across states                                                 | 16:9 and 4:5 | Same lighting, colour and object identity across every state                      | 01–06           |

### 4.2 Environments and transport

| ID   | Asset                                 | Required subject                                                   | Composition / crop                                       | Aspect ratio      | Treatment                                                  | Scene |
| ---- | ------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------- | ----------------- | ---------------------------------------------------------- | ----- |
| E-01 | Ocean and ship at dawn                | Cargo vessel carrying the GTN container; atmospheric ocean         | Full-bleed cinematic wide; distinct portrait mobile crop | 21:9 / 16:9 / 4:5 | Realistic dawn light, sea haze, restrained warm highlights | 01    |
| E-02 | Ship deck and containers              | Scale and context around the GTN container                         | High-angle deck composition                              | 16:9              | Photographic realism, coral mark visible                   | 01    |
| E-03 | Logistics facility interior           | Realistic handling environment, not a branded GTN facility         | Wide facility stage and portrait operator crop           | 16:9 / 4:5        | Documentary lighting, practical depth of field             | 02    |
| E-04 | Container interior reveal             | Container doors opening to reveal the parcel                       | Centred reveal; layered interior                         | 16:9              | 3D extension matching C-01 and C-02                        | 02    |
| E-05 | Sea freight environment               | Cargo ship and containers associated with the parcel               | Card crop                                                | 1:1 / 4:5         | Distinct cool blue maritime grade                          | 03    |
| E-06 | Air freight environment               | Freighter aircraft and airport freight operations                  | Card crop                                                | 1:1 / 4:5         | Distinct cool-neutral aviation grade                       | 03    |
| E-07 | Road freight environment              | Freight truck and highway operations                               | Card crop                                                | 1:1 / 4:5         | Distinct warmer overland grade                             | 03    |
| E-08 | Documentation and customs environment | Specialist reviewing documents beside the parcel                   | Right-side split composition                             | 3:2 / 4:5         | Authentic human detail, no official credentials invented   | 04    |
| E-09 | Route visualisation                   | Route from departure through hub to destination                    | Wide route layer and vertical mobile variant             | 16:9 / 1:1        | SVG route with coral destination marker                    | 05    |
| E-10 | Destination environment               | Coast, city or port reveal at the route end                        | Wide environment plate                                   | 16:9              | Atmospheric, continuous with the parcel journey            | 05    |
| E-11 | Delivery street                       | Courier approaching a real-looking doorstep in golden light        | Full-bleed cinematic image                               | 16:9 / 4:5        | Warm, quiet, human-centred grade                           | 06    |
| E-12 | Doorstep handover                     | Courier and recipient exchanging the parcel                        | Medium and close compositions                            | 3:2 / 4:5         | Trust, anticipation and human connection; no crowded UI    | 06    |
| E-13 | Tracking transition environment       | Containers or freight environment connecting the story to tracking | Full-bleed with dark left-side copy space                | 16:9 / 4:5        | Deep navy grade with coral accent                          | 07    |

### 4.3 People

| ID   | Asset                    | Required subject                               | Composition / crop                        | Aspect ratio | Treatment                                                 | Scene |
| ---- | ------------------------ | ---------------------------------------------- | ----------------------------------------- | ------------ | --------------------------------------------------------- | ----- |
| P-01 | Warehouse operator       | Operator scanning or inspecting the GTN parcel | Right-side insert; full-width mobile crop | 3:2 / 4:5    | Documentary, natural expression, no fake uniform branding | 02    |
| P-02 | Documentation specialist | Specialist checking shipment paperwork         | Right-side split                          | 3:2 / 4:5    | Authentic, focused, non-posed                             | 04    |
| P-03 | Cargo handling team      | Optional operational background                | Subtle insert                             | 3:2          | Quiet support, not a hero claim                           | 04    |
| P-04 | Local courier            | Courier carrying the parcel to the door        | Full-bleed approach                       | 3:2 / 4:5    | Warm golden-hour grade                                    | 06    |
| P-05 | Recipient                | Genuine reaction at handover                   | Medium shot                               | 3:2 / 4:5    | Emotional restraint, real connection                      | 06    |
| P-06 | Handover detail          | Hands exchanging the parcel                    | Macro insert                              | 1:1 / 4:5    | Shallow depth of field, coral seal visible                | 06    |

### 4.4 Motion deliverables (deferred to Stage 2)

Do not add these in Stage 1.1. They are specified so production can be planned.

| ID   | Asset                                  | Purpose                  | Format guidance                                                               |
| ---- | -------------------------------------- | ------------------------ | ----------------------------------------------------------------------------- |
| M-01 | Container settle / doors-open sequence | Scene 01–02 cargo thread | Short muted loop or frame sequence; AVIF/WebP first frame; H.264/AV1 fallback |
| M-02 | Three transport-mode assemblies        | Scene 03 alternatives    | 2–3 second loops per mode; lazy-loaded                                        |
| M-03 | Route draw and marker travel           | Scene 05                 | SVG stroke animation; no WebGL required                                       |
| M-04 | Courier approach and handover beat     | Scene 06                 | Short loop or crossfade beats; poster-first                                   |
| M-05 | Subtle grain / light overlays          | Global cinematic texture | CSS or lightweight video; must respect reduced motion                         |

## 5. Responsive delivery requirements

Every production asset should be delivered with:

- AVIF primary, WebP secondary, JPEG fallback.
- Desktop and mobile crops with explicit focal points, not a single centre crop.
- Responsive `srcset` widths capped to actual display needs.
- Lazy loading for below-the-fold media; only the hero may be eager/high priority.
- Poster images for any video or animation sequence.
- No autoplay audio.
- Reduced-motion alternatives: static poster or first frame.
- Descriptive alt text for meaningful images; empty alt text for purely decorative imagery.

Current implementation widths:

| Use                                       | Desktop widths             | Mobile widths      |
| ----------------------------------------- | -------------------------- | ------------------ |
| Full-bleed hero / journey / human / start | 640, 960, 1280, 1600, 1920 | 390, 540, 720, 960 |
| Editorial portrait                        | 480, 800, 1200, 1600       | inherits           |
| Transport cards                           | 420, 640, 900, 1200        | inherits           |
| Detail inserts                            | 240–720 depending on slot  | inherits           |

## 6. Media budget guardrails

From the Stage 0 foundation document (provisional until validated on real devices):

| Budget                     | Desktop  | Tablet   | Mobile   |
| -------------------------- | -------- | -------- | -------- |
| Initial critical transfer  | ≤ 2.5 MB | ≤ 1.8 MB | ≤ 1.2 MB |
| Hero LCP media             | ≤ 350 KB | ≤ 280 KB | ≤ 200 KB |
| Per-scene media            | ≤ 6 MB   | ≤ 4 MB   | ≤ 2.5 MB |
| Full-film cumulative media | ≤ 30 MB  | ≤ 20 MB  | ≤ 12 MB  |
| Initial JS gzip            | ≤ 170 KB | ≤ 150 KB | ≤ 130 KB |
| CSS gzip                   | ≤ 60 KB  | ≤ 60 KB  | ≤ 55 KB  |
| Fonts total                | ≤ 120 KB | ≤ 120 KB | ≤ 100 KB |

Stage 1.1 measured local initial transfer well below these ceilings. Production video and 3D sequences must be validated again before Stage 2.

## 7. What remains unavailable

The following are still missing and must be supplied or produced:

1. Original GTN reference images from the creative discovery.
2. The GTN 40 ft container 3D model or renders.
3. The GTN parcel 3D model, seal and label artwork.
4. Container-opening and transport-mode animation plates.
5. Real GTN facility, staff, partner, fleet or customer photography.
6. Verified delivery, handover and destination footage.
7. A production-approved photographic grade and grain treatment.
8. Confirmed rights documentation for any commissioned photography or 3D work.

Until these exist, the homepage must not be described as having the final cinematic cargo thread. It currently uses interim photography plus a consistent coral seal and shipment tag to suggest continuity.
