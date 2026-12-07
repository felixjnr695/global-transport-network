# GTN — Cinematic Homepage Blueprint

**Document:** B of 3 — Planning deliverable
**Project:** Global Transport Network (GTN)
**Stage:** Creative discovery & planning (pre-Stage-0 source of truth; consolidated into `GTN_STAGE_0_FOUNDATION_AND_DECISIONS_LOCK.md`)
**Companion:** Read with Document A (Brand Direction) and Document C (Website & Implementation Roadmap).

> Planning only. No application code, repository, assets or Git. All business facts are marked **[TO BE CONFIRMED]**.

---

## 0. Blueprint at a Glance

- **Concept:** one continuous shipment journey, told across **seven scroll-linked chapters**, on a single homepage.
- **Protagonist:** a single cargo object that persists visually from ocean to doorstep (the "Cargo Thread").
- **Engine:** **GSAP + ScrollTrigger** as the reliable baseline; CSS/SVG and pre-rendered media as the material; optional WebGL only where truly justified.
- **Rule:** the cinematic layer is **progressive enhancement** over a fully functional, accessible information architecture. Every task (track/quote/contact) exists outside the film too.

### Shared motion & design tokens (referenced throughout)

| Token | Value | Meaning |
|---|---|---|
| `--gtn-abyss` `--gtn-deep` `--gtn-horizon` `--gtn-sand` `--gtn-steel` `--gtn-signal` `--gtn-white` | see Doc A §5 | palette |
| `--ease-cinematic` | `cubic-bezier(0.16, 1, 0.3, 1)` | calm inertia for UI |
| `--scene-beat` | `0.8–1.2s` | editorial text reveal |
| `--signal` | Signal Coral `#E4573D` | cargo thread + primary CTA |

### Narrative spine (one sentence per chapter)

1. **The World Opens** — a cargo ship arrives; one container is chosen.
2. **Every Shipment Matters** — the container opens into parcels; humans inspect and scan.
3. **Choosing the Journey** — sea, air and road freight assemble around the parcel.
4. **Beyond Transportation** — documentation, customs and coordination.
5. **Across the World** — the parcel crosses a global route toward its destination.
6. **The Human Destination** — a local courier delivers; a person receives.
7. **Your Journey Starts Here** — the story resolves into real tracking + quote + help.

---

## 1. Complete Seven-Scene Storyboard

Each scene below specifies: purpose, visual beats, on-screen copy, and the emotional target. Detailed animation timing is in §2.

### Scene 01 — The World Opens

**Purpose:** Establish scale, premium craft, and the protagonist container.
**Emotional target:** Awe, calm, "this is something special."

**Beats:**
1. Cold open on open ocean at **dawn** — horizon line, drifting mist, low sun.
2. A **container ship enters** from distance, gliding toward camera; the sea pushes and glints.
3. **Containers arrange themselves** on the deck in a coordinated settle (3D/pre-render motion).
4. Camera **cranes down** to reveal rows of containers; depth and scale land.
5. One **Signal-Coral-accented container** subtly highlights — the chosen cargo. The GTN orbit mark glows faintly on its corner.
6. Headline and CTAs rise in editorial blocks; a "scroll to begin" cue appears.

**Copy:**
- H1: **"Your World. Connected."**
- Sub: "We move what matters, wherever life takes it."
- Primary CTA: **Ship with us** · Secondary CTA: **Track a shipment**

**Exit (scroll):** the chosen container **lifts from the stack**, isolates against a darkening frame, and the coral mark begins its "portal" wipe into Scene 02.

---

### Scene 02 — Every Shipment Matters

**Purpose:** Reveal that behind the container is a *specific* shipment, handled by *specific* people.
**Emotional target:** Care and precision; "my item is in good hands."

**Beats:**
1. The isolated container **sets down** in a modern logistics facility; doors begin to open.
2. **Container doors open** to reveal neatly stacked parcels; interior light bloom.
3. Camera **pushes in** as **individual packages are revealed**; one parcel with the **coral seal** is singled out (the parcel protagonist).
4. **A warehouse operator** (real photography) lifts/scans the parcel; scanner beam and beep (muted/visual).
5. **Labels and documentation** are prepared; the parcel moves along a conveyor/handling line.
6. Supporting editorial caption settles beside the action.

**Copy:**
- H2: **"Every shipment has a destination. Every detail matters."**
- Micro-labels (optional, editorial): "Inspected · Scanned · Labelled · Documented".

**Exit:** the parcel slides out of frame along a handling rail; the coral seal becomes the wipe into Scene 03.

---

### Scene 03 — Choosing the Journey

**Purpose:** Communicate that sea, air and road are **alternative shipping methods for the same shipment** — the visitor is choosing one path for one cargo, not creating three shipments.
**Emotional target:** Capability and choice; "they can move it any way I need."

**Beats:**
1. The single parcel rests at a **notional junction** (port / apron / road).
2. Each transport environment is presented as an **alternative option** via coordinated construction animation, in turn on a shared stage:
   - **Sea freight:** container ship + stacked containers assemble.
   - **Air freight:** freighter aircraft + loading ramp assemble.
   - **Road freight:** tractor-trailer + depot assemble.
3. The single parcel is shown **against each alternative in turn** as the presentation moves through the options. It is never duplicated into simultaneous live copies; any repeated appearance is clearly a *temporal alternative preview*, not multiple shipments of the same cargo.
4. Each method gets a concise line + CTA, presented as an editorial triptych (desktop) or stacked sequence (mobile).
5. A subtle route line (SVG) links the three as **choices**, converging back to the single parcel.

