# GTN — Creative Discovery & Brand Direction

**Document:** A of 3 — Planning deliverable
**Project:** Global Transport Network (GTN)
**Stage:** Creative discovery & planning (pre-Stage-0 source of truth; consolidated into `GTN_STAGE_0_FOUNDATION_AND_DECISIONS_LOCK.md`)
**Status:** Draft for approval. No application code, assets or repository exist yet.

> This document defines the *why* and the *feel*. It does not invent company history, operational capabilities, certifications, coverage figures or credentials. Any factual claim about the business is marked **[TO BE CONFIRMED]** and must be supplied by GTN before implementation.

---

## 1. Project Vision

GTN should be experienced less like a website and more like a **short film you control with your scroll**. The visitor follows a single shipment from the open ocean to a doorstep, and in doing so understands — without reading a brochure — that GTN handles the whole journey: sea, air and road movement, documentation, customs coordination, visibility and final delivery.

The homepage is the brand's signature moment. It must:

- Feel **premium and cinematic**, not like a template with a shipping photo in the hero.
- Tell **one continuous story**, not a stack of unrelated feature sections.
- Convert curiosity into action through **clear, always-available business functionality** (track, quote, contact).
- Remain **fast, accessible and honest** on ordinary devices and slow networks.

**One-sentence vision:**
> *GTN turns the journey of a shipment into a cinematic experience that makes global logistics feel human, trustworthy and beautifully coordinated.*

---

## 2. Brand Positioning

### 2.1 Positioning territory

GTN is positioned as a **premium international courier and logistics partner** — the brand you choose when the shipment matters and the details are complex. The emotional territory is *calm confidence*, not aggressive logistics hype. Think of the composure of a great airline or a luxury goods house applied to freight.

| Dimension | What GTN is | What GTN is not |
|---|---|---|
| Tone | Assured, warm, precise | Loud, salesy, jargon-heavy |
| Visual | Cinematic realism, editorial restraint | Clip-art, stock-template collage, neon gradients |
| Promise | "We coordinate the whole journey" | "Cheapest / fastest guaranteed" (unverified) |
| Personality | A calm, expert guide | A faceless freight broker |
| Relationship | Human trust at both ends | Purely transactional |

### 2.2 Positioning statement (internal)

> For individuals and businesses who need to move something important across borders, **GTN** is the premium logistics partner that coordinates the entire journey — from port to doorstep — because GTN treats every shipment as a story with a real person waiting at the end.

### 2.3 Brand pillars

1. **Continuity** — one journey, one thread, one accountable partner.
2. **Craft** — obsession with the details that make a delivery succeed.
3. **Humanity** — real people handling real expectations at both ends.
4. **Clarity** — visibility and honest communication at every step.
5. **Reach** — a genuinely global point of view.

> Coverage, service guarantees, transit times, bond status, insurance and regulator registrations are **[TO BE CONFIRMED]** and must not be claimed until verified.

---

## 3. Audience Considerations

The cinematic homepage must serve several audiences simultaneously without excluding any.

### 3.1 Primary audiences

- **The individual sender** — moving personal effects, gifts, documents or a purchase. Motivated by trust, price clarity and "will it arrive safely?".
- **The small/mid business shipper** — recurring international shipping. Motivated by reliability, documentation support, tracking and predictable cost.
- **The operations buyer / procurement lead** — evaluating a logistics partner. Motivated by capability breadth (sea/air/road, customs), responsiveness and professionalism.

### 3.2 Audience needs vs. how the experience answers them

| Need | Where the experience answers it |
|---|---|
| "Can I trust them with something important?" | Human photography, calm craft, delivery moment (Scene 06) |
| "Do they cover my route / mode?" | Sea, air, road triptych (Scene 03), global route (Scene 05) |
| "Will customs be a nightmare?" | Documentation & customs chapter (Scene 04) |
| "Can I see where my parcel is?" | Live tracking entry (Scene 07), tracking page |
| "What will it cost?" | Quote CTA present throughout + dedicated quote page |
| "Who do I talk to?" | Persistent contact/assistance affordance |

