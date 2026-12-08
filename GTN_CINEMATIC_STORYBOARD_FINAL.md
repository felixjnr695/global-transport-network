# GTN — Cinematic Storyboard (Final)

**Stage:** 1.2 — Cinematic Creative Audit, Storyboard & Asset Production Plan  
**Status:** Planning only. Not implemented. Awaiting approval.  
**Concept:** **ONE SHIPMENT. ONE JOURNEY. ONE COMPANY TAKING CARE OF EVERYTHING.**  
**Protagonist:** one marked 40 ft container that becomes one marked parcel, reference **GTN-01**.  
**Format:** seven scroll-linked chapters on one homepage; native scroll; GSAP + ScrollTrigger; no WebGL at launch.

This storyboard describes **what the visitor actually sees**, beat by beat. It keeps the approved headlines and scene order. It assumes the current interim photography will be replaced by the production assets defined in `GTN_CINEMATIC_ASSET_PRODUCTION_PLAN.md`.

---

## 0. Film specification

### 0.1 Global look

| Property        | Decision                                                                                                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Visual language | Cinematic realism: photographed environments, photoreal pre-rendered 3D for the cargo thread, documentary human moments.                                                                                                                         |
| Grade           | Filmic highlight roll-off; cool navy shadows (`#0B1B2B`), sand highlights (`#F3EEE4`), horizon teal (`#2E7C8C`); Signal Coral (`#E4573D`) is the only saturated accent and is reserved for the cargo mark, route destination and primary action. |
| Grain / texture | Subtle 35 mm grain (3–5%), fine halation on practical lights; no teal-and-orange skin grade.                                                                                                                                                     |
| Aspect / stage  | Full-viewport stages, never letterboxed. Safe text zones rather than fixed 21:9 bars.                                                                                                                                                            |
| Camera          | Motivated only: crane-down establishes scale, dolly-in builds intimacy, lateral track shows progress, pull-back reveals context.                                                                                                                 |
| Sound           | None. The film is silent; no audio autoplay.                                                                                                                                                                                                     |
| Scroll          | Native vertical scroll. Each chapter is a scrubbed timeline with its own pin budget. Reversible at all times.                                                                                                                                    |
| Motion control  | Honors OS reduced motion, the existing motion toggle and the pause/resume control. Pausing freezes the film without moving the page.                                                                                                             |

### 0.2 The seven chapters

| #   | Chapter                  | Approved headline                                                       | Emotional target       | Primary cargo state                |
| --- | ------------------------ | ----------------------------------------------------------------------- | ---------------------- | ---------------------------------- |
| 01  | The World Opens          | “Your World. Connected.”                                                | Awe, calm              | Container closed, at sea           |
| 02  | Every Shipment Matters   | “Every shipment has a destination. Every detail matters.”               | Care, precision        | Container opens → parcel revealed  |
| 03  | Choosing the Journey     | “Three ways forward. One shipment.”                                     | Capability, choice     | One parcel vs three _alternatives_ |
| 04  | Beyond Transportation    | “There is more to a shipment than transportation.”                      | Relief, trust          | Parcel among documents             |
| 05  | Across the World         | “From departure to destination, we keep things moving.”                 | Momentum, anticipation | Parcel in transit along the route  |
| 06  | The Human Destination    | “The destination was never just a place. It was someone’s expectation.” | Warmth, resolution     | Parcel handed over                 |
| 07  | Your Journey Starts Here | “Where is your shipment?”                                               | Empowerment, clarity   | Mark becomes a UI motif            |

### 0.3 Chapter timing (desktop reference)

| Chapter | Pin distance | Narrative share | Notes                                                             |
| ------- | -----------: | --------------: | ----------------------------------------------------------------- |
| 01      |      ~140 vh |             15% | Hero LCP; do not delay interaction.                               |
| 02      |      ~130 vh |             17% | The container→parcel reveal is the craft centrepiece.             |
| 03      |      ~180 vh |             16% | Three alternatives on one shared stage; longest pin.              |
| 04      |      ~140 vh |             14% | Operational, human; calmer motion.                                |
| 05      |      ~160 vh |             15% | Route draw; no heavy globe.                                       |
| 06      |      ~150 vh |             15% | Emotional climax; motion decelerates.                             |
| 07      |      0–60 vh |              8% | Not pinned (or lightly); form is real DOM and immediately usable. |

Total pinned scroll ≈ 900 vh desktop. Mobile budgets are shortened in §4.

---

## 1. The Cargo Continuity System

Continuity is a system, not a mood. The audience must believe it is the same shipment from ocean to doorstep. Every rule below is binding across all scenes, stills and reduced-motion frames.

### 1.1 Protagonist identity

