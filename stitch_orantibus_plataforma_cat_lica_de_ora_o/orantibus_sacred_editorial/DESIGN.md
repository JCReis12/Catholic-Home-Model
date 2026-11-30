---
name: Orantibus Sacred Editorial
colors:
  surface: '#f8f9fb'
  surface-dim: '#d9dadc'
  surface-bright: '#f8f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f6'
  surface-container: '#edeef0'
  surface-container-high: '#e7e8ea'
  surface-container-highest: '#e1e2e4'
  on-surface: '#191c1e'
  on-surface-variant: '#43474f'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f3'
  outline: '#737780'
  outline-variant: '#c3c6d0'
  surface-tint: '#3f5f8d'
  primary: '#00254b'
  on-primary: '#ffffff'
  primary-container: '#173b66'
  on-primary-container: '#86a6d7'
  inverse-primary: '#a8c8fb'
  secondary: '#765a18'
  on-secondary: '#ffffff'
  secondary-container: '#fed88a'
  on-secondary-container: '#785d1b'
  tertiary: '#3a1e00'
  on-tertiary: '#ffffff'
  tertiary-container: '#583100'
  on-tertiary-container: '#d2995f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d4e3ff'
  primary-fixed-dim: '#a8c8fb'
  on-primary-fixed: '#001c3a'
  on-primary-fixed-variant: '#264873'
  secondary-fixed: '#ffdf9e'
  secondary-fixed-dim: '#e6c276'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#5b4300'
  tertiary-fixed: '#ffdcbe'
  tertiary-fixed-dim: '#f8ba7e'
  on-tertiary-fixed: '#2c1600'
  on-tertiary-fixed-variant: '#673d0b'
  background: '#f8f9fb'
  on-background: '#191c1e'
  surface-variant: '#e1e2e4'
typography:
  display-hero:
    fontFamily: EB Garamond
    fontSize: 56px
    fontWeight: '400'
    lineHeight: 64px
    letterSpacing: -0.01em
  display-hero-mobile:
    fontFamily: EB Garamond
    fontSize: 36px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: 0em
  headline-lg:
    fontFamily: EB Garamond
    fontSize: 38px
    fontWeight: '500'
    lineHeight: 46px
    letterSpacing: 0.01em
  headline-lg-mobile:
    fontFamily: EB Garamond
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
    letterSpacing: 0.01em
  headline-md:
    fontFamily: EB Garamond
    fontSize: 26px
    fontWeight: '500'
    lineHeight: 34px
    letterSpacing: 0.015em
  headline-sm:
    fontFamily: EB Garamond
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0.02em
  quote-sacred:
    fontFamily: EB Garamond
    fontSize: 22px
    fontWeight: '400'
    lineHeight: 34px
    letterSpacing: 0.02em
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 30px
    letterSpacing: 0.01em
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: 0em
  body-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0.01em
  label-caps:
    fontFamily: DM Sans
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.12em
  label-md:
    fontFamily: DM Sans
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.75rem
  space-xl: 3rem
---

## Brand & Style

This design system embodies the timeless solemnity, spiritual elevation, and quiet clarity of high-echelon Catholic ecclesial institutions. Inspired by classical Renaissance balance and contemporary episcopal publishing, the visual language avoids both archaic clutter and generic corporate minimalism. It cultivates an atmosphere of reverent pause, interior stillness, and liturgical nobility.

The interface prioritizes contemplative whitespace, structured balance, delicate architectural line work, and an unmistakable sense of enduring permanence. It invites the faithful into prayer, study of the magisterium, liturgical hours, and devotional contemplation without distraction.

## Colors

The palette draws directly from sacred iconography and episcopal heraldry:
- **Base Canvas (`#FFFFFF`):** Pure light and clarity. Serves as the primary ground for all prayer texts, readings, and liturgical content.
- **Deep Ecclesial Navy (`#173B66`):** The primary color, anchoring the system in institutional authority, theological weight, and dignity. Used for major typographic hierarchies, key structural headers, high-level navigation, and primary liturgical actions.
- **Sacred Soft Gold (`#C6A45B`):** The secondary accent, evoking the sacred glow of altarpieces, metalwork, and illuminated manuscripts. Reserved for subtle hair-thin borders, filigree dividers, drop caps, solemn highlights, active spiritual states, and sacred icons.
- **Vellum Grey Support (`#F4F5F7`):** The neutral container wash, providing low-contrast separation for prayer cards, liturgical rubrics, and secondary structural panels without sacrificing brightness or purity.
- **Liturgical Text Secondary (`#5A6A80`):** A muted tint of the primary navy for secondary verses, Latin refrains, and metadata.

## Typography