**Copy:**
- Section header (suggested): "Three ways forward. One shipment."
- **Sea freight** — "Economical movement for volume across oceans." · CTA **Explore sea freight**
- **Air freight** — "Priority movement when time matters most." · CTA **Explore air freight**
- **Road freight** — "Flexible first- and last-mile connection." · CTA **Explore road freight**
- Copy avoids speed/price guarantees. **[TO BE CONFIRMED]** service specifics.
- **Clarification (mandatory):** sea, air and road are alternatives for the same shipment. Do not convey that the cargo is shipped three ways at once.

**Exit:** the alternatives resolve to a single chosen method for this telling; the one parcel continues (boards the vehicle for the represented route) via a coral-seal wipe.

---

### Scene 04 — Beyond Transportation

**Purpose:** Differentiate GTN by showing the operations that make international shipping actually work — and that this is human work.
**Emotional target:** Relief and trust; "they handle the hard, invisible parts."

**Beats:**
1. Transition to a **documentation/customs operations setting** (desk, screens, paperwork, a specialist).
2. Editorial overlays map abstract operations onto real activity: documentation, customs coordination, duties & taxes, regulatory requirements, cargo handling.
3. **Real human photography** dominates: specialist reviewing forms, coordinating on a call, checking a manifest; a warehouse team handling cargo.
4. The parcel passes through as a motif, briefly framed among documents/screens — connecting operations back to the story.
5. Copy uses careful, non-overclaiming language about who handles/pays what.

**Copy:**
- H2 (suggested): "There's more to a shipment than transportation."
- Supporting: "Documentation, customs coordination, duties, regulations and cargo handling — coordinated by people who do this every day."
- Explicit non-claims: avoid "we pay all duties" / "guaranteed clearance". Insert **[TO BE CONFIRMED]** responsibility statements.

**Exit:** the parcel is stamped/marked (visual), and the stamp's coral ring wipes to Scene 05.

---

### Scene 05 — Across the World

**Purpose:** Deliver the "global reach" feeling and show motion toward a destination.
**Emotional target:** Momentum and anticipation; "it's really on its way."

**Beats:**
1. Parcel **boards the transport vehicle appropriate to the represented route** (sea vessel, aircraft or road vehicle). The mode must stay consistent with the route being told and with the method chosen in Scene 03 — **do not imply every shipment travels by air or default to aircraft for all routes.**
2. Environment **transitions to a global setting** — a stylised world/route visualization (SVG or lightweight WebGL globe) grows from the scene.
3. A **route animation** traces from origin to destination; arcs, waypoints and a moving marker (the parcel) appear.
4. **Destination gradually becomes visible** — a city/coastline forms at the end of the route as the globe/camera settles.
5. Headline lands over the moving route.

**Copy:**
- H2: **"From departure to destination, we keep things moving."**
- Optional data captions (editorial, non-factual placeholders): departure → hub → destination. No live/tracking claims here.

**Exit:** route line funnels into a city street; the moving marker hands off to a local delivery vehicle (coral seal wipe).

---

### Scene 06 — The Human Destination

**Purpose:** The emotional payoff — a real person receives the parcel.
**Emotional target:** Warmth, relief, joy; "this is why it matters."

**Beats:**
1. **Local courier** (real photography) takes responsibility; parcel transfers into a **delivery vehicle**.
2. Vehicle **approaches the recipient**; neighbourhood/street environment, golden-hour grade.
3. Courier **walks to the door**, parcel with the coral seal front and centre.
4. **Handover** — hands exchange the parcel (detail shot).
5. **Recipient reacts positively** — genuine smile, a moment of connection.
6. Headline lands softly over the human moment; motion quiets to let emotion breathe.

**Copy:**
- H2: **"The destination was never just a place. It was someone's expectation."**

**Pacing protection (mandatory):** Scene 06 is the emotional resolution and must be shielded from clutter. Keep to the single soft headline plus the human beats — **no data overlays, chapter badges, promos, captions, intrusive UI or premature CTAs.** Decelerate motion and let the human moment breathe; the recipient's reaction must never compete with animation. The next action belongs to Scene 07.

**Exit:** the recipient's smile/the parcel mark resolves toward the final functional chapter (slow, warm dissolve — not a hard wipe; the emotional register changes).

---

### Scene 07 — Your Journey Starts Here

**Purpose:** Convert the story into action; deliver real functionality and reassurance.
**Emotional target:** Empowerment and clarity; "now it's my turn."

**Beats:**
1. Calm, editorial background (subtle continuation of world/route motif, now still).
2. **Tracking interface** centers: a **shipment reference input** + **Track** CTA.
3. Secondary paths: **Get a quote**, **Contact/assistance**.
4. Reassurance row: contact options, support hours **[TO BE CONFIRMED]**, help links.
5. Footer with full navigation, legal, policies.

**Copy:**
- H2: **"Where is your shipment?"**
- Input label: "Enter your tracking or reference number"
- CTAs: **Track shipment**, **Get a quote**, **Talk to us**
- Helper: "Need help finding your number? See our tracking guide / contact support."

**Implementation note:** the tracking input must connect to **real backend** in a later stage. Until then it is a non-lying, clearly labelled stub (e.g., routes to a tracking page that explains availability). **Do not fabricate live tracking.**

---

## 2. Scene-by-Scene Animation Behavior

### 2.1 Global rules