| Form                      | ID   | Dimensions (approx.)                                  | Proportions         | Material / surface                                                                                                                                                       |
| ------------------------- | ---- | ----------------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 40 ft high-cube container | C-01 | 12.19 m L × 2.44 m W × 2.90 m H                       | 12.19 : 2.44 : 2.90 | Corrugated Corten steel, deep teal-navy base `#12314A`, matte, salt bloom, restrained rust at seams, dark gaskets, galvanised locking bars.                              |
| Sealed parcel             | C-02 | 460 × 340 × 260 mm                                    | 4 : 3 : 2.3         | Rigid corrugated kraft board, warm mid-brown, matte; single coral tape strip; coral seal; white handling label.                                                          |
| Seal / mark               | C-03 | 640 mm on container; 85 mm on parcel; scalable vector | Circular            | Coral ring with a 28° gap at 2 o’clock; inside, a single-line container/parcel glyph with a horizontal band; embossed wax treatment when physical, crisp vector when UI. |
| Label                     | C-04 | 120 × 80 mm (parcel)                                  | 3 : 2               | White uncoated stock, black thermo print, barcode, handling icons, reference `GTN-01`; never fabricated live-tracking data.                                              |

### 1.2 The GTN mark (must replace the current icon)

Current `CargoMark` is a 64×64 wireframe box with a coral circle-plus. It is a generic container glyph, not the approved orbit seal. Production replaces it with:

- A **coral ring with a deliberate gap** — the “orbit”. The gap is always at 2 o’clock.
- Inside the ring, a **single-weight glyph of the cargo** (container silhouette with one horizontal livery band; the same silhouette reduced to a parcel on the parcel/UI version).
- The ring reads as a **seal**: slightly irregular edge on physical renders, perfectly crisp in SVG/UI.
- On the container it wraps the corner casting area; on the parcel it straddles the tape seam; in the UI it becomes the tracking accent.

One geometry, one colour, three embodiments. No alternate logos per scene.

### 1.3 Container livery

- Coral **livery band** 180 mm high, full container length, at ~62% of door height.
- `GTN-01` stencil in white near the right door edge and on the seaward corner panel.
- Orbit seal centred on both doors, 640 mm, and repeated smaller on the left panel.
- One vertical rust weep below the left twist lock; coral paint chipped only on the leading door edge; consistent corrosion map across every render.

### 1.4 Parcel continuity cues

These four cues must be visible or inferable in every parcel shot:

1. **Coral seal** stamped over the tape on the top face, offset to the front-left corner.
2. **White label** on the front face, upper-centre, reference `GTN-01`, same barcode.
3. **Bottom-front-right 12 mm dent** — the signature “this box” detail.
4. **Creased top-right tape corner** — the second signature detail.

The parcel never changes size or ratio. A hand always holds it with the thumb on the seal side so the mark faces camera at handover.

### 1.5 Lighting continuity

| Environment     | Key                                             | Fill                           | Accent                       | Contrast          |
| --------------- | ----------------------------------------------- | ------------------------------ | ---------------------------- | ----------------- |
| Ocean dawn (01) | Low warm sun, camera-left                       | Cool sky bounce                | Coral band catches rim light | High, atmospheric |
| Facility (02)   | Cool overhead practicals                        | Warm bloom from open container | Coral seal lit               | Medium            |
| Modes (03)      | Per-mode key (sea cool, air neutral, road warm) | Consistent soft fill on parcel | Coral seal constant          | Medium, matched   |
| Office (04)     | Warm-neutral window light                       | Bounce from desk               | Coral seal                   | Soft              |
| Route (05)      | Deep navy ambience                              | Point lights on route          | Coral destination            | Low, graphic      |
| Street (06)     | Golden-hour back/side light                     | Warm bounce                    | Coral seal front-lit         | Soft, warm        |
| Port dusk (07)  | Blue-hour ambient                               | Coral practicals               | Seal as UI accent            | Low               |

The parcel’s **seal retains the same coral value** in every scene; only the surrounding grade changes.

### 1.6 Camera continuity

- **Container:** 3/4 right-front; camera at human eye height; 32–40 mm; never mirrored between scenes.
- **Parcel:** 3/4 left-front so the seal is visible; 50 mm, ~1.2 m height; shallow depth of field.
- **Handover:** 85 mm at chest height; hands and seal remain the visual anchor.
- **Motion direction:** the parcel always travels **left → right** or **toward camera**, never reversing screen direction without a motivated cut.
- **Grade match:** every cut matches the parcel’s local light direction; the coral seal is the constant reference chip.

### 1.7 Transformation: container → parcel

This is the only literal transformation and it must be earned, not implied:

1. Scene 01 ends with the marked container isolated against a darkening frame, coral band and seal glowing.
2. Scene 02 opens on the **same container** at a facility bay, 3/4 right-front.
3. The doors **open** (pre-rendered frame sequence M-01): interior bloom spills out; inside, a bed of brown cartons.
4. Camera **pushes in**; one carton carries the coral seal on its top face — the same ring geometry as the container.
5. A warehouse operator lifts that parcel; the seal stays camera-facing.
6. The container is now the shell; the parcel is the protagonist for the rest of the film.

The audience must see the coral seal **inside** the container before isolation, so the identity transfer is pre-registered.

### 1.8 Which transitions need real 3D vs cuts/compositing