### 3.3 Audience realities to respect

- Many visitors arrive **task-first** ("track", "quote"), not to admire the film. The cinematic layer must never block the task.
- Many are on **mid-range phones** and imperfect connections.
- Some visitors use **screen readers, keyboards, or reduced-motion** settings and must receive an equivalent, dignified experience.
- International audiences imply **multiple languages/time zones** eventually — structure content to allow i18n later.

---

## 4. Creative Direction

### 4.1 The core direction

**Cinematic Realism + Premium 3D + Real Human Photography + Editorial Motion Design.**

These four ingredients have specific jobs and must not compete for the same moment:

- **Cinematic realism** (photography and filmed/render-matched environments) establishes *credibility and atmosphere*.
- **Premium 3D** (or cinema-grade pre-rendered 3D) provides *the impossible continuous moves* — a container lifting, opening, transforming — that cannot be filmed cleanly.
- **Real human photography** grounds the film in *emotion and trust*, especially at inspection and handover.
- **Editorial motion design** (typography, route lines, data) gives the experience *intelligence and rhythm*, and makes it legible.

### 4.2 Rules of the look

- **Photographic realism over illustration.** No cartoon vehicles, no flat vector "logistics" icons in the cinematic layer.
- **Restraint in colour.** A tight palette (see §5) with one warm signal accent. No rainbow gradients, no glassy neon.
- **Light is the story.** Dawn ocean, cool warehouse fluorescents, golden-hour delivery. Lighting communicates chapter and mood.
- **Motion has meaning.** Every movement either advances the cargo, changes scale/perspective, or reveals information. No decorative floaty loops.
- **Typography is a character.** Headlines are large, confident and editorial; they enter and exit on the beat of the scene.
- **Negative space is premium.** Let frames breathe; do not fill every pixel.

### 4.3 Anti-references (explicitly avoid)

- Generic courier templates: full-bleed truck photo + three icon cards + "Get a quote" button.
- Endless scroll-triggered fade-ins on every element.
- Parallax-on-everything that causes motion sickness.
- Meaningless 3D blobs, floating cubes, or generic "globe spinning" with no narrative tie.
- Auto-playing audio.
- Scroll hijacking that fights the user's input.

---

## 5. Visual Identity Recommendations

> These are *recommendations for the creative build*, not final brand assets. Trademark clearance, licensing and final selection are **[TO BE CONFIRMED]**.

### 5.1 Colour system

A restrained, filmic palette that reads premium on screen and in print.

| Token | Name | Suggested value | Role |
|---|---|---|---|
| `--gtn-abyss` | Abyss Navy | `#0B1B2B` | Primary dark, ocean night, text on light |
| `--gtn-deep` | Deep Harbour | `#12314A` | Secondary dark, panels |
| `--gtn-horizon` | Horizon Teal | `#2E7C8C` | Cool accent, route lines, data |
| `--gtn-sand` | Paper Sand | `#F3EEE4` | Warm light background, editorial sections |
| `--gtn-steel` | Brushed Steel | `#9AA7B0` | Muted UI, dividers |
| `--gtn-signal` | Signal Coral | `#E4573D` | The single warm accent — CTA, the cargo mark, key data |
| `--gtn-white` | Warm White | `#FBFAF7` | Light text on dark |

**Usage discipline:** ~80% neutrals (navy/sand/steel), ~15% teal, ~5% coral. Coral is reserved for *the cargo thread and primary actions* so it retains meaning.

### 5.2 The cargo continuity colour

The hero cargo uses **Signal Coral** as its identifying colour across every chapter (container livery accent → package seal → delivery box mark). This is the visual "red thread" that lets the audience track the same object through wildly different scenes. See Document B §3.

### 5.3 Typography