The typographic hierarchy establishes a dialogue between humanistic sacred history and crisp modern utility:
- **EB Garamond:** Used for all titles, liturgical psalms, verses, invocations, and section dividers. It brings classical proportion, open counters, and refined elegance. Small caps and extended letter tracking (`0.08em` to `0.14em`) should be applied to solemn chapter markers, Latin titles, and rubrics.
- **DM Sans:** Delivers geometric clarity and maximum legibility for responsive navigation, body text, functional labels, and audio prayer controls. It prevents visual fatigue during extended lectio divina and liturgical reading sessions.

## Layout & Spacing

The layout model is governed by classical proportions and structured columns:
- **Grid Architecture:** 12-column symmetrical grid on desktop with a maximum reading container width of 760px for prayer texts and 1240px for liturgical directories and dashboards.
- **Breakpoints:**
  - Mobile (`< 768px`): 4 columns, `margin: 1.25rem`, `gutter: 1rem`. Margins adjust to prioritize readable text columns for mobile prayer recitation.
  - Tablet (`768px - 1024px`): 8 columns, `margin: 2rem`, `gutter: 1.5rem`.
  - Desktop (`> 1024px`): 12 columns, `margin: 3rem`, `gutter: 1.5rem`.
- **Rhythm & Breathing Space:** Vertical cadence emphasizes generous whitespace around scripture and prayer sections, invoking the quiet spaciousness of a cathedral nave.

## Elevation & Depth

This design system avoids modern heavy dropshadows or glossy 3D extrusions. Spatial hierarchy is attained through sacred architectural layering:
- **Delicate Rulework & Borders:** Pure `#FFFFFF` and subtle `#F4F5F7` surfaces are outlined by 1px rules in `#C6A45B` (opacity 35%-60%) or soft stone borders (`#E5E8EC`).
- **Layered Vellum Surfaces:** Background cards (`#F4F5F7`) gently rise above the `#FFFFFF` ground purely through chromatic contrast, not drop shadows.
- **Solemn Hover & Focus Depths:** Modals and elevated sheets use a 1px border of `#C6A45B` coupled with an ultra-diffused atmospheric shadow (`rgba(23, 59, 102, 0.06)` with a 32px blur), evocative of soft ambient church light.

## Shapes

The shape system adopts a deliberate architectural restraint:
- **Soft Geometry (`roundedness: 1`):** Buttons, panels, cards, and input fields utilize subtle 4px (`0.25rem`) corner rounding. This honors classical bookbinding, cut vellum, and stone tablets rather than overly rounded, playful digital interfaces.
- **Ornamental Frames:** Cards and liturgical medallions may feature double-line interior hairpins (1px gold outline inset by 4px from the component edge) to evoke high-end ceremonial bookplates.

## Components

- **Buttons:**
  - *Primary (Ecclesial Noble):* Background `#173B66`, text `#FFFFFF`, border 1px solid `#173B66`, padding `0.75rem 1.75rem`. Hover state introduces a transition to an inset or accent border in `#C6A45B`.
  - *Secondary (Sacred Outlined):* Transparent background, 1px solid `#C6A45B`, text `#173B66`, tracking `0.05em`.
  - *Tertiary / Text:* Pure `#173B66` text with an underline in `#C6A45B` offset by 4px.
- **Cards & Prayer Panels:**
  - Background `#FFFFFF` or `#F4F5F7`, bound by a crisp 1px border in `#E5E8EC` or muted `#C6A45B` (40% opacity). Padding uses `space-lg`.
  - Optional liturgical header: A top center-aligned Latin label in `label-caps` rendered in `#C6A45B`.
- **Dividers & Rubrics:**
  - Classical hairline rules: 1px linear gradient fading from transparent to `#C6A45B` to transparent, or punctuated by a subtle heraldic cross or diamond glyph in the center.
- **Input Fields:**
  - Clean `#FFFFFF` fill, 1px border in `#D1D7E0`. Focused state switches to a 1.5px border in `#173B66` with a soft `#C6A45B` outer ambient glow (2px, 20% opacity). Labels use `label-caps` in `#173B66`.
- **Chips & Liturgical Tags:**
  - Soft background `#F4F5F7`, 1px border `#C6A45B` (50% opacity), text in `#173B66`, uppercase `label-caps` styling with `0.1em` tracking.
- **Checkboxes & Radios:**
  - Custom square/circle with 1px border `#173B66`. Selected state fills with `#173B66` containing a sharp `#C6A45B` checkmark or center pip.
- **Audio Prayer & Liturgy Player Bar:**
  - Persistent bottom anchor in `#FFFFFF` with a 1px top border in `#C6A45B`. Clean controls in `#173B66` with gold progress track indicators.