| Moment                                  | Technique                                                     | Why                                                     |
| --------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------- |
| 01 ship approach, containers settle     | Pre-rendered 3D frame sequence (or filmed plate + match-move) | Genuine scale and parallax; consistent cargo.           |
| 01 chosen container lift/isolate        | 3D pre-render + compositing                                   | Requires physical object motion and lighting change.    |
| 02 container doors open + parcel reveal | **3D pre-render frame sequence** (M-01)                       | Physical transformation; reversible scrub.              |
| 02 operator scan                        | Real photography, graded to plate                             | Human hand interaction is more convincing photographed. |
| 02→03 parcel exit                       | Match cut / compositing + SVG seal mask                       | No physical 3D needed; screen-direction match.          |
| 03 mode swaps                           | Pre-rendered loops or match cuts behind a fixed parcel        | The parcel stays anchored; environments swap.           |
| 04 parcel among documents               | Photography + composited parcel cutout                        | Macro realism; no full 3D scene needed.                 |
| 04→05 stamp → route draw                | SVG + compositing                                             | Graphic transition, not physical.                       |
| 05 route/marker                         | SVG stroke/marker animation                                   | Cheap, crisp, reversible.                               |
| 05→06 route funnels to street           | Match cut geometry + warm dissolve                            | Emotional register change.                              |
| 06 handover/reaction                    | Real photography/film                                         | Human truth cannot be faked by 3D at this budget.       |
| 06→07 warm dissolve                     | Cross-dissolve + seal re-emergence                            | Tender handoff.                                         |

**GSAP Flip is not a 3D engine.** Flip can animate the coral seal or reference tag between two **DOM/SVG positions** (for example, the seal travelling from a scene overlay into the tracking card). It cannot perform the container→parcel transformation, door opening, camera moves or lighting changes. Those require pre-rendered 3D frames or photographed plates plus compositing. The architecture document states this explicitly.

### 1.9 Entrance and exit of the cargo per scene

| Scene | Cargo enters as                       | Cargo exits as                    | Transition out                    |
| ----- | ------------------------------------- | --------------------------------- | --------------------------------- |
| 01    | Distant container on approaching ship | Isolated, lit container           | Seal match wipe                   |
| 02    | Container set down at bay             | Parcel lifted and scanned         | Parcel slides out; seal wipe      |
| 03    | Parcel resting centre stage           | Parcel on the chosen sea route    | Coral seal stamp wipe             |
| 04    | Parcel placed among documents         | Parcel stamped/checked            | Coral ring stamp wipe             |
| 05    | Parcel boards the chosen vessel       | Parcel marker reaches destination | Route funnels to street; warm cut |
| 06    | Parcel carried to the door            | Parcel handed to recipient        | Warm dissolve                     |
| 07    | Mark becomes the tracking motif       | —                                 | Page resolves to footer           |

---

## 2. Scene storyboards

Each scene specifies the twenty required storyboard fields. “Assets” references the production plan IDs.

---

### Scene 01 — The World Opens

1. **Scene purpose.** Establish scale, premium craft and the protagonist container; orient the visitor and expose the primary actions.
2. **Narrative and emotional objective.** Awe and calm: “this is a serious, beautiful operation, and one shipment matters.” The ship is context; the marked container is the subject.
3. **Environment.** Open ocean at dawn. Low sun camera-left; drifting sea mist; a distant coastline or port silhouette on the horizon; deep water with fine chop, not storm.
4. **Main visual subject.** A 40 ft GTN container riding high on a container ship, isolated by rim light and the coral band. The ship fills the right two-thirds; the container sits right-of-centre.
5. **Cargo appearance and physical state.** Container closed, intact, salt-sheened, coral livery band and orbit seal visible. It is one of a stack but the only one carrying coral.
6. **Human subjects and role.** None in the hero frame. Optional distant crew silhouette on the bridge for scale only, never identifiable.
7. **Camera angle and movement.** Aerial 3/4 from high right, 32–35 mm. Slow dolly-in and crane-down toward the deck, settling at human eye height alongside the container. Motivated reveal of scale.
8. **Lighting and atmosphere.** Cool blue dawn ambience, warm low sun rim on container edges, volumetric haze, gentle lens halation. Coral band catches the key light.
9. **Composition and spatial arrangement.** 12-column editorial grid. Ship and container right 7 columns; headline zone lower-left 5 columns; CTA row beneath; scroll cue bottom-centre/right rail. Protect text from the coral band.
10. **Typography placement and timing.** Kicker top-left. H1 lower-left, masked line-rise at progress ~0.40–0.60; lead and CTAs stagger up ~0.55–0.75. Type never crosses the container’s seal.
11. **Scroll interaction.** Pinned ~140 vh. Scrub: ship approach 0–0.25; container settle 0.15–0.45; camera crane 0.35–0.60; highlight 0.45–0.70; type 0.55–0.75; isolate 0.75–1.0.
12. **Entry transition.** From the page’s abyss background, the hero poster resolves into the first frame with a 400 ms luminance lift. No hard white flash.
13. **Exit transition.** The chosen container lifts from the stack and isolates against a darkening frame; the coral seal grows from the container to a full-viewport circular mask that wipes into Scene 02.
14. **Relationship to next scene.** The isolated container is the exact object that is set down in Scene 02; the coral seal carries the eye across the cut.
15. **Desktop composition.** Full-viewport stage, ship right, copy lower-left, container right-of-centre, scroll rail far right, header floating above.
16. **Tablet composition.** Portrait: headline moves above the stage; container centre-right; ship cropped tighter; CTA full-width; pin shortened ~20%. Use a dedicated 4:5 crop of the ship and container.
17. **Mobile composition.** Vertical film strip. Ship enters from bottom-right; container centred; headline above; CTAs full-width below. Single gentle scale, no crane-down. Dedicated portrait hero crop.
18. **Required visual assets.** E-01 ocean/ship plate, E-02 deck/containers, C-01 container, C-03 seal, D-05 grain, P-07 optional crew silhouette, M-01 (first half: settle/lift).
19. **Accessibility fallback.** Static poster of the container at dawn; full copy and CTAs remain; no pin; gentle opacity/scale ≤200 ms; alt text “A marked GTN container on a cargo ship at dawn.”
20. **Performance considerations.** Hero is the LCP element: poster ≤350 KB desktop / 200 KB mobile, eager + `fetchpriority="high"`. Ship sequence loads after LCP; cap frames at 90 desktop / 30 mobile; pause offscreen.

