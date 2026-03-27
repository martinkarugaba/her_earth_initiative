# Design System Strategy: The Architectural Organicist

## 1. Overview & Creative North Star
This design system is built upon the North Star of **"The Resilient Canopy."** It rejects the sterile, boxy constraints of traditional corporate NGO layouts in favor of a "woven" visual rhythm that reflects the interconnectedness of Western Uganda’s ecosystem.

The aesthetic—**Architectural Organicism**—combines the structural strength of a pillar with the fluid, protective overhead of a forest canopy. We achieve this through "The Arched Mask" technique: using semi-circular and arched containers (`ROUND_FULL`) to frame imagery and content, creating a sense of shelter and upward growth. Layouts should feel intentional and asymmetric, moving away from standard grids to embrace a layered, editorial flow where elements breathe and overlap.

## 2. Color & Tonal Depth
The palette transitions from the damp, shaded depths of the forest floor to the sun-drenched resilience of the Ugandan earth.

* **Primary Stewardship:** Use `primary_container` (#003925) for high-impact brand moments. It provides the "authoritative" weight required for a foundation.
* **Vibrant Growth:** Use `secondary` (#496803) and its variants to highlight environmental vitality and active climate projects.
* **The Drought/Sun Accent:** `tertiary_container` (#5b1c00) and `tertiary_fixed` (#ffdbce) are reserved for critical calls to action (CTAs) and "Urgency" elements, symbolizing the terracotta soil and the sun's heat.

### The "No-Line" Rule
To maintain an organic, premium feel, **1px solid borders are strictly prohibited** for sectioning or containment. Boundaries must be defined solely through background color shifts.
* Place a `surface_container_low` section directly against a `surface` background to create a soft, natural break.
* Use `surface_variant` for subtle structural separation without the harshness of a line.

### Glass & Gradient Soul
Standard flat fills can feel "dead." For hero sections or primary CTAs, utilize a subtle linear gradient transitioning from `primary` (#002114) to `primary_container` (#003925) at a 145-degree angle. For floating navigation or over-image cards, apply a **Backdrop Blur (12px - 20px)** using `surface` at 80% opacity to create a "Frosted Sand" effect.

## 3. Typography: Editorial Authority
We utilize **Plus Jakarta Sans** as a singular, versatile voice. Its geometric yet warm curves mirror our "Arched" shape language.

* **Display & Headline:** Use `display-lg` and `headline-lg` with tighter letter-spacing (-0.02em) to create an authoritative, editorial "masthead" feel. Headlines should often be "over-sized" to challenge the grid.
* **Body Copy:** Maintain high readability using `body-lg` (1rem). Ensure a line height of 1.6 to allow the "botanical elegance" of the typeface to breathe.
* **Labels:** Use `label-md` in All Caps with +0.05em tracking for metadata or "Climate Action" categories, creating a sophisticated contrast against the fluid headlines.

## 4. Elevation & The Layering Principle
We do not use shadows to imply "height"; we use **Tonal Layering** to imply "depth."

* **The Stack:** Treat the UI as layers of fine Ugandan bark cloth. A `surface_container_lowest` card should sit atop a `surface_container_low` section. This creates a soft, natural lift.
* **Ambient Shadows:** If a floating element (like a FAB or Modal) requires separation, use a shadow with a 24px-32px blur at 6% opacity, tinted with `primary` (#002114). Never use pure black or grey.
* **The Ghost Border:** For input fields or accessibility-critical boundaries, use the `outline_variant` token at 15% opacity. It should be felt, not seen.

## 5. Components & Signature Shapes

### Shapes & Masking
Every primary image or hero container must utilize the **Arched Mask**. This is achieved by applying `ROUND_FULL` to the top two corners of a container while keeping the bottom corners sharp, or by using a full semi-circle mask for "Pillar" style vertical imagery.

### Buttons: The "Pillar" Style
* **Primary:** High-contrast `primary` background with `on_primary` text. Shape: `full` (pill-shaped). No borders.
* **Secondary:** `surface_container_high` background. This feels like a soft stone "pillar" resting on the sand.
* **Tertiary (Action):** `tertiary_container` (Terracotta) for urgent climate appeals.

### Cards: The "Woven" Layout
* Forbid the use of divider lines.
* Separate content using `spacing-8` (2.75rem) or by nesting a `surface_container_highest` header inside a `surface_container` body.
* Imagery within cards must use a `DEFAULT` (1rem) corner radius to maintain the organicist feel.

### Inputs & Fields
* **Background:** `surface_container_low`.
* **Focus State:** A 2px "Ghost Border" using `secondary` at 40% opacity.
* **Shape:** `md` (1.5rem) to balance the extreme roundness of buttons.

### Chips: The "Seed"
* Use `secondary_container` for selection chips. They should look like small, vibrant seeds of information. Shape: `full`.

## 6. Do's and Don'ts

### Do
* **Do** overlap elements. Let a photo arched at the top bleed into the section above it.
* **Do** use asymmetrical margins. A 1/3 vs 2/3 layout creates a more "editorial" and less "corporate" feel.
* **Do** use the Spacing Scale (12, 16, 20) for massive amounts of negative space between sections to signal transparency and "breathing room."

### Don't
* **Don't** use 100% black (#000000) for text. Use `on_surface` (#1a1c19) to maintain the soft sand atmosphere.
* **Don't** use sharp 90-degree corners for primary containers. It violates the "Resilient Canopy" North Star.
* **Don't** use standard "Drop Shadows." They create a "cheap" digital feel. Stick to tonal layering.
* **Don't** use icons that are too thin. Use "Bold" or "Filled" icons to match the "Pillar" strength of the brand.