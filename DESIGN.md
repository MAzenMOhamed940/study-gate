---
version: alpha
name: StudyGate
description: A focused study platform using a calm blue learning interface with light and dark themes.
colors:
  primary: "#2563eb"
  primary-light: "#3b82f6"
  background-light: "#f4f8ff"
  background-dark: "#0b1220"
  surface-light: "#ffffff"
  surface-dark: "#111c2e"
  text-light: "#153b78"
  text-dark: "#eaf2ff"
typography:
  sans:
    fontFamily: "var(--font-poppins), sans-serif"
  arabic:
    fontFamily: "var(--font-cairo), sans-serif"
omitted:
  - section: rounded
    reason: "Uses Tailwind utility radii already established by the screens."
  - section: spacing
    reason: "Uses Tailwind spacing utilities and existing component geometry."
components:
  dashboard-sidebar:
    width: "18rem"
    surface: "surface token"
    active-item: "primary gradient with on-primary text"
---

# StudyGate Design System

## Overview

StudyGate uses a blue, low-friction visual language for students working across study materials and planning tools. The existing CSS variables in `src/app/globals.css` are the canonical runtime token source; this file records their roles and does not generate replacement values.

## Colors

The interface uses the semantic Tailwind adapters defined from the `--sg-*` variables in `src/app/globals.css`. Background, surface, text, borders, primary actions, and focus indicators must use these adapters so the light and dark themes stay synchronized.

## Typography

Use Poppins for the default Latin interface and Cairo for Arabic content. Dashboard navigation keeps compact labels at the sizes established in the Figma sidebar, with medium weight for inactive items and bold weight for the active item.

## Layout

The dashboard shell reserves a 288px left rail on desktop. The rail stays fixed to the viewport, keeps its brand and primary navigation at the top, and anchors settings and help at the bottom. On narrow screens it becomes an off-canvas navigation panel.

## Elevation & Depth

Use thin semantic borders and restrained shadows around navigation surfaces. Shadows should remain subtle in both themes; color and contrast come from semantic surface and text tokens.

## Shapes

Navigation rows use the rounded 8px geometry from the Figma reference. Keep the dashboard rail square to the viewport edges and use rounded controls only for its rows and mobile toggle.

## Components

### Foundational visual states

Navigation links expose hover, focus-visible, and current-page states. Focus remains visible in both themes, and reduced-motion preferences disable decorative transitions.

### Navigation and data display

The sidebar is the shared navigation owner for dashboard routes. The active route uses the primary gradient and on-primary text; inactive links use secondary text and a soft-blue hover surface.

### Iconography

Use the exported Figma sidebar SVGs, tinted through their alpha masks with semantic theme colors. Keep text labels visible beside all navigation icons.

### Motion

Transitions are short and limited to interactive feedback and the mobile sidebar opening. Respect reduced-motion preferences.

## Do's and Don'ts

- **Do:** Use semantic Tailwind color adapters backed by `src/app/globals.css`.
- **Do:** Keep the dashboard navigation geometry aligned with the Figma sidebar.
- **Don't:** Hard-code light-theme colors into shared dashboard navigation.
- **Don't:** add dashboard content to the persistent shell.