---

### Scene 02 — Every Shipment Matters

1. **Scene purpose.** Reveal that behind the container is a specific shipment, handled by specific people; execute the container→parcel transformation.
2. **Narrative and emotional objective.** Care and precision: “my item is in good hands.” This is the craft centrepiece and must feel physical, not magical.
3. **Environment.** Modern, neutral logistics facility. Concrete floor, high bays, practical overhead lighting, one open dock bay with cool daylight. Not branded as a real GTN facility.
4. **Main visual subject.** The GTN container at the bay, doors opening to reveal cartons; the single coral-sealed parcel is the focus once revealed.
5. **Cargo appearance and physical state.** Container closed → doors open → interior bloom → parcel lifted. The parcel is sealed, unscuffed beyond its signature dent, coral seal camera-facing.
6. **Human subjects and role.** A warehouse operator, documentary style, natural posture, no fake GTN uniform; lifts and scans the parcel. Hands and attention on the cargo.
7. **Camera angle and movement.** Wide establishing 35 mm → slow push-in to the opening doors → 50 mm on the parcel → lateral track as the operator scans. At human eye/table height.
8. **Lighting and atmosphere.** Neutral-cool fluorescent environment with warm interior bloom from the container. Practical depth of field; subtle floor reflections; light dust in the beam.
9. **Composition and spatial arrangement.** Container centre/right; operator enters from right; copy lower-left on desktop. Offset documentation inset near the media. Keep the parcel seal on a clear third.
10. **Typography placement and timing.** Eyebrow then H2 masked line-rise at ~0.55–0.8; lead settles; the micro-list (Inspected · Scanned · Labelled · Documented) reveals one item per beat.
11. **Scroll interaction.** Pinned ~130 vh. Scrub: set-down 0–0.2; doors open 0.2–0.45; interior reveal/push 0.2–0.45; parcel singled out 0.4–0.6; scan/label 0.5–0.8; headline 0.6–0.85; parcel exit 0.85–1.0.
12. **Entry transition.** Coral seal wipe from Scene 01 lands on the container’s door seal, which becomes the physical seal as the doors open.
13. **Exit transition.** The parcel slides along a handling rail out of frame; the coral seal expands into the mask that opens Scene 03.
14. **Relationship to next scene.** The parcel that exits is the single object shown against each transport alternative; its seal anchors Scene 03.
15. **Desktop composition.** Two-column editorial: media left (offset inset bottom-right), copy right. Container larger than human; operator secondary.
16. **Tablet composition.** Media above, copy below; container in 4:5 crop; operator full-width still between beats; inset becomes a normal block, not overlapping.
17. **Mobile composition.** Container centred; short door-open loop; operator as a full-width still; copy bookends above/below. No lateral tracking.
18. **Required visual assets.** E-03 facility, E-04 container interior, C-01, C-02, C-03, C-04, P-01 operator, M-01 doors-open sequence, D-03 label motif, D-05 grain.
19. **Accessibility fallback.** Three stills: (a) closed marked container, (b) open container with parcels, (c) operator holding the sealed parcel. Same copy and micro-list.
20. **Performance considerations.** Door-open sequence is the heaviest single scene; ≤3.8 MB desktop full, ≤1.5 MB mobile; poster first; decode via `createImageBitmap`; release frames when the scene is far offscreen.

---

### Scene 03 — Choosing the Journey

