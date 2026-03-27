# Tidal Arches Design System (Alternative Palette)

## 1. Overview & Creative North Star

**Creative North Star: "The Ocean Steward"**

Tidal Arches is an alternative palette for the Blessed Pillars Foundation design system. It shifts the visual identity from forest greens and terracotta to **deep ocean teals and warm amber golds**. The same organic shapes, editorial layouts, and typographic conventions apply — only the color language changes. This palette evokes trust, depth, and a sense of oceanic calm while retaining the warmth and empathetic quality of the brand.

**How this differs from DESIGN.md (Verdant Arches):**

| Property | DESIGN.md (Verdant) | DESIGN2.md (Tidal) |
|---|---|---|
| **Primary** | Forest Green `#476500` | Deep Teal `#006D5B` |
| **Secondary** | Terracotta `#974726` | Warm Amber `#8B6914` |
| **Tertiary** | Warm Brown `#655b44` | Dusty Mauve `#6B5778` |
| **Mood** | Earthy, botanical | Oceanic, refined |
| **Gradient** | Green → Lime | Teal → Emerald |

---

## 2. Color Palette

The palette draws from ocean depths and sun-warmed sand: deep teals, rich ambers, and cool cream-whites.

### Primary Tokens (Deep Teal)

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#006D5B` | Main actions, brand identity, headlines |
| `on-primary` | `#ffffff` | Text/icons on primary backgrounds |
| `primary-container` | `#1E8C77` | Featured cards, prominent sections |
| `on-primary-container` | `#E8FFF8` | Text/icons on primary-container |
| `primary-fixed` | `#7AF1DA` | Subtle tinted backgrounds, chips, badges |
| `on-primary-fixed` | `#002019` | Text on primary-fixed surfaces |
| `primary-fixed-dim` | `#52D4BD` | Muted accent, icon backgrounds |
| `on-primary-fixed-variant` | `#004D40` | Secondary text on primary-fixed |
| `inverse-primary` | `#52D4BD` | Primary on dark backgrounds |

### Secondary Tokens (Warm Amber)

| Token | Hex | Usage |
|---|---|---|
| `secondary` | `#8B6914` | Emotional warmth, highlights, arch-shaped cards |
| `on-secondary` | `#ffffff` | Text on secondary backgrounds |
| `secondary-container` | `#C49A3C` | Badges, accent containers |
| `on-secondary-container` | `#5A4200` | Text on secondary-container |
| `secondary-fixed` | `#FFEAB4` | Soft tinted backgrounds, stat chips |
| `on-secondary-fixed` | `#2B1D00` | Text on secondary-fixed |
| `secondary-fixed-dim` | `#E6C96E` | Muted gold tint |
| `on-secondary-fixed-variant` | `#6B5000` | Secondary text on secondary-fixed |

### Tertiary Tokens (Dusty Mauve)

| Token | Hex | Usage |
|---|---|---|
| `tertiary` | `#6B5778` | Subtle accents, gradient components |
| `on-tertiary` | `#ffffff` | Text on tertiary |
| `tertiary-container` | `#856E93` | Icon backgrounds, value card badges |
| `on-tertiary-container` | `#FFF7FF` | Text on tertiary-container |
| `tertiary-fixed` | `#EDDCF8` | Warm backgrounds, icon chips |
| `on-tertiary-fixed` | `#1E0E2C` | Text on tertiary-fixed |
| `tertiary-fixed-dim` | `#D0BFD9` | Muted mauve accent |
| `on-tertiary-fixed-variant` | `#524060` | Secondary text on tertiary-fixed |

### Surface Hierarchy

The surface system shifts from warm bone-whites to cool cream-blues for a more oceanic undertone.

| Token | Hex | Usage |
|---|---|---|
| `background` / `surface` | `#F6FAFA` | Page background |
| `surface-bright` | `#F6FAFA` | Brightest surface |
| `surface-dim` | `#D6DADA` | Dimmed surface |
| `surface-container-lowest` | `#FFFFFF` | Cards, inputs, elevated content |
| `surface-container-low` | `#F0F4F3` | Section backgrounds |
| `surface-container` | `#EAEFEE` | Mid-level containers, footer |
| `surface-container-high` | `#E4E9E8` | Organic blobs, hover targets |
| `surface-container-highest` | `#DEE3E2` | Overlapping chips, impact indicators |
| `on-surface` | `#191C1B` | Primary text (never use pure `#000`) |
| `on-surface-variant` | `#3F4946` | Secondary/body text |
| `surface-tint` | `#006D5B` | Tint overlay |
| `surface-variant` | `#DBE5E1` | Variant surface |

### Utility Colors