- **Scroll-linked, not scroll-hijacked.** The page scroll drives timelines; we never lock/override native scroll position. Native scroll + `ScrollTrigger` (and optionally Lenis for smoothing, disabled under reduced motion) keeps input feeling honest.
- **Pinned scenes.** Each chapter pins its stage for a defined scroll distance (desktop ~100–150vh per scene; mobile shorter). Pinning uses `ScrollTrigger` `pin` with `pinSpacing`. Each scene has its **own master timeline**, scrubbed by scroll progress.
- **Reversible by design.** All scrub timelines are built from state-agnostic tweens so scrolling back cleanly rewinds. Avoid irreversible `onEnter`-only mutations; prefer `scrub` timelines. One-shot UI (like a scan beep) is idempotent and re-triggerable safely.
- **Scene-to-scene handoff.** Transitions are owned by the *destination* scene so the boundary logic lives in one place. A shared "transition overlay" (the coral seal) is a single full-viewport element reused across scenes to avoid stacking messy crossfades.
- **Beat-based text.** Headlines animate on scroll progress within the scene (mask/line-rise), not on a wall-clock timer, so they stay in sync when scrolling either direction.
- **Explicit motion control.** In addition to `prefers-reduced-motion` and the persistent reduced-motion toggle, provide a visible **Pause / Resume motion** control (keyboard-operable, state announced). Pausing freezes cinematic timelines and sequences in place without losing scroll position; resuming continues from the current state.

### 2.2 Per-scene timeline (desktop reference)

**Scene 01 — The World Opens** (pin ~140vh)
- `progress 0→0.25`: ship translation Z/scale in; ocean/light parallax.
- `0.15→0.45`: containers settle (staggered y/rotation micro-settle).
- `0.35→0.60`: camera crane-down (scale + y on stage; parallax layers diverge).
- `0.45→0.70`: chosen container highlight (coral glow, dim others slightly).
- `0.55→0.75`: headline mask-rise; sub + CTAs stagger up.
- `0.75→1.0`: chosen container lift + isolate; coral-seal wipe begins.

**Scene 02 — Every Shipment Matters** (pin ~130vh)
- `0→0.2`: container set-down; doors open (frame sequence scrub).
- `0.2→0.45`: interior reveal; camera push-in.
- `0.4→0.6`: parcels revealed; coral parcel singled out (scale/light).
- `0.5→0.8`: operator scan beat (photography crossfade + scanning line); label/document beats.
- `0.6→0.85`: headline settle.
- `0.85→1.0`: parcel exit on rail; seal wipe.

**Scene 03 — Choosing the Journey** (pin ~180vh)
- `0→0.15`: single parcel at junction.
- `0.1→0.5`: alternative environments assemble in turn (staggered construction; ship → aircraft → truck).
- `0.35→0.65`: the single parcel is presented against each alternative in turn (no simultaneous duplicate shipments).
- `0.5→0.85`: triptych copy + CTAs reveal per mode; SVG route choices draw.
- `0.85→1.0`: the alternatives resolve to one chosen method; the single parcel continues; seal wipe.

**Scene 04 — Beyond Transportation** (pin ~140vh)
- `0→0.25`: transition into operations setting.
- `0.2→0.7`: editorial data overlays draw on real activity beats (documentation, customs, duties, regulations, handling) — one overlay per photographic beat.
- `0.5→0.8`: parcel motif passes through frame.
- `0.7→0.9`: headline + supporting copy settle.
- `0.9→1.0`: stamp mark; coral ring wipe.

**Scene 05 — Across the World** (pin ~160vh)
- `0→0.2`: parcel boards the **route-appropriate vehicle** (sea, air or road).
- `0.15→0.5`: environment morphs to global visualization (SVG/WebGL globe grows).
- `0.3→0.85`: route arc draws origin→destination; marker (parcel) travels along path; waypoints pop.
- `0.6→0.9`: destination city forms; headline lands.
- `0.9→1.0`: route funnels to street; wipe.

**Scene 06 — The Human Destination** (pin ~150vh)
- `0→0.2`: courier takes parcel; into vehicle.
- `0.15→0.4`: vehicle approaches street/neighborhood.
- `0.35→0.6`: courier to door; parcel presented.
- `0.55→0.75`: handover detail.
- `0.7→0.9`: recipient reaction; headline soft-lands; motion decelerates.
- `0.9→1.0`: warm dissolve to Scene 07.
- **Pacing lock:** no data overlays, badges or CTAs in this scene; headline + human beats only.

**Scene 07 — Your Journey Starts Here** (not pinned, or lightly pinned ~60vh)
- On enter: calm reveal of tracking card; input autofocus *not* forced (accessibility).
- Content is real DOM, fully usable without animation.

### 2.3 Reduced-motion behavior (all scenes)

When `prefers-reduced-motion: reduce` (or a user toggle is off):
- Replace scroll-scrubbed timelines with **static, art-directed compositions per chapter** plus **short, gentle (≤200ms) crossfades** between still frames.
- No pinning; chapters become normal document sections.
- The seven beats are preserved via **key stills + the same copy**; the story still reads start→finish.
- No parallax, no scrub video, no continuous loops.

---

## 3. Cargo Continuity Strategy

The whole concept depends on the audience believing it's **the same object** throughout. This is the hardest craft problem; treat it as a first-class system.

### 3.1 The Cargo Thread definition

A single persistent object identity with three embodied forms:

| Stage | Form | Identifying cue |
|---|---|---|
| Scene 01 | **40ft container** (hero unit) | Coral livery stripe + GTN orbit mark on corner |
| Scene 02 | **Sealed parcel** inside it | Coral wax-seal-style orbit mark on the box |
| Scenes 03–05 | Same parcel (one object; Scene 03 shows it as alternative previews, never simultaneous copies) | Coral seal persists |
| Scene 06 | Same parcel at handover | Coral seal front-facing |
| Scene 07 | Mark becomes UI motif | Orbit mark as tracking accent |