1. **Scene purpose.** Show sea, air and road as three **alternative methods for the same shipment**, and let the visitor feel the network’s range without implying three simultaneous shipments.
2. **Narrative and emotional objective.** Capability and choice: “they can move it any way I need.” Calm confidence, not a sales grid.
3. **Environment.** One continuous, notional junction environment on a shared stage: a port quay (sea), an apron (air), and a depot/highway (road) are spatially connected in the same cinematic world. The environment transforms around the fixed parcel rather than cutting to three separate cards or universes.
4. **Main visual subject.** The coral-sealed parcel, anchored centre stage, remaining the same object as each transport alternative is presented in turn.
5. **Cargo appearance and physical state.** One parcel, unchanged, seal visible. It is never duplicated into three live copies. Repetition is explicitly a temporal option preview.
6. **Human subjects and role.** Optional distant crews (port/ramp/depot) for scale only; never the focus. The parcel is the protagonist.
7. **Camera angle and movement.** Locked 50 mm on the parcel; the connected environment assembles/reconfigures behind it. On desktop, a controlled lateral camera move travels across the same continuous stage (quay → apron → road) while the parcel’s seal remains the anchor. No whip pans.
8. **Lighting and atmosphere.** Sea: cool maritime blue, wet quay reflections. Air: neutral aviation daylight, tarmac haze. Road: warmer late-afternoon overland. The parcel receives matched soft key in all three; lighting shifts are motivated by the same world.
9. **Composition and spatial arrangement.** Desktop is a single continuous cinematic stage (not a card grid / not a conventional triptych). Three transport zones occupy one shared environment with the parcel anchored at centre; each zone reveals a label + one line + CTA as the camera arrives. A thin SVG “choice” line connects the three zones and resolves to one. Tablet/mobile use a dedicated vertical cinematic composition (stacked full-bleed scenes with the same anchored parcel and same continuity cues), never three generic service cards.
10. **Typography placement and timing.** Heading row top (H2 + note). Per-mode name/description/CTA reveal as each alternative assembles. A quiet notice clarifies “alternatives, not copies.”
11. **Scroll interaction.** Pinned ~180 vh desktop (longest). Scrub: parcel anchor 0–0.15; continuous environment reconfigures 0.1–0.5 (quay → apron → road); the single parcel is presented against each alternative in turn 0.35–0.65; copy/CTAs 0.5–0.85; resolve to sea 0.85–1.0. Mobile: no pin; three stacked full-bleed cinematic scenes (same parcel anchor) with short scrubbed reveals — no generic cards.
12. **Entry transition.** Seal wipe from Scene 02 lands on the parcel at centre stage.
13. **Exit transition.** The three alternatives resolve to the **chosen sea route**; the coral seal stamps the resolve and wipes to Scene 04.
14. **Relationship to next scene.** The chosen method (sea, consistent with Scenes 01/05) continues; the parcel is the same object that appears among the documents in Scene 04.
15. **Desktop composition.** One continuous shared stage with three connected environment zones; parcel/seal anchored; editorial labels/CTAs appear per zone. No card triptych, no three independent stock-photo panels, no generic service grid.
16. **Tablet composition.** Dedicated vertical cinematic sequence: full-width environment plates with the same anchored parcel and mode labels; one mode dominates at a time; no horizontal scroll and no generic service cards.
17. **Mobile composition.** Dedicated vertical cinematic sequence (Sea → Air → Road), each a full-width scene with the same parcel anchor, its own CTA, and continuity cues; no generic cards, no icon grid.
18. **Required visual assets.** E-05 sea, E-06 air, E-07 road, C-02 parcel, C-03 seal, M-02 mode loops, D-01 choice line, D-05 grain.
19. **Accessibility fallback.** Three static stills with labels and CTAs; the clarification notice remains; the chosen route is stated in text.
20. **Performance considerations.** Load only the mode currently in view plus the next; ≤3.0 MB desktop, ≤1.3 MB mobile; 2–3 s muted loops or stills; never preload all three heavy plates at once.

---

### Scene 04 — Beyond Transportation

1. **Scene purpose.** Differentiate GTN through the human operations that make international shipping work: documentation, customs coordination, duties, regulations, cargo handling.
2. **Narrative and emotional objective.** Relief and trust: “they handle the hard, invisible parts.” Calm, competent, human.
3. **Environment.** A documentation/customs operations room: desk, monitor, manifests, stamps, window light. Not a real GTN office; no invented credentials on screen.
4. **Main visual subject.** A logistics specialist reviewing the shipment’s paperwork, with the coral parcel resting among the documents.
5. **Cargo appearance and physical state.** Same parcel, sealed and unchanged, placed at the edge of the desk; seal and label visible but secondary to the human work.
6. **Human subjects and role.** A documentation specialist (P-02), focused and natural; optional quiet cargo-handling team (P-03) as background. No fake uniforms or badges.
7. **Camera angle and movement.** 50 mm over-the-shoulder establishing; slow push toward the hands and documents; macro on the parcel seal and form fields. Split layout keeps human and list parallel.
8. **Lighting and atmosphere.** Warm-neutral window light, soft bounce, practical screen glow; shallow depth of field; paper texture and gentle dust.
9. **Composition and spatial arrangement.** Photography right, editorial operation list left, connecting coral hairline. Parcel detail inset near the documents. Desktop split; tablet/mobile stacked.
10. **Typography placement and timing.** H2 and lead settle early; numbered operations 01–05 reveal one per photographic beat; the non-claim note appears last.
11. **Scroll interaction.** Pinned ~140 vh. Scrub: transition into office 0–0.25; each operation overlay 0.2–0.7; parcel motif 0.5–0.8; headline 0.7–0.9; stamp 0.9–1.0.
12. **Entry transition.** Coral seal wipe from Scene 03 lands on the parcel beside the paperwork.
13. **Exit transition.** A coral ring stamp lands on a document; the ring expands into the mask that opens Scene 05.
14. **Relationship to next scene.** The checked parcel leaves the desk and continues on the chosen route; the stamp’s coral ring becomes the route’s destination point.
15. **Desktop composition.** Split: 55% photography right, 45% operation list left; parcel inset; stamp motif overlapping the media edge.
16. **Tablet composition.** Photography above, list below; stamp smaller; no overlapping inset.
17. **Mobile composition.** Alternating photo → text blocks; operations as a compact numbered stack; parcel inset full-width.
18. **Required visual assets.** E-08 documentation office, C-02 parcel, C-04 label, P-02 specialist, P-03 optional team, D-02 operation labels, D-03 barcode, M-05 grain.
19. **Accessibility fallback.** Static specialist photo + full numbered operation list + truthful note; parcel motif still present.
20. **Performance considerations.** ≤2.2 MB desktop, ≤0.9 MB mobile; no frame sequence required — stills and crossfades; avoid large full-bleed files.

