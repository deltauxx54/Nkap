---
name: Nkap Minimalist Fintech
colors:
  surface: '#f5fafc'
  surface-dim: '#d5dbdd'
  surface-bright: '#f5fafc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4f7'
  surface-container: '#e9eff1'
  surface-container-high: '#e3e9eb'
  surface-container-highest: '#dee3e6'
  on-surface: '#171d1e'
  on-surface-variant: '#3d494c'
  inverse-surface: '#2b3133'
  inverse-on-surface: '#ecf2f4'
  outline: '#6d797d'
  outline-variant: '#bcc9cd'
  surface-tint: '#00687a'
  primary: '#00687a'
  on-primary: '#ffffff'
  primary-container: '#06b6d4'
  on-primary-container: '#00424f'
  inverse-primary: '#4cd7f6'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#b4136d'
  on-tertiary: '#ffffff'
  tertiary-container: '#ff79b4'
  on-tertiary-container: '#780047'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#acedff'
  primary-fixed-dim: '#4cd7f6'
  on-primary-fixed: '#001f26'
  on-primary-fixed-variant: '#004e5c'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffd9e4'
  tertiary-fixed-dim: '#ffb0cd'
  on-tertiary-fixed: '#3e0022'
  on-tertiary-fixed-variant: '#8c0053'
  background: '#f5fafc'
  on-background: '#171d1e'
  surface-variant: '#dee3e6'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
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
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  display-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding-mobile: 16px
  container-padding-desktop: 32px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style

The design system is built on a foundation of **Modern Minimalism**, tailored specifically for a high-trust fintech environment. It prioritizes clarity, speed, and ease of use, removing unnecessary visual noise to focus the user on their financial health. 

The aesthetic is characterized by expansive white space, soft tonal transitions, and a mobile-first philosophy. By utilizing a "Soft Slate" as the primary text color instead of pure black, the interface reduces eye strain and feels more approachable. The emotional response should be one of "effortless control"—transforming the often-stressful experience of money management into something calm, organized, and optimistic.

## Colors

This design system utilizes a high-clarity palette designed for financial status at a glance.

- **Primary (Soft Cyan):** Used for primary actions, progress indicators, and active states. It represents innovation and flow.
- **Success (Emerald Green):** Reserved for validation, positive balances, and successful transaction confirmations.
- **Alert/Community (Soft Magenta):** Used for notifications, community features, or urgent alerts that require attention without being overly aggressive.
- **Neutral (Soft Slate Grey):** The backbone of the typography and iconography, providing high legibility while maintaining a sophisticated, softer feel than pure black.
- **Backgrounds:** Pure white is the base. A secondary "Surface Muted" (#F1F5F9) is used for input backgrounds and card containers to provide subtle structural depth.

## Typography

The typography strategy leverages **Hanken Grotesk** for headlines to provide a sharp, contemporary "tech" feel that remains highly professional. **Inter** is used for body copy and data-heavy labels due to its exceptional legibility and systematic performance in dense UI environments.

To maintain the minimalist aesthetic, font weights are used sparingly to create hierarchy. Titles use Semibold or Bold weights, while body text remains in Regular. All financial figures should use **Inter** with tabular lining figures (if available) to ensure vertical alignment in transaction lists.

## Layout & Spacing

The design system employs a **Fluid Grid** model with a mobile-first priority. 

- **Mobile:** A 4-column grid with 16px margins and 16px gutters.
- **Desktop:** A 12-column grid with a maximum content width of 1200px, 32px margins, and 24px gutters.

Spacing follows a strict 8px linear scale. Vertical rhythm is established through consistent "stacking" units (8, 16, 24, 48). Elements within a card should use `stack-sm` (8px), while spacing between major sections should use `stack-lg` (24px).

## Elevation & Depth

This design system avoids heavy shadows and traditional skeuomorphism. Instead, it uses **Tonal Layers** and extremely soft **Ambient Shadows** to define hierarchy.

1.  **Level 0 (Base):** Pure White (#FFFFFF).
2.  **Level 1 (Submerged):** Soft Slate Muted (#F1F5F9) for input fields, search bars, and inactive background sections. This creates a "cut-out" effect.
3.  **Level 2 (Elevated):** Pure White cards with a very soft, diffused shadow (0px 4px 20px rgba(71, 85, 105, 0.05)).
4.  **Level 3 (Interactive):** Elements that are being hovered or dragged increase their shadow spread slightly, never exceeding 10% opacity.

Dividers should be used rarely; instead, use 8px or 16px of whitespace or a subtle change in background tone to separate content blocks.

## Shapes

The shape language is consistently **Rounded (Level 2)**. 

- **Primary Components:** Buttons and Input fields use a 0.5rem (8px) radius.
- **Large Components:** Cards and modals use a 1rem (16px) radius to create a soft, friendly container for financial data.
- **Tags/Chips:** Use 2rem (32px) or "full" roundedness to distinguish them as discrete interactive tokens.

This roundedness level balances the precision of a finance app with the approachability of a lifestyle tool.

## Components

### Buttons
- **Primary:** Background in Soft Cyan (#06B6D4), text in White. No border.
- **Secondary:** Background in Surface Muted (#F1F5F9), text in Soft Slate. 
- **Success:** Background in Emerald (#10B981), text in White.

### Input Fields
Fintech requires frequent data entry. Inputs use a "Submerged" style: a light grey background (#F1F5F9) with no border in the default state. Upon focus, the background turns White and a 2px Cyan border appears.

### Cards
Cards are White with a Level 2 Ambient Shadow. They should include 16px or 24px of internal padding to maintain the minimalist breathability.

### Chips & Badges
Small, pill-shaped indicators. For "Success" (Validé) or "Alert" (Alerte), use a 10% opacity tint of the accent color for the background and the 100% hex for the text to ensure accessibility.

### List Items
Transaction lists are clean, using a single-pixel divider in #F1F5F9 only if necessary. Use Hanken Grotesk for the amount and Inter for the description/merchant name.