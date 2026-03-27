# Verdant Arches Design System

## 1. Overview & Creative North Star

**Creative North Star: "The Rooted Curator"**



Verdant Arches is a design system that rejects the sterile, rigid grids of traditional SaaS platforms in favor of an editorial, organic layout inspired by nature and architectural arches. It prioritizes "human" geometry—leaf shapes, asymmetric blobs, and soft corner radii—to convey empathy and sustainable growth. The system breaks the "template" feel by using intentional overlapping elements and high-contrast typographic scales that feel more like a premium magazine than a web application.



## 2. Colors

The palette is rooted in earth tones: deep forest greens, rusted terracotta, and warm bone-whites.



* **Primary (Verdant):** `#476500` - Used for main actions and brand identity.

* **Secondary (Terra):** `#974726` - Used for highlights and emotional warmth.

* **The "No-Line" Rule:** Borders are strictly prohibited for layout sectioning. Distinction between sections must be achieved via background color shifts (e.g., transitioning from `surface` to `surface-container-low`) or large-scale shape changes.

* **Surface Hierarchy:** Use the `surface-container` tiers to create depth. A `surface-container-lowest` card on a `surface-container-low` background creates a soft, natural lift.

* **Signature Gradient:** For primary CTAs, use a linear gradient from `#476500` to `#5d7f13` (135deg) to add a subtle sense of light and vitality.



## 3. Typography

The system relies exclusively on **Plus Jakarta Sans**, utilizing its modern geometric construction to balance the organic shapes of the UI.



* **Display / Hero:** 3.75rem (60px) to 4.5rem (72px). Use heavy weights (Extrabold) with tight tracking and selective italics to emphasize key brand concepts.

* **Headline Scale:** 2.25rem (36px) and 1.875rem (30px) for section headers.

* **Body Text:** 1.125rem (18px) for readability, utilizing `leading-relaxed` to prevent visual density.

* **Functional Labels:** 0.75rem (12px) to 0.875rem (14px). Use uppercase and generous tracking (widest) for navigation and category labels.

* **Micro-Data:** 10px to 11px for legal and footer micro-copy, maintaining a high-end, precise feel.



## 4. Elevation & Depth

Elevation is expressed through tonal layering and light shadows rather than dark, heavy offsets.



* **Editorial Shadow:** `0 20px 40px rgba(27, 28, 25, 0.06)`. This shadow is extremely diffused and low-opacity, mimicking the way light hits a matte paper surface.

* **The Layering Principle:** Depth is achieved by "stacking" elements. For example, an "Impact Chip" (`surface-container-highest`) may overlap a "Hero Image" to create three-dimensional interest.

* **Organic Geometry:**

* **Leaf Shapes:** Cards should utilize alternating corner radii (e.g., `1.5rem 8rem 1.5rem 8rem`) to mimic botanical forms.

* **The Arch:** Large containers and hero visuals should use the "Arch" shape (`border-radius: 12rem 12rem 2.5rem 2.5rem`).



## 5. Components

* **Primary Buttons:** Fully pill-shaped (`rounded-full`) with the Signature Gradient. Interaction should involve a subtle scale effect (`scale-95` on active) rather than a color change.

* **Leaf Cards:** Containers with asymmetric rounding that house imagery and text. These cards should always use the "Editorial Shadow."

* **Floating Navigation:** A top bar with `backdrop-blur-md` and `bg-white/80` to keep the UI feeling light and integrated with the background.

* **Impact Indicators:** Use `organic-blob` shapes as background textures behind numerical data to soften the impact of hard metrics.

* **Input Fields:** Ghost-style inputs with no borders, relying on container backgrounds and `focus:ring-2` for state changes.



## 6. Do's and Don'ts

### Do:

* Use asymmetric layouts where one side is visually "heavier" than the other.

* Use `italic` styles for one word in every major headline to add a human touch.

* Allow images to break out of their containers using custom border radii.

* Embrace large-scale whitespace (`spacing: 3`) to create a sense of calm.



### Don't:

* **No 1px borders.** Use tonal shifts or shadows to define boundaries.

* **No sharp corners.** Every element, including images and inputs, must have a minimum `roundedness` of `1.5rem`.

* **No pure blacks.** Use `on-surface` (`#1b1c19`) for text to maintain a softer, more organic reading experience.

* **No standard grid alignment.** Offset secondary visuals (like chips or small photos) so they "leak" into the margins.