### 3.2 Continuity mechanisms

1. **One visual mark, one colour.** The **GTN orbit mark in Signal Coral** appears on container, parcel label, and UI. It is literally the thread and the transition device.
2. **Consistent proportions & camera language.** The parcel is always shot at a consistent scale relative to frame and with the same lens feel; lighting changes by environment but the object's form/scale is stable.
3. **Match-cut transitions.** Scene changes are masked by the coral seal (a circular wipe/portal). The audience's eye rides the mark across the cut, carrying object identity implicitly.
4. **Narrative anchoring.** A tiny persistent "status line" (editorial, e.g., "In transit · 1 parcel") can follow the thread (optional; must not imply live data — use clearly narrative wording).
5. **Asset governance.** A single **source-of-truth 3D model** of the parcel + container, with fixed texturing/mark placement, is used for all pre-renders. No variant models per scene.

### 3.3 The container→parcel reveal (critical moment)

- The container is the "shell"; opening it should feel like a **promise being unpacked**, not a literal magic trick.
- Use a **pre-rendered frame sequence** for the door-open + parcel-singled-out so lighting and motion are consistent; overlay real photography of the operator only where hand interaction is needed, matched by grade.
- Keep the coral parcel visible *inside* the opening container before isolation so the audience pre-registers it.

### 3.4 Continuity QA checklist (per build)

- [ ] Same mark geometry/position/colour across all forms and scenes.
- [ ] Same parcel dimensions/edge treatment across scenes.
- [ ] Grade/matching at every cut (no colour jump).
- [ ] Reverse-scroll leaves the object in a coherent state.
- [ ] Reduced-motion stills show the same object recognisably.

---

## 4. Camera & Environmental Transitions

### 4.1 Camera grammar

- **Dolly-in** = intimacy / focus on a detail (parcel, seal, hands).
- **Crane-down** = establishing scale (ship deck, facility).
- **Lateral tracking** = journey/progress (parcel moving through facility/route).
- **Pull-back (reveal)** = context (port, world).
- Keep the camera **motivated** — every move reveals or follows something.

### 4.2 Environment transition techniques (ranked by cost)

1. **Coral-seal match wipe** (primary, cheap, stylish) — used at most boundaries. A full-viewport circular mask driven by the mark.
2. **Light-driven transition** — a light bloom/flare hides the cut as the environment changes (e.g., interior bloom → dawn exterior).
3. **Match-cut geometry** — align a container door edge to a warehouse frame edge so the cut is invisible; used sparingly for the "wow" moments.
4. **Cross-dissolve** — reserved for the tender Scene 06→07 handoff (warm, slow).
5. **Hard cut on motion blur** — for the air-freight boarding burst; use with restraint to avoid jarring.

### 4.3 Environment list (grade + mood)

| Environment | Grade | Mood |
|---|---|---|
| Open ocean, dawn | cool, soft, lifted | awe, calm |
| Container interior | warm-interior, practical light | reveal, care |
| Logistics facility | neutral-cool fluorescents | precision |
| Port / apron / depot (triptych) | crisp, high clarity | capability |
| Documentation office | warm-neutral, window light | human expertise |
| Global route / night Earth | deep navy, point lights | momentum, reach |
| Delivery street, golden hour | warm, golden | emotion, home |

### 4.4 Handling the "three modes" gracefully

Scene 03 must not feel like three competing scenes. Use a **shared stage** where ship/aircraft/truck occupy **the same compositional slot** in turn (or three vertical bands on desktop), so the parcel stays anchored and the environment swaps around it. This keeps continuity and avoids a busy diorama. These are **alternative methods for the same shipment** — never three simultaneous copies of the cargo. Where the parcel repeats visually, it must read as a temporal option preview, and the resolved state is a single parcel on one chosen method.

---

## 5. Desktop Composition

**Breakpoint target:** ≥1200px, landscape.

- **Stage:** a fixed-aspect "cinematic stage" (e.g., 21:9 or 16:9) that the content sits within, but never letterboxed on real screens — use full-viewport stages with safe text zones.
- **Layout grid:** 12-column editorial grid; headlines occupy 5–8 columns; supporting copy 3–5; data captions in margins.
- **Text zones:** keep headlines in the **upper-left or lower-left safe area**, away from the moving protagonist (right/centre), so motion and type don't fight.
- **Scene 01:** ship right-of-centre entering; headline lower-left; CTAs below headline; "scroll" cue bottom-centre.
- **Scene 02:** container centre; text lower-left; operator photograph cuts in from right.
- **Scene 03:** three environment bands (sea/air/road) presented as **alternatives for the same shipment**, stacked or side-by-side, each with a label + CTA; the single parcel stays anchored.
- **Scene 04:** split layout — photography right, editorial operation list left, overlays connecting.
- **Scene 05:** world visualization fills right 2/3; headline over left; route arcs sweep across.
- **Scene 06:** full-bleed human photography; headline lower-third; minimal UI.
- **Scene 07:** centred tracking card within a calm editorial field; secondary CTAs flank.

**Desktop interaction extras:**
- Subtle **cursor affordances** on interactive elements only.
- Optional **scene progress indicator** (chapter ticks) on the right edge — a tasteful editorial detail, keyboard-accessible.
- Persistent **skip-to-content** and **track/quote** access in the header.

---

## 6. Tablet Composition

**Breakpoint target:** ~768–1199px, portrait and landscape; touch primary.