- **Display:** a high-contrast or transitional **serif** for editorial headlines (e.g., a licensed serif like *Canela / GT Sectra / Editorial New*, or an open alternative such as *Fraunces* or *Newsreader*). Serif signals premium, editorial, human.
- **Interface / body:** a neutral **grotesque sans** with excellent screen legibility (e.g., *Inter*, *Söhne*, *Suisse Int'l*). Sans signals clarity and operational precision.
- **Numerals / tracking data:** tabular figures; monospaced only for reference/tracking codes.
- **Scale:** fluid, responsive type with `clamp()`; generous line-height for body, tight for display.
- All fonts must be **licensed or open-source with clear web rights**, self-hosted, subset and `font-display: swap`.

**[TO BE CONFIRMED]:** final licensed typefaces and weights.

### 5.4 Logo & brand mark

- Recommend a **wordmark** ("GTN" / "Global Transport Network") with a compact **orbit/thread monogram** that can double as the cargo seal.
- The mark should work as: full lockup, monogram, and a tiny seal that appears on the parcel label.
- Provide light/dark and single-colour variants; SVG only.

### 5.5 Imagery direction (summary — detail in §7)

- Real, editorial, cinematic photography. Natural light, authentic environments, diverse people.
- Cool/cinematic grade for transport environments; warm grade for human/delivery moments.
- Consistent grain and contrast treatment to unify photography and 3D footage.

### 5.6 Motion identity

A short "motion grammar" used everywhere:

- **Easing:** calm inertia — long ease-outs, minimal bounce. Nothing cartoonish.
- **Direction:** cargo generally travels *forward and toward the viewer* (progress metaphor).
- **Timing:** slow, confident scene beats (600–1200ms UI transitions; scroll-linked motion is continuous, not stepped).
- **Type motion:** editorial reveals (mask/wipe, line-by-line rise), never random letter bounces.
- **Transition device:** "match-cut through the cargo mark" — the coral seal becomes the wipe/portal between scenes.

---

## 6. Storytelling Principles

1. **One protagonist.** The cargo (container → package → parcel) is the through-line. Everything else supports its journey.
2. **Scroll is time, not pages.** Scrolling advances a single continuous story; sections are chapters, not slides.
3. **Show the handoffs.** Logistics is a chain of human and mechanical handoffs — each chapter should show *who takes responsibility next*.
4. **Earn each headline.** Headlines land at the emotional peak of a scene, not on a timer.
5. **Reversibility is respect.** Scrolling back must feel like rewinding the film, cleanly and without broken state.
6. **Never trap the visitor.** At any moment, track / quote / contact must be reachable in one action.
7. **Honesty over hype.** No invented claims; describe coordination and care, not unverifiable superlatives.
8. **The ending is a door, not a wall.** Scene 07 resolves into real, usable tools.

---

## 7. Human Photography Direction

Real human photography carries the trust load. It must look **documentary-authentic**, not stock-cheesy.

### 7.1 Subjects & moments

- **Warehouse operator** inspecting and scanning a parcel (Scene 02).
- **Customs / documentation specialist** at a desk with paperwork and screens (Scene 04).
- **Port / ramp crews** coordinating containers and aircraft (Scenes 01, 03, 05).
- **Local courier** carrying the parcel to a door (Scene 06).
- **Recipient** reacting at handover — genuine, unposed warmth (Scene 06).

### 7.2 Art direction rules

- **Casting:** diverse ages, genders and ethnicities reflecting a global customer base. Real logistics workers where possible.
- **Wardrobe:** authentic workwear / unbranded or GTN-branded where consistent; avoid generic stock suits.
- **Lighting:** available/natural where possible; motivated practical light in interiors; golden hour for delivery.
- **Composition:** leave negative space for headlines and UI; shoot both wide (environment) and tight (hands, faces, details).
- **Hands and detail shots are gold** — they read as real and avoid AI/stock uncanny faces.
- **Grade:** unify with a filmic LUT (slight lift, controlled highlights, consistent saturation). Cool for environments, warm for humans.
- **No fabricated uniforms or fake facility signage** that implies capabilities GTN doesn't have **[TO BE CONFIRMED]**.

### 7.3 Deliverable formats

- Stills: 3:2 and 4:5 crops; high-res masters; web-optimized AVIF/WebP.
- Optional short clips for subtle "living photograph" moments (2–4s loops, muted, reduced-motion safe).
- Model/property releases and usage rights **[TO BE CONFIRMED]**.

---

## 8. Brand Messaging Recommendations

### 8.1 Voice

- **Calm, precise, human.** Short sentences. Concrete verbs. No logistics clichés ("seamless solutions", "end-to-end synergy").
- Speak to the *person waiting*, not just the pallet.

### 8.2 Core narrative copy (fixed anchors from the brief)

- **Hero:** "Your World. Connected." / "We move what matters, wherever life takes it."
- **Scene 02:** "Every shipment has a destination. Every detail matters."
- **Scene 05:** "From departure to destination, we keep things moving."
- **Scene 06:** "The destination was never just a place. It was someone's expectation."
- **Scene 07:** "Where is your shipment?"

### 8.3 Supporting messaging themes (for services/pages)

- **Continuity:** "One partner, the whole journey."
- **Care:** "Handled like it's going to someone you love."
- **Clarity:** "Know where it is, and what happens next."
- **Reach:** "Local care, global coordination."
- **Documentation:** "The paperwork, handled with the parcel."

### 8.4 CTA language

- Primary: **Ship with us**, **Get a quote**, **Track a shipment**.
- Support: **Talk to a specialist**, **See how it works**.
- Avoid: "Submit", "Click here", "Learn more" as primary actions.

### 8.5 Claims discipline

- Do **not** state guaranteed transit times, prices, coverage, insurance, duty payment responsibility or certifications unless verified.
- Use qualitative, defensible language ("we coordinate customs documentation") over absolute promises ("we handle all customs").
- Provide the **Stage 0 Business Fact Register** (Foundation §D, mirrored in Document C §7) for all business facts. Nothing is published as fact until moved to `CONFIRMED`.

---

## 9. Accessibility & Inclusivity as Brand Values

Premium includes everyone:

- Cinematic layer has a **full reduced-motion alternative** that preserves the story with stills and simple transitions.
- Motion is controllable: an explicit **Pause/Resume motion** control sits alongside `prefers-reduced-motion` and the **persistent reduced-motion toggle**. Pausing freezes cinematic motion in place without losing scroll position. No autoplaying audio.
- Text maintains **WCAG 2.2 AA** contrast; the coral accent is used for large text/UI only where contrast passes, with darker variants for small text.
- Photography includes **alt text** describing meaning, not just objects.
- The experience is fully **keyboard operable**; scroll-linked scenes never trap focus.

---

## 10. What This Document Deliberately Does Not Decide

These require GTN input before design is finalised (authoritative list in `GTN_STAGE_0_FOUNDATION_AND_DECISIONS_LOCK.md` §D, mirrored in Document C §7):

1. Actual service coverage, transit expectations and SLAs.
2. Real pricing model and whether the quote tool is instant or request-based.
3. Which duties/taxes/charges GTN pays vs. the customer, per lane.
4. Regulatory registrations, insurance and liability terms.
5. Final brand name usage, trademark status and licensed fonts.
6. Real facility, fleet and team photography availability.
7. Target markets/languages for launch.

---

## 11. Creative Direction Summary

> **GTN is a calm, premium guide through the most important journeys.** The site feels like a beautifully shot short film about one parcel's passage across the world — built on cinematic realism, restrained premium 3D, honest human photography and editorial typography — and it never forgets that behind the film is a person who needs to track, quote and ship *right now*.

*End of Document A. See Document B for the scene-by-scene homepage blueprint and Document C for the website architecture and implementation roadmap.*
