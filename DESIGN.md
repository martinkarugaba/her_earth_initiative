# Design System Strategy: The Editorial Tapestry

## 1. Overview & Creative North Star
The **Creative North Star** for this design system is **"The Living Archive."** We are moving away from the rigid, modular grids of standard SaaS platforms and toward a high-end editorial experience that feels curated, human, and deeply intentional.

This system leverages the tactile nature of a premium magazine—think heavy paper stocks, organic silhouettes, and layered storytelling. By utilizing intentional asymmetry, overlapping containers, and leaf-like organic shapes, we create a visual rhythm that mirrors natural growth. Every element should feel like it has been "placed" rather than "slotted," breaking the standard template look through sophisticated tonal depth and fluid geometry.

## 2. Colors: Tonal Earth & Atmosphere
Our palette uses deep forest greens (`primary`), warm terracottas (`secondary`), and sand tones (`surface`) to evoke a sense of grounded empathy.

* **The "No-Line" Rule:** 1px solid borders are strictly prohibited for defining sections. Use background color shifts to indicate transitions. For example, a `surface-container-low` (#f5f4ef) section should sit directly against a `background` (#faf9f4) to create a soft, seamless boundary.
* **Surface Hierarchy & Nesting:** Treat the UI as physical layers of fine paper.
* **Layer 0:** `background` (#faf9f4) - The base canvas.
* **Layer 1:** `surface-container-low` (#f5f4ef) - Large foundational sections.
* **Layer 2:** `surface-container-highest` (#e3e3de) - Focused editorial cards or inset content.
* **The Glass & Gradient Rule:** For floating elements or top-level navigation, use Glassmorphism. Apply `surface` with 80% opacity and a `20px` backdrop-blur to allow the rich background tones to bleed through.
* **Signature Textures:** Use subtle linear gradients for main CTAs, transitioning from `primary` (#476500) to `primary-container` (#5d7f13) at a 135-degree angle. This provides a "soulful" lift that flat color lacks.

## 3. Typography: The Editorial Voice
We use **Plus Jakarta Sans** exclusively. Its clean, geometric nature provides a modern counterpoint to our organic shapes.

* **Display (Impact):** Use `display-lg` (3.5rem) for hero statements. Tighten letter-spacing to -0.02em to create an authoritative, editorial feel. Use `primary` for key verbs to highlight growth.
* **Headlines (Narrative):** `headline-md` (1.75rem) should be used for section titles. Ensure generous line-height (1.4) to maintain breathing room.
* **Body (Context):** `body-lg` (1rem) is our workhorse. Use `on-surface-variant` (#444939) for secondary descriptions to reduce visual noise and increase the "premium" feel.
* **Labels (Metadata):** `label-md` (0.75rem) in all-caps with 0.05em tracking for eyebrow text (e.g., "COMMUNITY SUPPORT").

## 4. Elevation & Depth: Tonal Layering
Depth is achieved through **Tonal Layering** rather than structural lines.

* **The Layering Principle:** Instead of shadows, stack surfaces. Place a `surface-container-lowest` (#ffffff) card on a `surface-container-low` (#f5f4ef) background. This creates a "soft lift" that feels natural and light.
* **Ambient Shadows:** Where a floating effect is required (e.g., a primary CTA or a featured leaf-shape image), use an ultra-diffused shadow: `box-shadow: 0 20px 40px rgba(27, 28, 25, 0.06);`. The shadow must be a tinted version of `on-surface` (#1b1c19), never pure black.
* **The "Ghost Border" Fallback:** If a border is required for accessibility in input fields, use `outline-variant` (#c4c9b4) at 20% opacity. 100% opaque borders are forbidden.
* **Organic Silhouettes:** Hero imagery and featured cards should utilize the `xl` (3rem) or `full` (9999px) roundedness scale on alternating corners to create "leaf" or "semi-circle" shapes, mimicking the reference image’s fluid aesthetic.

## 5. Components: Fluid & Purposeful

### Buttons & CTAs
* **Primary:** Pill-shaped (`full` roundedness), `primary` background, `on-primary` text. Use the "Signature Texture" gradient for a high-end finish.
* **Secondary:** Pill-shaped, `secondary` (#974726) background. Reserved for urgent or high-impact social actions (e.g., "Donate").
* **Tertiary/Ghost:** No background, `primary` text with a small trailing icon. For "Read More" or "View All" actions.

### Editorial Cards
* **The Layered Card:** Cards should feature overlapping elements. For example, an image container with a `top-left-xl` and `bottom-right-xl` radius, with a smaller impact metric chip (`surface-container-highest`) overlapping its bottom edge.
* **No Dividers:** Forbid the use of line dividers. Use `Spacing Scale 8` (2.75rem) to separate content blocks within cards.

### Impact Metrics & Chips
* **Growth Chips:** Small semi-circle containers using `primary-fixed` (#c8f17a) with `on-primary-fixed` (#131f00) text for high-visibility stats.
* **Leaf Containers:** Use for icons. A square container with `top-right` and `bottom-left` set to `md` (1.5rem) and the other corners set to `sm` (0.5rem).

### Input Fields
* **Soft Inputs:** Background set to `surface-container-lowest` (#ffffff) with a `DEFAULT` (1rem) corner radius. Use `label-md` for floating labels in `on-surface-variant`.

## 6. Do’s and Don’ts

### Do:
* **Do** embrace asymmetry. Overlap an image slightly over a text block to create a sense of depth.
* **Do** use the `spacing-12` (4rem) and `spacing-16` (5.5rem) values for section margins to ensure the layout "breathes."
* **Do** use organic masking for images—circles, semi-circles, and "leaf" shapes are the core of this identity.

### Don't:
* **Don't** use 1px solid borders or high-contrast dividers.
* **Don't** use standard "drop shadows" with high opacity or small blur radii.
* **Don't** align everything to a rigid vertical axis; allow elements to "float" and overlap slightly to maintain the editorial feel.
* **Don't** use pure black (#000000). Use `on-surface` (#1b1c19) for all "black" text to maintain tonal warmth.