- **Reduce pin distances** ~20–30% vs desktop; fewer simultaneous elements.
- **Reorder, don't shrink:** 
  - Scene 01: ship right, text left, but headline moves **above** the stage (stacked) in portrait.
  - Scene 03: change triptych from side-by-side to **stacked cards** that the parcel visits sequentially (one mode pinned at a time on portrait).
  - Scene 04: photography above, editorial list below (vertical split).
  - Scene 05: globe full-width, headline overlays with a scrim.
- **Touch targets ≥44px**; CTA buttons full-width or large.
- **No hover-dependent** information; all states reachable by tap.
- **Typography** clamps down one step; line lengths 45–70 chars.

---

## 7. Mobile Composition

**Breakpoint target:** `<768px`, portrait-dominant, mid-range hardware, intermittent networks.

**Core principle:** *re-author, don't scale.* Mobile is a **vertical film strip**, not a squeezed desktop.

- **Shorter pins / lighter scrubbing.** Prefer **2–3 key stills/loops per scene** over long frame sequences. Total heavy scroll-scrub budget is strictly limited (see §9).
- **Vertical staging:** protagonist centred horizontally, text **above** or **below** in a clear vertical rhythm; never overlap text on a busy moving subject.
- **Scene-by-scene mobile plan:**
  - **01:** ship enters from bottom-right; headline above; CTAs full-width below. No crane-down; a single gentle scale.
  - **02:** container centred; door-open as a short loop/sequence; operator photo as a full-width still between beats. Text bookends.
  - **03:** **horizontal swipe-free** stacked sequence of alternative methods — Sea → Air → Road, each a card with its own CTA; the single parcel seal anchors each card top (options for one shipment, not three shipments).
  - **04:** alternating photo → text blocks; operations list as a compact editorial stack.
  - **05:** vertical route map (a stylised world column) instead of globe; parcel marker travels down as you scroll; destination city reveals at bottom.
  - **06:** full-width photo sequence; handover + reaction; headline below.
  - **07:** tracking card first and immediately usable; quote/contact buttons full-width; support details.
- **Gestures:** rely on native vertical scroll only. No custom horizontal carousels that fight scroll; if any horizontal content, use accessible snap with visible controls.
- **Performance:** serve smaller media, fewer effects, `content-visibility` for offscreen chapters, and **cap devicePixelRatio** for heavy media.
- **Reduced motion** strongly recommended to auto-follow device setting; keep a visible toggle too.

### Mobile story continuity safeguards

- Keep the **coral seal** as the transition device everywhere (cheap and identity-carrying).
- Keep **one headline per scene** identical to desktop, so the story text is consistent even if visuals simplify.
- Ensure the **seven chapters remain seven** on mobile; do not silently merge them away.

---

## 8. Visual Asset Inventory

Every asset below is a **planning specification** — none are produced at this stage. "3D" means technically-3D or **cinema-grade pre-rendered 3D** (recommended for realism + performance; see §9).

### 8.1 The Cargo Thread (highest priority — consistency-critical)

| ID | Asset | Purpose | Production method | Photo/3D | Orientation / ratio | Animation | Transparency | Desktop | Mobile |
|---|---|---|---|---|---|---|---|---|---|
| C-01 | Hero **40ft container** (coral livery stripe + orbit mark) | Protagonist shell, Scenes 01–02 | 3D model + pre-render (textured, PBR) | 3D required; match to real livery with GTN | 3/4 view; fits 16:9 and 4:5 | Enter, settle, lift, doors open | No (rendered on env) | Right-of-centre, large | Centred, medium |
| C-02 | **Sealed parcel** (coral orbit wax-seal) | Protagonist core, Scenes 02–07 | 3D model + pre-render; single source-of-truth model | 3D required | 3/4 + front; 1:1 and 4:5 | Isolate, scan, travel, handover | Yes (alpha cutout for compositing) | Centre/varies | Centred |
| C-03 | Parcel **seal/mark** (orbit) | Transition device + identity | SVG (vector, from brand mark) | N/A | Scalable | Circular wipe/mask | Yes | Full-viewport mask | Full-viewport mask |
| C-04 | Parcel **label** (barcode/ref) | Detail realism | 2D texture / print then photo | Hybrid | Macro | Static/slight shift | No | Detail insert | Detail insert |

### 8.2 Environments & transport

| ID | Asset | Purpose | Production method | Photo/3D | Ratio | Animation | Transparency | Desktop | Mobile |
|---|---|---|---|---|---|---|---|---|---|
| E-01 | Ocean + container **ship** at dawn | Scene 01 stage | Filmed plate and/or 3D pre-render | 3D ship + photographic ocean | 21:9 / 16:9 | Sail-in, settle, glint | No | Full-bleed | Full-bleed (portrait crop) |
| E-02 | Ship **deck + containers** | Scene 01 scale | 3D pre-render | 3D | 16:9 | Arrange/settle | No | Large stage | Medium |
| E-03 | **Logistics facility** interior | Scene 02 stage | Real photography + 3D extension | Photo + 3D | 16:9 / 4:5 | Push-in, light bloom | Partial (for compositing) | Full stage | Full-width |
| E-04 | **Container interior** reveal | Scene 02 | 3D pre-render | 3D | 16:9 | Doors open, parcels reveal | Yes (interior layers) | Centre | Centred |
| E-05 | **Sea freight** assembly (ship) | Scene 03 | 3D pre-render | 3D | 1:1 / 4:5 card | Assemble/disassemble | Yes (on card) | Band/card | Card |
| E-06 | **Air freight** assembly (freighter) | Scene 03 | 3D pre-render | 3D | 1:1 / 4:5 card | Assemble | Yes | Band/card | Card |
| E-07 | **Road freight** assembly (truck) | Scene 03 | 3D pre-render | 3D | 1:1 / 4:5 card | Assemble | Yes | Band/card | Card |
| E-08 | **Documentation office** | Scene 04 | Real photography | Photo | 3:2 / 4:5 | Crossfade beats | No | Right split | Full-width |
| E-09 | **Global route visualization** | Scene 05 | SVG route + lightweight WebGL/SVG globe | Hybrid | 16:9 / 1:1 | Route draw, marker travel | Yes (route layer) | 2/3 stage | Vertical map |
| E-10 | **Destination city/coast** reveal | Scene 05 | Photo plate + 3D/atmospheric extension | Hybrid | 16:9 | Reveal at route end | Partial | Stage | Full-width |
| E-11 | **Delivery street**, golden hour | Scene 06 | Real photography | Photo | 16:9 / 4:5 | Approach, push-in | No | Full-bleed | Full-bleed |
| E-12 | **Interior/exterior door** for handover | Scene 06 | Real photography | Photo | 3:2 / 4:5 | Handover beat | No | Centre | Full-width |

