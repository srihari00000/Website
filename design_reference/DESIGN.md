---
name: Aetheric Precision
colors:
  surface: '#111415'
  surface-dim: '#111415'
  surface-bright: '#373a3b'
  surface-container-lowest: '#0c0f10'
  surface-container-low: '#191c1d'
  surface-container: '#1d2021'
  surface-container-high: '#282a2b'
  surface-container-highest: '#323536'
  on-surface: '#e1e3e4'
  on-surface-variant: '#c7c6cc'
  inverse-surface: '#e1e3e4'
  inverse-on-surface: '#2e3132'
  outline: '#909096'
  outline-variant: '#46464c'
  surface-tint: '#c3c6d7'
  primary: '#c3c6d7'
  on-primary: '#2c303d'
  primary-container: '#0a0e1a'
  on-primary-container: '#777b8a'
  inverse-primary: '#5a5e6d'
  secondary: '#ffb77c'
  on-secondary: '#4d2600'
  secondary-container: '#743d00'
  on-secondary-container: '#f9aa68'
  tertiary: '#bec6e3'
  on-tertiary: '#283046'
  tertiary-container: '#050d22'
  on-tertiary-container: '#737b95'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dfe2f3'
  primary-fixed-dim: '#c3c6d7'
  on-primary-fixed: '#171b28'
  on-primary-fixed-variant: '#434654'
  secondary-fixed: '#ffdcc3'
  secondary-fixed-dim: '#ffb77c'
  on-secondary-fixed: '#2f1500'
  on-secondary-fixed-variant: '#6e3900'
  tertiary-fixed: '#dae2ff'
  tertiary-fixed-dim: '#bec6e3'
  on-tertiary-fixed: '#131b30'
  on-tertiary-fixed-variant: '#3e465e'
  background: '#111415'
  on-background: '#e1e3e4'
  surface-variant: '#323536'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 44px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  section-padding: 160px
---

## Brand & Style

This design system embodies the intersection of luxury event planning and technical mastery. It targets a high-end clientele that values both the spectacle of creativity and the rigors of precise execution. 

The visual style is a fusion of **Corporate Modern** and **Glassmorphism**. It utilizes the airy, generous whitespace and editorial pacing of the Releaf reference, but grounds it in a deep, celestial environment. The "DNA" structures from DNA Capital are reinterpreted as subtle, organic background motifs and connective linework that guide the eye between content blocks. The final polish comes from the iLab influence: high-contrast accents, razor-sharp borders, and motion-oriented interaction patterns that make the interface feel alive yet controlled.

## Colors

The palette is anchored by "Midnight Velocity"—a deep, architectural navy that provides a canvas of infinite depth. 

- **Primary (#0a0e1a):** The "Midnight" base. Used for the primary background to establish a premium, dark-mode atmosphere.
- **Secondary (#d98f4f):** The "Copper Accent." This warm, metallic tone is used sparingly for calls to action, active states, and decorative "DNA" linework to create a sense of prestige.
- **Surface (#1a2238):** A lighter navy used for cards and glassmorphic containers to create separation from the base.
- **Text & UI (#f8f9fa):** An off-white neutral used for high legibility against the dark background.

Apply glassmorphism using a semi-transparent variation of the Surface color (e.g., `rgba(26, 34, 56, 0.6)`) combined with a 20px backdrop-blur.

## Typography

This design system relies exclusively on **Hanken Grotesk** to achieve a modern, engineered look that remains approachable. 

The typographic hierarchy mimics editorial layouts. Large display sizes use tight letter-spacing and heavy weights to create "visual anchors" on the page. Body text is given generous line height to maintain the "Releaf" feel of openness despite the dark background. All labels and utility text should use the `label-caps` style to provide a technical, "iLab" inspired contrast to the fluid display headers.

## Layout & Spacing

The layout follows a **12-column fluid grid** for desktop, transitioning to a **4-column grid** for mobile. 

A "Breathable Grid" philosophy is applied: sections are separated by massive vertical padding (`section-padding`) to ensure each service category or portfolio piece is viewed in isolation, reflecting the premium nature of the brand. Content should frequently be offset from the center or span specific column ranges (e.g., columns 2-10) to create the sophisticated, asymmetrical balance seen in the reference images. 

Margins are wide to focus the user's eye on the central narrative, while gutters remain generous to prevent visual clutter between elements.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Glassmorphism** rather than traditional shadows.

1.  **Base Level:** The deep primary navy background.
2.  **Mantle Level:** Subtle, organic "DNA" patterns in a slightly lighter navy, appearing to sit just behind the content.
3.  **Surface Level:** Content cards use a semi-transparent background with a `20px` backdrop blur and a `1px` stroke in a low-opacity copper or white.
4.  **Interactive Level:** Hover states for buttons or cards should increase the saturation of the copper border and slightly increase the backdrop blur intensity, creating a "lift" effect.

Avoid heavy black shadows; instead, use "Glow shadows" in the secondary copper color with 5% opacity for high-priority interactive elements.

## Shapes

The shape language is primarily **Soft (0.25rem)**, emphasizing precision and architectural structure. 

While the containers are rectangular and sharp, the internal "DNA" motifs use organic, circular geometries. This juxtaposition between the rigid container and the fluid interior graphics represents the "Creation" (fluid) and the "Events" (structured) aspects of the brand. 

Interactive elements like buttons use the same soft rounding to maintain a professional, high-end feel. Full-pill shapes are reserved exclusively for status chips or small tag elements.

## Components

- **Buttons:** Primary buttons feature a solid Copper (#d98f4f) background with navy text. Secondary buttons are "Ghost" style with a 1px Copper border and no fill, transitioning to a subtle copper glow on hover.
- **Cards:** Utilize the glassmorphic style described in Elevation. Cards should have no shadow, instead relying on a faint `1px` border (20% opacity white) to define their edges against the dark background.
- **Service Categories:** Visualized using the "DNA Capital" geometric style—dots connected by thin, 0.5px copper lines that animate or pulse subtly.
- **Inputs:** Darker than the base background with a bottom-border only (minimalist style). On focus, the bottom border animates to full Copper.
- **Chips:** Small, pill-shaped elements with the `label-caps` typography, used for event tags or service types.
- **Navigation:** A fixed top bar with high backdrop-blur. Links use the `label-caps` style with a copper underline that expands from the center on hover.