---

### Scene 05 — Across the World

1. **Scene purpose.** Deliver global reach and momentum; show the same parcel continuing on one **illustrative** chosen route toward a destination context.
2. **Narrative and emotional objective.** Anticipation: “it’s really on its way.” Expansive but controlled.
3. **Environment.** A stylised night-Earth / ocean route stage that resolves into a destination coast/city at dawn. No live map, no real shipment data.
4. **Main visual subject.** The route arc and the parcel marker travelling origin → hub → destination; the coral destination point.
5. **Cargo appearance and physical state.** The parcel persists as a small marked marker on the route, with one close-up confirming the seal. It boards the route-appropriate vehicle for this **illustrative** telling (sea in the default storyboard), consistent with Scene 03’s chosen method. This is not a claim that every shipment follows the same route or uses the same freight method; air/road alternatives remain valid for other shipments.
6. **Human subjects and role.** None. This is the scale/momentum chapter.
7. **Camera angle and movement.** Pull-back from the parcel to reveal the route; lateral tracking along the arc; settle on the destination coast. 32–40 mm equivalent.
8. **Lighting and atmosphere.** Deep navy ocean/Earth, point lights along the route, cool atmosphere, single coral destination glow. Restrained, graphic, not a sci-fi hologram.
9. **Composition and spatial arrangement.** Route layer fills right two-thirds; headline over left third; legend bottom-right; destination marker prominent. Mobile becomes a vertical route column.
10. **Typography placement and timing.** Kicker and H2 land over the moving route at ~0.6–0.9; captions “Illustrative journey — route and mode shown as an example, not a live shipment or a universal route” remain visible; legend labels appear as waypoints.
11. **Scroll interaction.** Pinned ~160 vh. Scrub: boarding 0–0.2; environment to route 0.15–0.5; arc draw 0.3–0.85; marker travel; destination forms 0.6–0.9; funnel to street 0.9–1.0.
12. **Entry transition.** Coral stamp/ring wipe from Scene 04 becomes the route’s destination point, which then draws backward to origin — a reverse reveal.
13. **Exit transition.** The route line funnels into a residential street; the marker hands off to a local delivery context; warm match cut/dissolve into Scene 06 (not a hard seal wipe).
14. **Relationship to next scene.** The destination revealed here is the street where the courier walks in Scene 06; the parcel marker becomes the physical parcel.
15. **Desktop composition.** Full-viewport route stage; copy left; route arcs right; legend bottom; no globe.
16. **Tablet composition.** Route full-width with a stronger scrim; headline overlaid bottom-left; legend simplified.
17. **Mobile composition.** Vertical stylised route column; parcel marker travels down as the user scrolls; destination city reveals at the bottom; headline above.
18. **Required visual assets.** E-09 route visualisation, E-10 destination coast, C-02 parcel, C-03 seal, D-01 route/marker, D-05 grain.
19. **Accessibility fallback.** Static route illustration with origin/hub/destination labels and the full copy; no marker motion; the illustrative caption remains and states route/mode are examples.
20. **Performance considerations.** SVG route is tiny; destination plate ≤1.5 MB desktop / 0.6 MB mobile; no WebGL; marker animation is transform-only on a few elements.

---

### Scene 06 — The Human Destination