### 8.3 People (real human photography)

| ID | Asset | Purpose | Production | Ratio | Animation | Transparency | Desktop | Mobile |
|---|---|---|---|---|---|---|---|
| P-01 | Warehouse **operator** scanning parcel | Scene 02 | Real photo/film | 3:2, 4:5 | Crossfade in beat | No | Right insert | Full-width |
| P-02 | **Documentation specialist** (multiple beats) | Scene 04 | Real photo | 3:2, 4:5 | Beat crossfades | No | Right split | Full-width |
| P-03 | **Cargo handling team** | Scene 04 | Real photo/film | 3:2 | Subtle loop | No | Insert | Full-width |
| P-04 | **Local courier** with parcel | Scene 06 | Real photo/film | 3:2, 4:5 | Approach/handover | No | Full-bleed | Full-width |
| P-05 | **Recipient** reaction (genuine) | Scene 06 | Real photo/film | 3:2, 4:5 | Reaction beat | No | Full-bleed | Full-width |
| P-06 | **Hands/handover detail** | Scene 06 | Real photo | 1:1, 4:5 | Macro beat | No | Centre | Full-width |
| P-07 | Port/ramp **crew** (if used) | Scenes 01/05 | Real photo | 3:2 | Optional accent | No | Accent | Accent |

### 8.4 Editorial / data motifs

| ID | Asset | Purpose | Production | Ratio | Animation | Transparency |
|---|---|---|---|---|---|---|
| D-01 | Route arcs, waypoints, marker | Scene 05 | SVG | Scalable | stroke-dashoffset draw | Yes |
| D-02 | Operation labels (doc/customs/duties/regs) | Scene 04 | SVG/DOM | Scalable | Reveal on beat | Yes |
| D-03 | Barcode / reference UI motif | Scenes 02/07 | SVG/DOM | Scalable | Static/reveal | Yes |
| D-04 | Chapter progress ticks | All | SVG/DOM | Scalable | Scroll-linked | Yes |
| D-05 | Grain/light overlays | All | CSS/WebGL or video | Full | Subtle | Yes |

### 8.5 Media-format guidance per asset

- **Environment plates & human photography:** AVIF with WebP fallback, responsive `srcset`, lazy-loaded; optional muted 2–4s clips where "living photo" adds realism.
- **3D hero moves:** prefer **frame sequences** (WebP/AVIF) or **short scrubbed video** (H.264/HEVC/AV1) over realtime WebGL, for consistent realism and predictable performance.
- **Route/mark/labels:** SVG (crisp, animatable, tiny).
- **Grain/atmosphere:** CSS or tiny looping video; avoid heavy full-screen shaders where possible.

---

## 9. Recommended Animation Architecture

### 9.1 Evaluation of options

| Technology | Best for | Pros | Cons / limits | Verdict |
|---|---|---|---|---|
| **GSAP + ScrollTrigger** | Orchestrating pins, scrubbed timelines, reversible scenes, multiple coordinated timelines | Mature, robust pinning & scrub, excellent reverse handling, works with any media, great mobile perf when used well | Adds a dependency (~50–70KB gzip core+ScrollTrigger); must be licensed correctly (GSAP core/ScrollTrigger are free; some plugins are Club-only) | **Primary engine** |
| **CSS transforms / transitions** | UI micro-interactions, hover/focus, small reveals | Zero deps, GPU-friendly, fully accessible | Cannot orchestrate complex scrubbed multi-scene timelines reliably | **Supporting layer** |
| **CSS scroll-driven animations** (`animation-timeline`) | Simple scroll-linked reveals where supported | Declarative, no JS, runs off main thread | Patchy/partial support across browsers; cannot do complex pin/handoff logic | **Progressive enhancement** |
| **SVG (SMIL/CSS/JS)** | Route lines, marks, labels, barcode motifs | Crisp, tiny, animatable stroke-dash, accessible text | Heavy SVG scenes hurt perf; SMIL discouraged | **For route/marks/data only** |
| **Realtime WebGL / three.js** | One genuinely 3D interactive moment (e.g., globe) | Real interactivity/parallax-in-3D | Costly on mid mobile; complexity; accessibility hard; realism often *worse* than pre-render without heavy effort | **Use once, optionally**, with static fallback |
| **Scrubbed video** | A single hero move (door open, boarding) | Cinematic realism cheaply | Seeking jank, iOS autoplay constraints, bandwidth; needs poster + fallback | **Selective, with image-sequence fallback** |
| **Image/frame sequences** | Continuous 3D moves across environments | Pixel-perfect realism, predictable, reverse-safe | Bandwidth; needs responsive frame budgets | **Preferred for the Cargo Thread's hero moves** |
| **Lenis (smooth scroll)** | Gentle scroll smoothing | Nice premium feel | Can feel hijacky; must be optional and disabled for reduced-motion; perf cost | **Optional, off by default**, respect reduced-motion |

