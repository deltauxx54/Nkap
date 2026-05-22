---
name: Nkap Administrative Interface
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#3c4a42'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#6c7a71'
  outline-variant: '#bbcabf'
  surface-tint: '#006c49'
  primary: '#006c49'
  on-primary: '#ffffff'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#4edea3'
  secondary: '#00687a'
  on-secondary: '#ffffff'
  secondary-container: '#57dffe'
  on-secondary-container: '#006172'
  tertiary: '#b4136d'
  on-tertiary: '#ffffff'
  tertiary-container: '#ff72b1'
  on-tertiary-container: '#740043'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#ffd9e4'
  tertiary-fixed-dim: '#ffb0cd'
  on-tertiary-fixed: '#3e0022'
  on-tertiary-fixed-variant: '#8c0053'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display:
    fontFamily: Hanken Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  title-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  caption:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  grid-margin: 40px
  grid-gutter: 20px
---

## Brand & Style

The design system is engineered for a high-stakes financial super-admin environment. The brand personality is **authoritative, transparent, and precise**, prioritizing data density without sacrificing clarity. 

The aesthetic follows a **Corporate / Modern** approach with a focus on high-utility minimalism. It utilizes a "Pure White" canvas to symbolize transparency, supported by structural layers of "Slate" and "Cool Gray" to organize complex financial information. The emotional response should be one of "Controlled Oversight"—the user should feel calm and capable while managing large-scale transactions and sensitive fraud data. 

Key visual principles:
- **Clarity over Decoration:** Every line and hue serves a functional purpose.
- **Financial Health Imagery:** Emerald and Cyan accents provide a sense of growth and stability.
- **Urgency Signaling:** Soft Magenta is reserved strictly for high-priority conflicts or fraud alerts.

## Colors

The color palette is functionally segmented to guide the administrator's attention through a hierarchy of financial status:

- **Base Layers:** The canvas is `Pure White (#FFFFFF)` to maximize contrast for text. Containers, sidebars, and secondary backgrounds use `Slate-50 (#F8FAFC)` to create subtle depth without visual noise.
- **Accents (Functional):** 
    - **Emerald Green (#10B981):** Represents success, liquidity, and positive financial trends.
    - **Soft Cyan (#06B6D4):** Used for primary navigation, active states, and neutral data points (e.g., volume).
    - **Soft Magenta (#EC4899):** Reserved exclusively for "Disputes," "Fraud," or "System Failures" to ensure immediate recognition.
- **Typography & Borders:** Text is rendered in varying weights of `Slate-600` to `Slate-900`. Borders are kept at `1px` width using `Slate-200 (#E2E8F0)` for a fine, discrete separation of modules.

## Typography

This design system uses **Hanken Grotesk** exclusively to maintain a sharp, contemporary professional feel. 

- **Hierarchy:** We use semi-bold and bold weights for data labels and headings to ensure they remain legible even when small. 
- **Data Display:** Numerical values (transaction amounts, balances) should utilize `title-lg` or `headline-md` with a medium weight to ensure high scannability.
- **Caps Policy:** Labels for table headers and small metadata should be set in `label-md` with uppercase styling and slight tracking (letter-spacing) to distinguish them from interactive body text.

## Layout & Spacing

The layout is **Desktop-First**, optimized for 1440px displays where administrators monitor multiple streams of data. 

- **Grid System:** A 12-column fluid grid with fixed sidebars. The main content area uses 40px margins and 20px gutters to provide an "airy" and "secure" feeling—preventing the UI from feeling cramped.
- **Sidebar:** A fixed 260px left-hand navigation rail using the `surface-hex` (#F8FAFC) background.
- **Spacing Rhythm:** Based on a 4px baseline. Use 16px (md) for standard internal padding and 24px (lg) for external module margins.
- **Mobile Adaptivity:** On smaller screens, the 12-column grid collapses to a single column. The sidebar transforms into a bottom-sheet navigation or a hidden hamburger menu.

## Elevation & Depth

To maintain a "Clean Professional" look, this design system avoids heavy drop shadows. Instead, it utilizes **Tonal Layers** and **Low-Contrast Outlines**:

- **Level 0 (Base):** Pure White (#FFFFFF) for the main application background.
- **Level 1 (Sub-surface):** Slate-50 (#F8FAFC) for the sidebar, top header, and empty state containers.
- **Level 2 (Cards/Modules):** White cards with a 1px border of Slate-200 (#E2E8F0).
- **Interactive Elevation:** Only use a very soft, diffused shadow (0px 4px 12px rgba(0,0,0,0.05)) for active dropdowns or modal overlays to lift them above the content.
- **Dividers:** Use horizontal rules in Slate-100 for separating list items within a single container.

## Shapes

The design system uses a **Soft** shape language. This balances the "serious" nature of finance with modern accessibility.

- **Standard Elements:** Buttons, input fields, and cards use a 4px (0.25rem) radius.
- **Large Containers:** Modals and main dashboard widgets may scale up to 8px (0.5rem) to feel more distinct.
- **Status Indicators:** Chips and badges for "Active" or "Pending" status should be fully pill-shaped (999px) to clearly distinguish them from interactive buttons.

## Components

- **Buttons:**
  - *Primary:* Emerald Green background with white text for "positive" actions (Save, Approve).
  - *Secondary:* Cyan-50 background with Cyan-700 text for navigation or secondary actions.
  - *Danger:* Magenta background for "Reject" or "Flag Fraud."
- **Data Tables:** High-density rows with 12px vertical padding. Use Slate-50 for the header row. The "Amount" column should be right-aligned.
- **Input Fields:** 1px border (Slate-200) with a 4px radius. Focus state uses a 2px Cyan-500 ring.
- **Status Chips:** 
  - *Active:* Light Emerald tint with Emerald text.
  - *Alert:* Light Magenta tint with Magenta text.
- **Dashboards Cards:** Should include a 16px padding, a title in `label-md`, and a main value in `headline-md`. 
- **Navigation:** Vertical rail with icons on the left. Active states use a Soft Cyan left-border indicator (4px width).