1. **Scene purpose.** The emotional payoff: a real person receives the parcel; the abstract journey becomes a human moment.
2. **Narrative and emotional objective.** Warmth and resolution: “this is why it matters.” Relief, connection, restraint.
3. **Environment.** A residential street at golden hour; a real-looking doorstep; quiet neighbourhood, soft long shadows, no crowd.
4. **Main visual subject.** The courier carrying the coral parcel to the door, then the handover, then the recipient’s genuine reaction.
5. **Cargo appearance and physical state.** Same parcel, seal front-facing; handed from courier to recipient; the signature dent and creased tape corner confirm identity.
6. **Human subjects and role.** Courier (P-04) and recipient (P-05) as real, unposed people; hands detail (P-06). The recipient must be seen, not implied.
7. **Camera angle and movement.** Lateral tracking as the courier approaches; 85 mm at chest height for the handover; gentle push toward the recipient’s reaction. Motion decelerates through the scene.
8. **Lighting and atmosphere.** Golden-hour back/side light, warm bounce, soft haze, gentle lens flare; shallow depth of field on hands and faces.
9. **Composition and spatial arrangement.** Full-bleed human photography; headline lower-third; desktop detail inset right; generous negative space; no data overlays, badges or promos.
10. **Typography placement and timing.** H2 soft-lands at ~0.7–0.9 with a gentle mask; one supporting line; seal motif; nothing else competes. Decelerate and let the moment breathe.
11. **Scroll interaction.** Pinned ~150 vh. Scrub: courier takes parcel/into van 0–0.2; approach 0.15–0.4; to the door 0.35–0.6; handover 0.55–0.75; reaction + headline 0.7–0.9; warm dissolve 0.9–1.0.
12. **Entry transition.** Warm match cut/dissolve from the route’s destination; the same street/light continues; no coral wipe here.
13. **Exit transition.** Slow warm dissolve to Scene 07; the seal re-emerges as the UI motif, signalling the register change from emotion to action.
14. **Relationship to next scene.** The delivered parcel’s seal becomes the tracking accent; the emotional promise hands over to the functional one.
15. **Desktop composition.** Full-bleed; headline lower-left third; handover detail inset lower-right; recipient reaction visible; no UI clutter.
16. **Tablet composition.** Full-bleed 4:5 crop; headline below; handover detail retained as a still, not a tiny inset.
17. **Mobile composition.** Full-width photo sequence: approach → handover → reaction; headline below; detail inset becomes a full-width beat, not hidden.
18. **Required visual assets.** E-11 delivery street, E-12 doorstep handover, P-04 courier, P-05 recipient, P-06 hands, C-02 parcel, C-03 seal, M-04 approach/handover, M-05 grain.
19. **Accessibility fallback.** Static golden-hour handover still with the seal visible, plus the headline and one line; no motion; alt text describes the exchange honestly as illustrative.
20. **Performance considerations.** ≤3.2 MB desktop, ≤1.3 MB mobile; posters first; short muted loops only; pause when offscreen; no full-frame 3D.

---

### Scene 07 — Your Journey Starts Here

1. **Scene purpose.** Convert the story into action: a truthful, usable tracking entry point plus quote/contact paths.
2. **Narrative and emotional objective.** Empowerment and clarity: “now it’s my turn.” Calm after the emotional peak.
3. **Environment.** A port/containerscape at blue hour, calm and still; dark left copy space; coral practicals. Continuation of the world, now quiet.
4. **Main visual subject.** The GTN container line and the tracking card. The cargo mark becomes a UI motif.
5. **Cargo appearance and physical state.** The container stack is the final echo of the protagonist; the coral mark appears as the tracking accent, not a new parcel.
6. **Human subjects and role.** None; this is functional resolution.
7. **Camera angle and movement.** Slow pull-back or near-static with a subtle parallax; no pin, or a light ~60 vh pin. Motion settles.
8. **Lighting and atmosphere.** Blue-hour navy, low contrast, coral practical accents, calm water/ground reflections.
9. **Composition and spatial arrangement.** Desktop: copy left, tracking card right; mobile: tracking card first, immediately usable; support links below.
10. **Typography placement and timing.** H2 and lead reveal on approach; the form is always present and usable; the tag states “Ready for tracking” honestly.
11. **Scroll interaction.** Not pinned (or lightly). On enter, the card reveals with a short transform/opacity; no scrub dependency. Keyboard focus is never forced.
12. **Entry transition.** Warm dissolve from Scene 06; the seal fades into the tracking card accent.
13. **Exit transition.** Page continues to the footer; persistent header utility keeps Track/Quote/Contact reachable.
14. **Relationship to next scene.** The film resolves into the site; the tracking form is the bridge to the rest of the product.
15. **Desktop composition.** Copy left 1fr, card right 28 rem; container plate behind; CTA row and help links.
16. **Tablet composition.** Copy above, card below; full-width form.
17. **Mobile composition.** Tracking card first; quote/contact full-width; support links; plate behind with strong scrim.
18. **Required visual assets.** E-13 tracking environment, C-03 seal, D-03 barcode/reference motif, D-04 chapter ticks, D-05 grain.
19. **Accessibility fallback.** Full form and copy with no animation; labelled input, inline validation, `aria-live` status; honest “not connected” messaging.
20. **Performance considerations.** ≤1.4 MB desktop, ≤0.7 MB mobile; form JS hydrates idle; no heavy media; poster-only background acceptable.

---

## 3. Transition map (film grammar)

