---
name: Mindful Action System
colors:
  surface: '#fff8f2'
  surface-dim: '#dfd9d3'
  surface-bright: '#fff8f2'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f9f2ec'
  surface-container: '#f3ede7'
  surface-container-high: '#ede7e1'
  surface-container-highest: '#e8e1db'
  on-surface: '#1d1b18'
  on-surface-variant: '#404943'
  inverse-surface: '#33302c'
  inverse-on-surface: '#f6f0ea'
  outline: '#707973'
  outline-variant: '#bfc9c1'
  surface-tint: '#2c694e'
  primary: '#0f5238'
  on-primary: '#ffffff'
  primary-container: '#2d6a4f'
  on-primary-container: '#a8e7c5'
  inverse-primary: '#95d4b3'
  secondary: '#a03b56'
  on-secondary: '#ffffff'
  secondary-container: '#ff85a1'
  on-secondary-container: '#781b38'
  tertiary: '#004c6e'
  on-tertiary: '#ffffff'
  tertiary-container: '#006590'
  on-tertiary-container: '#b4deff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b1f0ce'
  primary-fixed-dim: '#95d4b3'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#0e5138'
  secondary-fixed: '#ffd9df'
  secondary-fixed-dim: '#ffb1c0'
  on-secondary-fixed: '#3f0016'
  on-secondary-fixed-variant: '#81233f'
  tertiary-fixed: '#c8e6ff'
  tertiary-fixed-dim: '#87ceff'
  on-tertiary-fixed: '#001e2e'
  on-tertiary-fixed-variant: '#004c6d'
  background: '#fff8f2'
  on-background: '#1d1b18'
  surface-variant: '#e8e1db'
typography:
  display:
    fontFamily: Quicksand
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Quicksand
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Quicksand
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Quicksand
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Nunito Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Nunito Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Nunito Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Nunito Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
  container-max: 1200px
  gutter: 20px
---

## Brand & Style

The design system is built to evoke a sense of gentle encouragement, mindfulness, and human warmth. It centers on the concept of "micro-kindness"—small, achievable actions that ripple outward. The target audience includes individuals seeking emotional wellness, families wanting deeper connections, and teams looking to foster a positive culture.

The design style is **Tactile Minimalism**. It combines the cleanliness of modern digital interfaces with the physical, sensory appeal of high-quality stationery. Key characteristics include:
- **Paper-like Depth:** Using subtle textures and soft layering to mimic physical card decks.
- **Organic Flow:** Backgrounds feature soft, blob-like shapes that break the rigidity of the grid.
- **Approachable Sophistication:** A balance between "friendly/playful" and "mindful/intentional" to ensure the product feels like a serious tool for personal growth, not just a toy.

## Colors

The palette is category-driven, using color as a functional signifier for different types of "deeds."

- **Nature (Primary):** `#2D6A4F` (Soft Emerald). Used for self-care and grounding actions.
- **Connections:** `#FF85A1` (Gentle Rose). Used for family, friends, and intimate bonds.
- **Community:** `#4EA8DE` (Calm Sky Blue). Used for altruism and interactions with strangers.
- **Work/Productivity:** `#FFB703` (Warm Sunny Yellow). Used for focus and professional growth.
- **Base:** `#FFFDF9` (Cream). The foundation of the UI, providing a warm, non-clinical feel.
- **Text/Ink:** `#403D39`. A soft charcoal instead of pure black to maintain the organic, printed-on-paper aesthetic.

## Typography

The typography uses rounded terminals to reinforce friendliness. **Quicksand** provides a rhythmic, geometric warmth for headings, while **Nunito Sans** offers high legibility for body descriptions and instructions.

In Vietnamese, ensure that diacritics are properly spaced and do not clash with tight line heights. The `display` and `headline` roles should use "Sentence case" to feel more conversational and less like "shouting" corporate commands.

## Layout & Spacing

The layout philosophy is **Card-Centric**. The primary interaction happens within defined containers that mimic physical cards.

- **Grid:** A 12-column grid for desktop, a 4-column grid for mobile.
- **Margins:** Generous outer margins (minimum 24px on mobile, up to 64px on desktop) to create a sense of "breathing room" and calm.
- **Rhythm:** Use a 4px baseline shift. Most vertical gaps should be `lg` (24px) or `xl` (40px) to prevent the UI from feeling cluttered.
- **Reflow:** On mobile, cards should take up nearly the full width (minus margins) to emphasize the "deck" experience. On desktop, cards should be grouped in 2 or 3-column masonry layouts.

## Elevation & Depth

This design system avoids harsh, technical shadows in favor of **Ambient Softness**. 

- **Level 1 (Surface):** The cream background (`#FFFDF9`).
- **Level 2 (In-active Card):** Subtle 1px stroke in a darker cream or 5% opacity of the category color. No shadow.
- **Level 3 (Active/Raised Card):** A very soft, multi-layered shadow. 
    * *Example:* `box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 10px 15px -3px rgba(0,0,0,0.03);`
- **Level 4 (Floating/Modal):** Increased blur radius (30px+) with a 2% tint of the primary Emerald color to simulate light passing through a translucent object.

Use a "Grain" overlay at 3-5% opacity on card surfaces to create the tactile paper feel.

## Shapes

The shape language is defined by the **2xl rounding** principle. 

- **Cards:** Use `rounded-xl` (1.5rem / 24px) to emphasize the friendly, non-threatening nature of the content.
- **Buttons:** Use fully rounded (pill-shaped) ends to invite interaction.
- **Background Orbs:** Use CSS `blob` shapes or SVG paths with highly irregular, soft radii to serve as decorative backdrops behind cards. These should use very pale versions of the primary/secondary colors.

## Components

### Buttons
- **Primary:** Pill-shaped, high-contrast. Use the Emerald (`#2D6A4F`) for "Complete" actions. 
- **Secondary:** Outlined with a 2px stroke, pill-shaped.
- **Micro-interaction:** On hover, buttons should gently lift (slight Y-axis translation) rather than just changing color.

### Deed Cards (The Core Component)
- **Structure:** Category icon (top-left), Title (Quicksand Bold), Description (Nunito Sans), and an "Action" footer.
- **Visuals:** The top border or a small side-ribbon should use the specific category color (e.g., Pink for Connections).
- **Texture:** Apply a subtle noise filter to the card background to simulate physical cardstock.

### Chips/Tags
- Used for "Duration" (e.g., 5 mins) or "Difficulty". Small, semi-transparent backgrounds with the text color matching the background tint (e.g., Dark Green text on light green chip).

### Input Fields
- Soft, rounded corners. Focus state uses a thick 2px Emerald border with a soft glow, rather than a sharp outline.

### Progress Indicators
- Use organic, "hand-drawn" style lines or dots rather than clinical loading bars. For example, a series of small leaves that fill with color as deeds are completed.
