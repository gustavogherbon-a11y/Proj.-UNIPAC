---
name: Unipac AI Studio Design System
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#3d4a44'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#6c7a74'
  outline-variant: '#bbcac3'
  surface-tint: '#006b56'
  primary: '#006b56'
  on-primary: '#ffffff'
  primary-container: '#2db998'
  on-primary-container: '#004335'
  inverse-primary: '#5adcb9'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e4e2e1'
  on-secondary-container: '#656464'
  tertiary: '#5d5e61'
  on-tertiary: '#ffffff'
  tertiary-container: '#a4a5a7'
  on-tertiary-container: '#393b3d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#79f9d4'
  primary-fixed-dim: '#5adcb9'
  on-primary-fixed: '#002018'
  on-primary-fixed-variant: '#005140'
  secondary-fixed: '#e4e2e1'
  secondary-fixed-dim: '#c8c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#e2e2e4'
  tertiary-fixed-dim: '#c6c6c9'
  on-tertiary-fixed: '#1a1c1e'
  on-tertiary-fixed-variant: '#454749'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style

This design system translates the established industrial heritage of Unipac into a cutting-edge AI Studio environment. The personality is **authoritative, precise, and systematic**, designed to evoke a sense of reliability essential for enterprise-grade artificial intelligence.

The visual style is **Corporate Modern with Industrial Minimalism**. It utilizes high-contrast typography and a restrained color palette to ensure focus on complex data and AI workflows. The aesthetic avoids unnecessary flourishes, opting instead for structural integrity through generous whitespace, hairline borders, and a grid-based alignment that mirrors the precision of manufacturing and engineering.

Targeting professional data scientists and operations managers, the UI feels like a high-performance tool: efficient, unobstructed, and robust.

## Colors

The palette is anchored by "Unipac Green" (#2DB998), used strategically for primary actions, success states, and brand-identifying accents. This vibrant green represents growth and technical innovation against a backdrop of industrial neutrals.

- **Primary:** #2DB998 (Brand Green) is reserved for the most important interactive elements.
- **Secondary:** #333333 (Industrial Charcoal) serves as the primary text color and provides the "heavy" grounding required for the professional aesthetic.
- **Tertiary:** #4B4D4F (Steel Gray) is used for secondary text, icons, and UI borders to create depth without visual noise.
- **Neutral:** #F8F9FA (Canvas) provides a soft, off-white background to reduce eye strain during long-form studio work, while #FFFFFF is used for card surfaces and inputs.

## Typography

The typography system prioritizes legibility and structural hierarchy. **Hanken Grotesk** is selected for headlines to mirror the bold, geometric nature of the Unipac logo, providing a strong industrial character. **Inter** is utilized for all body and UI text due to its exceptional clarity in data-dense SaaS applications.

Uppercase styling is applied to labels and small identifiers to reinforce the "industrial tag" aesthetic. Line heights are kept generous to ensure that technical documentation and AI outputs remain readable.

## Layout & Spacing

The design system employs a **fixed-fluid hybrid grid**. On desktop, the studio environment uses a sidebar-driven layout with a 12-column grid for the main content area. A 4px baseline shift ensures all components align perfectly to a technical rhythm.

- **Studio Layout:** Fixed 280px navigation sidebar with a fluid content stage.
- **Margins:** Large 64px outer margins on marketing pages; tighter 24px margins within the AI Studio to maximize workspace.
- **Breakpoints:** Mobile (up to 768px), Tablet (769px - 1024px), and Desktop (1025px+).

## Elevation & Depth

To maintain a "Clean Industrial" feel, this system moves away from heavy shadows in favor of **Tonal Layering** and **Subtle Outlines**.

1.  **Level 0 (Background):** #F8F9FA - The base canvas.
2.  **Level 1 (Cards/Containers):** #FFFFFF with a 1px solid border (#E5E7EB). No shadow.
3.  **Level 2 (Dropdowns/Modals):** #FFFFFF with a crisp 1px border and a highly diffused, 4% opacity neutral shadow to suggest lift without looking "soft."
4.  **Active State:** Elements may use a 2px primary green border or a subtle inset light-gray tint to indicate "pressed" or "active" status.

## Shapes

The shape language is **Soft (0.25rem)**. This slight rounding provides a modern, approachable feel to an otherwise rigid industrial aesthetic. It avoids the playfulness of fully rounded corners, maintaining a professional "engineered" look. 

Buttons and input fields utilize the standard 4px radius. Large containers and cards may scale up to 8px (rounded-lg) for better visual framing on high-resolution displays.

## Components

### Buttons
- **Primary:** Solid #2DB998 background with #FFFFFF text. Bold weight.
- **Secondary:** Transparent background with 1px #333333 border and charcoal text.
- **Ghost:** No border, green or charcoal text, used for low-priority actions in toolbars.

### Input Fields
- White background with a 1px #4B4D4F (at 20% opacity) border. 
- Focus state: 1px #2DB998 border with a subtle green glow (2px spread, 10% opacity).
- Labels are always positioned above the input in `label-md` style.

### Chips & Badges
- Used for AI status tags (e.g., "Processing," "Trained").
- Rectangular with 2px radius. High-contrast colors: background is a 10% tint of the status color (Green for success, Yellow for warning) with high-saturation text.

### Cards
- White background, 1px light gray border.
- Headers within cards should use a 1px bottom border to separate metadata from content.

### AI Studio Specifics
- **Nodes:** In the AI flow builder, nodes use the standard card styling with a thick 4px left-accent border in Unipac Green to indicate type.
- **Progress Bars:** Thin 4px height bars using #2DB998 for progress and #E5E7EB for the track.