| Boundary  | Primary technique                            | Carried object   | Fallback (reduced motion)    |
| --------- | -------------------------------------------- | ---------------- | ---------------------------- |
| Page → 01 | Luminance lift from abyss                    | —                | Static hero                  |
| 01 → 02   | Container isolate → coral seal circular wipe | Container + seal | Crossfade between two stills |
| 02 → 03   | Parcel exits frame → seal wipe               | Parcel + seal    | Crossfade                    |
| 03 → 04   | Chosen mode resolves → seal stamp wipe       | Parcel + seal    | Crossfade                    |
| 04 → 05   | Coral ring stamp → route destination point   | Seal → route     | Crossfade                    |
| 05 → 06   | Route funnels to street → warm match cut     | Marker → parcel  | Crossfade                    |
| 06 → 07   | Slow warm dissolve                           | Seal → UI accent | Crossfade                    |

Hard cuts are allowed only for the air-freight boarding burst inside Scene 03, and only on motion blur. Everywhere else the eye must ride a shared element or light cue.

---

## 4. Composition matrix

| Scene | Desktop ≥1024                                                       | Tablet 768–1023                                                   | Mobile <768                                                  |
| ----- | ------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------ |
| 01    | Ship right, copy lower-left, container right-of-centre, scroll rail | Headline above, container centre, dedicated 4:5 crop, shorter pin | Portrait hero, headline above, CTAs full-width, single scale |
| 02    | Media left + inset, copy right                                      | Media above, copy below, no overlap                               | Container still, operator still, copy bookends               |
| 03    | One continuous stage: 3 connected zones, parcel anchor              | Dedicated vertical cinematic sequence, parcel anchor              | Dedicated vertical cinematic sequence (Sea→Air→Road), no generic cards |
| 04    | Photo right, list left                                              | Photo above, list below                                           | Alternating photo/text, compact list                         |
| 05    | Route right 2/3, copy left, legend                                  | Route full-width, headline bottom                                 | Vertical route column, marker travels down                   |
| 06    | Full-bleed, headline lower-third, detail inset                      | Full-bleed 4:5, headline below, detail retained                   | Photo sequence, headline below, detail full-width            |
| 07    | Copy left, form right                                               | Stacked                                                           | Form first                                                   |

---

## 5. Reduced-motion version of the film

Reduced motion is a **complete alternate edit**, not just “animations off”:

- No pinning, scrubbing, parallax or loops.
- Each chapter becomes a static art-directed still (or a two-still crossfade ≤200 ms).
- The seven chapters and all copy remain; the story still reads start to finish.
- The cargo thread is preserved in stills: the same container livery, the same parcel seal, the same dent/tape cues.
- Scene transitions become short crossfades; no seal wipe.
- Motion controls remain available but the film defaults to reduced when the OS requests it.
- The tracking form is fully usable with zero animation.

Required stills (see asset plan): S01-D, S02-D1/D2/D3, S03-D1/D2/D3, S04-D, S05-D, S06-D1/D2, S07-D.

---

## 6. Accessibility and truthfulness per scene

| Scene | Alt text intent                                           | Truthfulness caption                                        | Keyboard / AT note                                    |
| ----- | --------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------- |
| 01    | Marked GTN container on a cargo ship at dawn              | “Illustrative scene. Not a live shipment.”                  | Headline is H1; CTAs real links.                      |
| 02    | Operator lifting a sealed parcel inside a container       | “Illustrative logistics environment. Not a GTN facility.”   | Micro-list is real text.                              |
| 03    | Sea, air and road freight alternatives for one parcel     | “Alternatives for the same shipment, not three shipments.”  | Each mode is a link with an accessible name.          |
| 04    | Specialist reviewing shipment documents beside the parcel | “Illustrative operations. No official credentials implied.” | Ordered list semantics for operations.                |
| 05    | Illustrative route from departure to destination          | “Illustrative journey. Not live shipment data.”             | Route is decorative; text carries meaning.            |
| 06    | Courier handing the marked parcel to a recipient          | “Illustrative handover.”                                    | No data overlays; headline only.                      |
| 07    | GTN containers at dusk behind the tracking form           | “Tracking interface is not connected to a carrier.”         | Form labelled; status announced; no forced autofocus. |

All decorative media is `aria-hidden` or empty-alt; the narrative always exists as real DOM text.

---

## 7. Storyboard QA checklist (must pass before “cinematic complete”)

- [ ] The same container livery and seal are recognisable in every scene.
- [ ] The same parcel (seal, label, dent, crease) is recognisable from Scene 02 to 06.
- [ ] One shipment is never depicted travelling three ways simultaneously.
- [ ] Every scene has a distinct visual subject and a composition that is not a reused template.
- [ ] Scene 03 is one continuous cinematic environment with a parcel anchor, not three independent cards or a conventional triptych.
- [ ] Every boundary has a motivated transition; no raw background cuts.
- [ ] Desktop, tablet and mobile each have deliberate crops and compositions.
- [ ] Mobile keeps seven chapters and the same headlines.
- [ ] Reduced motion tells the full story with stills.
- [ ] All copy, CTAs and the tracking form work without JavaScript animation.
- [ ] The LCP hero and every scene stay within the approved media budgets.
- [ ] Truthfulness captions remain; no invented facilities, staff, credentials or live data.
- [ ] Human visual review confirms the rendered result against this storyboard.