| Token | Hex | Usage |
|---|---|---|
| `error` | `#BA1A1A` | Emergency/crisis elements |
| `on-error` | `#ffffff` | Text on error |
| `error-container` | `#FFDAD6` | Error backgrounds |
| `on-error-container` | `#93000A` | Text on error-container |
| `outline` | `#6F7976` | Structural outlines (use sparingly) |
| `outline-variant` | `#BFC9C5` | Subtle dividers |
| `inverse-surface` | `#2E3130` | Dark cards (Emergency Relief) |
| `inverse-on-surface` | `#EFF1F0` | Text on inverse-surface |

### Color Rules

- **No-Line Rule:** Same as Verdant — use tonal surface shifts, never borders, to separate sections.
- **Signature Gradient:** `linear-gradient(135deg, #006D5B 0%, #1E8C77 100%)` — teal to bright emerald.
- **Selection Colors:** `primary-fixed` (`#7AF1DA`) background with `on-primary-fixed` (`#002019`) text.
- **No pure blacks.** Always use `on-surface` (`#191C1B`).
- **Editorial Shadow (Tidal):** `0 20px 40px rgba(25, 28, 27, 0.06)` — slightly cooler than Verdant.

---

## 3. Typography

Identical to DESIGN.md. Uses **Plus Jakarta Sans** exclusively.

| Role | Size | Weight | Tracking |
|---|---|---|---|
| **Display / Hero** | `text-5xl` to `text-7xl` | Extrabold (800) | `tracking-tight` |
| **Headline H2** | `text-3xl` to `text-5xl` | Extrabold (800) | Default |
| **Headline H3** | `text-2xl` to `text-4xl` | Bold / Black | Default |
| **Subtitle** | `text-xl` | Bold (700) | Default |
| **Body** | `text-lg` to `text-xl` | Regular (400) | Default |
| **Label** | `text-xs` | Bold (700) | `tracking-widest` + `uppercase` |
| **Micro** | `text-[10px]` to `text-[11px]` | Bold (700) | `tracking-widest` + `uppercase` |

Same rules apply: italic accent on one word per headline, `leading-relaxed` for body, `leading-[1.1]` for hero.

---

## 4. Elevation & Depth

Same as DESIGN.md — editorial shadow, layering principle, and decorative blurs. Only the blur blob color changes:

```html
<!-- Verdant: bg-secondary-fixed (peach) -->
<!-- Tidal:   bg-secondary-fixed (warm gold) -->
<div class="absolute -top-12 -right-12 w-64 h-64 bg-secondary-fixed rounded-full mix-blend-multiply blur-3xl opacity-30" />
```

---

## 5. Organic Geometry

Identical to DESIGN.md — leaf shapes, arches, blobs, same CSS, same rules. No changes needed since shapes are color-independent.

---

## 6. Spacing & Layout

Identical to DESIGN.md — same containers, grid patterns, and asymmetric rules.

---

## 7. Components

Same component structure as DESIGN.md. The only changes are color token references:

### Navbar
- Logo: `text-2xl font-bold tracking-tighter text-primary` (now teal instead of green)
- Nav links hover: `hover:text-primary` (teal)
- Donate button: `signature-gradient` (teal → emerald)

### Cards
Same card types. Background token names stay the same, but hex values change per the palette above.

### Footer
- Logo text: `text-primary` (teal)
- Link hover: `hover:text-primary` (teal)
- Newsletter button: `bg-primary` (teal)

---

## 8. Iconography

Identical to DESIGN.md — same Material Symbols config, same icon container sizes.

---

## 9. Section Patterns

Identical to DESIGN.md — same layouts and structures.

---

## 10. Animation & Interaction

Identical to DESIGN.md — same effects and classes.

---

## 11. How to Switch Between Palettes

To switch from Verdant (DESIGN.md) to Tidal (DESIGN2.md), update `globals.css` color variables:

```css
/* Verdant → Tidal key changes */
--primary:           #476500 → #006D5B;
--primary-container:  #5d7f13 → #1E8C77;
--primary-fixed:      #c8f17a → #7AF1DA;
--secondary:          #974726 → #8B6914;
--secondary-container: #ff9971 → #C49A3C;
--secondary-fixed:    #ffdbce → #FFEAB4;
--tertiary:           #655b44 → #6B5778;
--background:         #faf9f4 → #F6FAFA;
--on-surface:         #1b1c19 → #191C1B;
--on-surface-variant:  #444939 → #3F4946;
```

Also update `.signature-gradient`:
```css
.signature-gradient {
  background: linear-gradient(135deg, #006D5B 0%, #1E8C77 100%);
}
```

---

## 12. Do's and Don'ts

Same as DESIGN.md. All structural and interaction rules apply regardless of palette.