### 9.2 Recommended architecture (decision)

**Use GSAP + ScrollTrigger as the single orchestration layer, treating it as progressive enhancement over a fully functional, accessible page.**

Rationale:
- The experience needs **pinning, scrubbed reversible timelines, and coordinated hand-offs** — exactly ScrollTrigger's strengths.
- **Pre-rendered media (frame sequences / short scrubbed video)** deliver cinematic realism more reliably and performantly than full realtime WebGL, and they reverse cleanly.
- **SVG** handles the editorial/data layer (routes, marks, labels) — cheap and crisp.
- **CSS** handles UI and micro-interactions — accessible and dependency-free.
- **WebGL** is kept to at most **one** optional moment (the world/route), with an automatic SVG fallback, so it never becomes a hard dependency.

### 9.3 Orchestration model

- **One `ScrollTrigger` per scene**, each driving a **scene master timeline** with `scrub: true` (or a lightly-smoothed scrub). Pins scoped to the scene.
- A **global coordinator** tracks active scene for the progress indicator and for preloading the next scene's media.
- **Media scheduler:** load scene *n* + preload *n+1*; aggressively unload/release far scenes. Pause offscreen video/sequences.
- **Transition overlay** is a single shared layer (the coral seal), controlled by whichever scene is handing off.
- **Single source of truth for state:** scene progress values are read from ScrollTrigger, never maintained in parallel by ad-hoc listeners (prevents reverse-scroll drift).

### 9.4 Why not full realtime 3D everywhere

- Mid-range mobile GPUs and battery budgets make full-bleed realtime 3D scenes risky.
- Achieving *cinematic realism* in realtime is expensive; **pre-render** gets a better look for less runtime cost.
- Accessibility and reduced-motion are simpler with media + stills.
- Reversibility is trivial with scrubbed sequences.

---

## 10. Performance & Accessibility Strategy

### 10.1 Performance targets

- **Core Web Vitals:** LCP < 2.5s (mobile p75), CLS < 0.1, INP < 200ms. Scene 01 media is the LCP risk — optimize and prioritize it.
- **Heavy media budget:** cap total initial transfer; lazy-load each scene; preload only current+next.
- **Frame sequences:** responsive frame counts and resolution per breakpoint; cap DPR; use WebP/AVIF; consider decoding via `ImageBitmap`/`createImageBitmap` to reduce jank.
- **Video:** short, muted, `playsinline`, poster-first, pause offscreen; prefer AV1/HEVC where supported, H.264 fallback; never autoplay with sound.
- **Animation:** animate only `transform`/`opacity` (compositor-friendly); avoid layout-triggering properties in scrubbed timelines; `will-change` sparingly.
- **DOM:** keep pinned scenes light; use `content-visibility: auto` for offscreen non-pinned chapters; virtualize nothing that hurts SEO — real text must exist in DOM.
- **Offscreen work:** pause GSAP tickers/video/sequences for inactive scenes; release decoders.
- **Third-party:** no heavy libraries beyond GSAP; no icon fonts (use SVG); self-host fonts subset.
- **Budget guardrail:** define a device tier (low-end Android / iOS) and test the full film at 4× CPU throttle.

#### Provisional media budget (measurable) — `PROVISIONAL — VALIDATE DURING STAGE 1/3`

These are conservative planning ceilings, **not verified results**. They are tested and refined in Stages 1 and 3.

| Budget | Desktop ≥1200px | Tablet 768–1199px | Mobile <768px |
|---|---|---|---|
| Initial critical transfer (shell + Scene 01, excl. lazy) | ≤ 2.5 MB | ≤ 1.8 MB | ≤ 1.2 MB |
| Hero LCP media (poster/first frames) | ≤ 350 KB | ≤ 280 KB | ≤ 200 KB |
| Per-scene media (loaded on approach) | ≤ 6 MB | ≤ 4 MB | ≤ 2.5 MB |
| Full-film cumulative media (not all at once) | ≤ 30 MB | ≤ 20 MB | ≤ 12 MB |
| Initial JS (gzip, deferred) | ≤ 170 KB | ≤ 150 KB | ≤ 130 KB |
| CSS (gzip) | ≤ 60 KB | ≤ 60 KB | ≤ 55 KB |
| Fonts (subset, total) | ≤ 120 KB | ≤ 120 KB | ≤ 100 KB |
| Hero image-sequence frames (per scene) | ≤ 90 | ≤ 50 | ≤ 30 |

Rules: preload only current + next scene; unload far scenes; cap DPR for heavy media; test on low-end Android at "Slow 4G" + 4× CPU. Full per-scene budgets are in `GTN_STAGE_0_FOUNDATION_AND_DECISIONS_LOCK.md` §H.

### 10.2 Scroll honesty

- **No scroll hijacking.** Native scroll stays authoritative. Smoothing (Lenis) is optional, off by default, and never overrides input.
- Respect `scroll-behavior` and anchor navigation.
- Provide a **skip cinematic experience** link (jumps to functional content) at the very top, visible on focus.

### 10.3 Reduced motion

- Honor `prefers-reduced-motion: reduce` (auto) **and** provide a persistent user toggle.
- Reduced mode = static art-directed stills per chapter, gentle crossfades, no pin/scrub/parallax/loops. Story copy unchanged.
- Persist user choice (e.g., `localStorage`) with clear control.
- Provide an explicit **Pause/Resume motion** control (separate from the reduced-motion toggle) so visitors can stop cinematic motion without losing the page or their scroll position. Pausing freezes timelines/sequences in place; resuming continues from the current state.

### 10.4 Keyboard & screen reader

- All interactive elements are real `<a>`/`<button>`/`<input>` in logical DOM order.
- **Pinned scenes must not trap focus**; focus order follows document order, not visual pin order.
- Provide **visible focus states**.
- Each scene is a labelled `<section>` with a heading; decorative media `aria-hidden`; meaningful media has alt text.
- Scene 07 tracking form has labelled input, error messaging, and status announcements (`aria-live`).
- Provide a **transcript-like narrative alternative** (the seven headlines/supporting copy are always real text).
- Chapter progress indicator is navigable via keyboard and announces current chapter.

### 10.5 Visual accessibility

- WCAG 2.2 AA contrast for all text (use darker coral for small text on light).
- Do not rely on colour alone (cargo mark also has shape/label).
- Motion flashing avoided; no strobing.
- Text remains readable over media via controlled scrims/safe zones.

### 10.6 Layout stability

- Reserve space for media (aspect-ratio boxes) to prevent CLS.
- Use `font-display: swap` with metric-compatible fallbacks to minimize shift.
- Avoid late-injected overlays that reflow content.

### 10.7 Browser support

- Evergreen Chrome/Edge/Firefox/Safari (desktop + mobile), last ~2 versions.
- Graceful degradation: if ScrollTrigger/JS fails, the seven chapters render as clean static sections with all copy and CTAs.
- Test iOS Safari autoplay/scrub quirks and low-power mode.

---

## 11. Conversion & CTA Strategy

### 11.1 Principles

- **Task never waits for the film.** Track / Quote / Contact reachable from a persistent header/utility bar at all times (including during pinned scenes).
- **Primary actions are scarce and consistent:** **Track a shipment**, **Get a quote**, **Ship with us**.
- **Every scene has at most one primary CTA**, matched to its emotion.
- **Scene 07 is the conversion crescendo** but not the only path.

### 11.2 CTA map by scene

| Scene | Primary | Secondary | Intent |
|---|---|---|---|
| 01 | Ship with us | Track a shipment | Hero capture |
| 02 | (none / soft) | See how we handle shipments | Build trust |
| 03 | Per-mode: Explore sea/air/road | Get a quote | Mode interest → quote |
| 04 | Talk to a specialist | See customs & documentation | Reassure on complexity |
| 05 | Get a quote | Track a shipment | Momentum → action |
| 06 | (emotional pause, no CTA) | — | Let it land |
| 07 | Track shipment | Get a quote / Talk to us | Full conversion hub |

### 11.3 Persistent utility

- Sticky, minimal **utility bar**: Track · Quote · Contact (collapsible on mobile, never covering content).
- **Motion controls** (reduced-motion toggle + pause/resume) are always reachable, keyboard-operable, and never buried.
- **Contact/support** always one tap away.
- Footer repeats full nav + legal + support.

### 11.4 Form strategy

- **Tracking:** single input + submit; inline validation; clear "where do I find my number?" help; result/error states must not fabricate data. Backend integration in later stage **[TO BE CONFIRMED provider]**.
- **Quote:** progressive, short first step (route + mode + rough size) → details; save state; no fake instant pricing unless a real rate engine exists **[TO BE CONFIRMED]**.
- **Contact:** name, contact, message, preference; clear response expectation **[TO BE CONFIRMED]**.

### 11.5 Measurement (future)

- Define events: `cta_click`, `track_submit`, `quote_start`, `quote_submit`, `scene_complete` (chapter progression, non-invasive), `reduced_motion_toggle`. **Analytics must be consent-gated and lightweight**; scene tracking must not delay performance.

---

## 12. Homepage Content & DOM Outline (for later build)

```
<header> utility: Track · Quote · Contact · [reduced-motion toggle] · [pause/resume motion] · nav
<main>
  <section id="scene-01" aria-labelledby="s1-h"> … hero, H1, CTAs … <a skip-cinema>
  <section id="scene-02" …>
  <section id="scene-03" …>   (three freight cards link to service pages)
  <section id="scene-04" …>
  <section id="scene-05" …>
  <section id="scene-06" …>
  <section id="scene-07" …>   (tracking form + quote/contact CTAs)
</main>
<footer> navigation, legal, policies, support
```

- All seven headlines exist as real `<h1>/<h2>` text regardless of animation.
- Decorative media is `aria-hidden`; the story is legible without JS.
- Each scene deep-links (`#scene-xx`) and the progress indicator links to them.

---

## 13. Blueprint Risks & Open Questions (detailed register in Document C)

- **Cargo continuity** is the make-or-break craft risk (see §3). Needs a locked 3D model early.
- **Mobile scrub budget** vs cinematic ambition — must be enforced with the concrete provisional media budgets in §10.1 (and Foundation §H).
- **Backend tracking** is out of scope here; must not be faked.
- **Duty/tax responsibility** copy must be legally confirmed **[TO BE CONFIRMED]**.
- **Real photography availability** (facilities/fleet/people) affects Scenes 02, 04, 06.
- **Licensing** of GSAP plugins (if any beyond free core/ScrollTrigger), fonts and footage.

*End of Document B. See Document C for website architecture, navigation, implementation stages, verification and the decisions register.*
