# Design System Inspired by Swiggy

## 1. Visual Theme & Atmosphere

The Swiggy design system embodies a vibrant, energetic food-delivery platform aesthetic that balances approachability with modern simplicity. The visual language is characterized by bold, warm tones that evoke appetite and trust, coupled with clean, minimal layouts that prioritize user navigation and transaction clarity. The atmosphere is welcoming and dynamic—designed to feel fast, efficient, and consumer-friendly while maintaining premium positioning in the quick commerce space. Generous whitespace, intuitive hierarchies, and deliberate color accents create a sense of organized chaos that mirrors the bustling energy of food delivery without overwhelming the user.

**Key Characteristics**
- Warm, appetite-driven color palette with energetic orange as primary
- Clean, minimal interface with generous negative space
- High-contrast text for readability across touch interfaces
- Modern sans-serif typography emphasizing legibility on mobile
- Rounded, friendly corner treatments softening tech-forward elements
- Shadow depths that suggest quick, lightweight interactions
- Accessible color roles supporting diverse user contexts

## 2. Color Palette & Roles

### Primary
- **Primary Action Orange** (`#FC8019`): Core brand color used for CTAs, highlights, and key interactive elements. Drives user attention and action across the platform.
- **Primary Dark** (`#000000`): Deep black used sparingly for high-contrast text and critical information hierarchy.

### Accent Colors
- **Success Green** (`#03AA63`): Indicates successful transactions, confirmations, and positive states.
- **Warning Amber** (`#F39C12`): Alerts users to time-sensitive offers, delays, or cautionary information.
- **Error Red** (`#E74C3C`): Communicates failures, errors, and critical warnings.

### Interactive
- **Link Teal** (`#0066CC`): Secondary interactive elements and hyperlinks with distinct affordance.
- **Hover Overlay** (`#FC8019` at 80% opacity): Subtle interactive state feedback without breaking visual hierarchy.

### Neutral Scale
- **Text Primary** (`#1C1C1C`): Main body text and foundational content.
- **Text Secondary** (`#6F6F6F`): Supporting text, labels, and reduced-emphasis content.
- **Text Tertiary** (`#9B9B9B`): Hints, placeholders, and disabled states.
- **Divider Gray** (`#E8E8E8`): Subtle borders and section separation.
- **Background Light** (`#FAFAFA`): Secondary backgrounds and card surfaces.
- **Background White** (`#FFFFFF`): Primary surface for main content areas.

### Surface & Borders
- **Card Surface** (`#FFFFFF`): Container backgrounds with subtle elevation.
- **Surface Secondary** (`#F5F5F5`): Grouped or sectioned content areas.
- **Border Subtle** (`#E8E8E8`): Light borders defining container edges.
- **Border Medium** (`#D0D0D0`): More prominent structural borders.

### Semantic / Status
- **Promotion Badge** (`#FC8019`): Highlight promotional content and special offers.
- **Disabled State** (`#D3D3D3`): Inactive or unavailable interactive elements.

## 3. Typography Rules

### Font Family
**Primary:** -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', sans-serif
**Secondary:** Georgia, 'Times New Roman', serif (for brand moments)
**Fallback Stack:** sans-serif

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Display / Hero | Primary | 48px | 700 | 56px | -0.5px | Page hero sections and major announcements |
| H1 / Page Title | Primary | 36px | 700 | 44px | -0.3px | Primary page headings |
| H2 / Section | Primary | 28px | 600 | 36px | 0px | Major section dividers |
| H3 / Subsection | Primary | 24px | 600 | 32px | 0px | Content subsections |
| H4 / Component Title | Primary | 18px | 600 | 26px | 0px | Card titles, dialog headers |
| Body / Regular | Primary | 16px | 400 | 24px | 0px | Main body text, default UI copy |
| Body / Small | Primary | 14px | 400 | 20px | 0px | Secondary content, descriptions |
| Button / Large | Primary | 16px | 600 | 24px | 0px | Primary CTA buttons |
| Button / Medium | Primary | 14px | 600 | 20px | 0px | Secondary buttons, chip text |
| Label / Form | Primary | 12px | 500 | 16px | 0.5px | Form labels and captions |
| Caption / Tiny | Primary | 12px | 400 | 16px | 0px | Helper text, timestamps, micro-copy |
| Code / Monospace | 'Monaco', 'Courier New', monospace | 13px | 400 | 20px | 0px | System codes, promo codes |

### Principles
- **Hierarchy Through Weight:** Bold weights (600–700) signal interactive and primary content; regular weights (400) support secondary information.
- **Generous Line Height:** 1.5x–1.75x multipliers ensure readability on mobile devices and reduce cognitive load.
- **Semantic Sizing:** Each size has a specific function; avoid arbitrary scaling outside this hierarchy.
- **Contrast & Accessibility:** All text meets WCAG AA minimum contrast (4.5:1 for body, 3:1 for large text) against intended backgrounds.
- **Mobile-First Sizing:** Base sizes work on 14px minimum; scale up for larger screens without redefining the core scale.

## 4. Component Stylings

### Buttons

#### Primary Button
- **Background:** `#FC8019`
- **Text Color:** `#FFFFFF`
- **Padding:** `12px 24px`
- **Border Radius:** `8px`
- **Border:** `none`
- **Font Size:** `16px`
- **Font Weight:** `600`
- **Box Shadow:** `0px 2px 8px rgba(252, 128, 25, 0.2)`
- **Hover State:** `background: #E67E10; box-shadow: 0px 4px 12px rgba(252, 128, 25, 0.3);`
- **Active State:** `background: #CC6E0A; box-shadow: inset 0px 2px 4px rgba(0, 0, 0, 0.1);`
- **Disabled State:** `background: #D3D3D3; color: #9B9B9B; cursor: not-allowed; box-shadow: none;`

#### Secondary Button
- **Background:** `#F5F5F5`
- **Text Color:** `#1C1C1C`
- **Padding:** `12px 24px`
- **Border Radius:** `8px`
- **Border:** `1px solid #E8E8E8`
- **Font Size:** `16px`
- **Font Weight:** `600`
- **Box Shadow:** `none`
- **Hover State:** `background: #ECECEC; border-color: #D0D0D0;`
- **Active State:** `background: #E0E0E0;`
- **Disabled State:** `background: #FAFAFA; color: #9B9B9B; border-color: #E8E8E8; cursor: not-allowed;`

#### Ghost Button
- **Background:** `transparent`
- **Text Color:** `#FC8019`
- **Padding:** `12px 24px`
- **Border Radius:** `8px`
- **Border:** `1px solid #FC8019`
- **Font Size:** `16px`
- **Font Weight:** `600`
- **Box Shadow:** `none`
- **Hover State:** `background: rgba(252, 128, 25, 0.08); border-color: #E67E10;`
- **Active State:** `background: rgba(252, 128, 25, 0.12);`
- **Disabled State:** `border-color: #D3D3D3; color: #D3D3D3; cursor: not-allowed;`

### Cards & Containers

#### Card Default
- **Background:** `#FFFFFF`
- **Border:** `1px solid #E8E8E8`
- **Border Radius:** `12px`
- **Padding:** `16px`
- **Box Shadow:** `0px 1px 4px rgba(0, 0, 0, 0.08)`
- **Hover State:** `box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.12); border-color: #D0D0D0;`

#### Card Elevated
- **Background:** `#FFFFFF`
- **Border:** `none`
- **Border Radius:** `12px`
- **Padding:** `20px`
- **Box Shadow:** `0px 4px 16px rgba(0, 0, 0, 0.12)`

#### Card Promotional
- **Background:** `linear-gradient(135deg, #FC8019 0%, #F39C12 100%)`
- **Border:** `none`
- **Border Radius:** `12px`
- **Padding:** `20px`
- **Text Color:** `#FFFFFF`
- **Box Shadow:** `0px 4px 12px rgba(252, 128, 25, 0.25)`

### Inputs & Forms

#### Text Input
- **Background:** `#FFFFFF`
- **Border:** `1px solid #E8E8E8`
- **Border Radius:** `8px`
- **Padding:** `12px 16px`
- **Font Size:** `16px`
- **Color:** `#1C1C1C`
- **Placeholder Color:** `#9B9B9B`
- **Focus State:** `border-color: #FC8019; outline: none; box-shadow: 0px 0px 0px 3px rgba(252, 128, 25, 0.1);`
- **Error State:** `border-color: #E74C3C; box-shadow: 0px 0px 0px 3px rgba(231, 76, 60, 0.1);`
- **Disabled State:** `background: #FAFAFA; border-color: #E8E8E8; color: #9B9B9B; cursor: not-allowed;`

#### Text Area
- **Background:** `#FFFFFF`
- **Border:** `1px solid #E8E8E8`
- **Border Radius:** `8px`
- **Padding:** `12px 16px`
- **Font Size:** `14px`
- **Line Height:** `20px`
- **Min Height:** `120px`
- **Resize:** `vertical`
- **Focus State:** `border-color: #FC8019; box-shadow: 0px 0px 0px 3px rgba(252, 128, 25, 0.1);`

#### Checkbox
- **Size:** `20px × 20px`
- **Border:** `2px solid #D0D0D0`
- **Border Radius:** `4px`
- **Background (Unchecked):** `#FFFFFF`
- **Background (Checked):** `#FC8019`
- **Checkmark Color:** `#FFFFFF`
- **Focus:** `box-shadow: 0px 0px 0px 2px rgba(252, 128, 25, 0.2);`

#### Radio Button
- **Size:** `20px × 20px`
- **Border:** `2px solid #D0D0D0`
- **Border Radius:** `50%`
- **Background:** `#FFFFFF`
- **Dot (Selected):** `#FC8019`, `8px diameter`
- **Focus:** `box-shadow: 0px 0px 0px 2px rgba(252, 128, 25, 0.2);`

### Navigation

#### Top Navigation Bar
- **Background:** `#FFFFFF`
- **Height:** `64px`
- **Padding:** `12px 20px`
- **Border Bottom:** `1px solid #E8E8E8`
- **Box Shadow:** `0px 2px 8px rgba(0, 0, 0, 0.06)`
- **Logo:** `24px × 24px`
- **Nav Link Color:** `#6F6F6F`
- **Nav Link Active:** `color: #FC8019; border-bottom: 2px solid #FC8019;`
- **Nav Link Hover:** `color: #1C1C1C;`

#### Bottom Tab Navigation (Mobile)
- **Background:** `#FFFFFF`
- **Height:** `64px`
- **Border Top:** `1px solid #E8E8E8`
- **Tab Item Padding:** `8px 12px`
- **Icon Size:** `24px`
- **Label Font Size:** `12px`
- **Label Color (Inactive):** `#6F6F6F`
- **Label Color (Active):** `#FC8019`
- **Icon Color (Inactive):** `#9B9B9B`
- **Icon Color (Active):** `#FC8019`

### Badges

#### Badge Default
- **Background:** `#F5F5F5`
- **Text Color:** `#1C1C1C`
- **Padding:** `4px 12px`
- **Border Radius:** `16px`
- **Font Size:** `12px`
- **Font Weight:** `500`
- **Border:** `none`

#### Badge Success
- **Background:** `#E8F8F3`
- **Text Color:** `#03AA63`
- **Padding:** `4px 12px`
- **Border Radius:** `16px`
- **Font Size:** `12px`
- **Font Weight:** `500`

#### Badge Alert
- **Background:** `#FFF3E0`
- **Text Color:** `#F39C12`
- **Padding:** `4px 12px`
- **Border Radius:** `16px`
- **Font Size:** `12px`
- **Font Weight:** `500`

## 5. Layout Principles

### Spacing System
**Base Unit:** `8px`

**Scale:**
- `4px` (half unit) — Tight spacing, micro-interactions
- `8px` (1x) — Padding within components, small gaps
- `12px` (1.5x) — Standard internal padding
- `16px` (2x) — Moderate spacing between elements
- `20px` (2.5x) — Section spacing, larger gaps
- `24px` (3x) — Major section breaks
- `32px` (4x) — Page section spacing
- `40px` (5x) — Hero and large layout sections
- `48px` (6x) — Maximum outer margin and page edges

**Usage Context:**
- **Component Internal:** 8px–12px
- **Between Components:** 16px–20px
- **Section Breaks:** 24px–32px
- **Page Margins:** 20px–48px (responsive)

### Grid & Container
- **Max Width:** `1200px` for desktop layouts
- **Columns (Desktop):** 12-column grid with `16px` gutters
- **Columns (Tablet):** 8-column grid with `12px` gutters
- **Columns (Mobile):** Single column with `20px` side margins
- **Section Max Width:** `1440px` for full-width sections
- **Content Padding:** `20px` on mobile, `40px` on tablet, `60px` on desktop
- **Sidebar Width (if used):** `280px` on desktop, collapsible on mobile

### Whitespace Philosophy
Whitespace is treated as a first-class design element that reduces cognitive load and emphasizes key content. Generous gutters between cards prevent visual claustrophobia on mobile. Breathing room around text improves scannability. Section separation uses margin rather than borders, creating visual rhythm through negative space. Interactive elements maintain breathing room to prevent accidental taps.

### Border Radius Scale
- `4px` — Inputs, subtle edges, secondary elements
- `8px` — Buttons, standard components
- `12px` — Cards, modals, primary containers
- `16px` — Badges, pills, rounded buttons
- `24px` — Large, friendly shapes (hero sections)
- `50%` — Perfect circles (avatars, radio buttons, icon backgrounds)

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (Level 0) | No shadow | Text-only content, disabled states, background textures |
| Raised (Level 1) | `0px 1px 4px rgba(0, 0, 0, 0.08)` | Default cards, subtle containers, component surfaces |
| Lifted (Level 2) | `0px 2px 8px rgba(0, 0, 0, 0.12)` | Hovered cards, interactive elevations, moderately prominent surfaces |
| Floating (Level 3) | `0px 4px 12px rgba(0, 0, 0, 0.16)` | Modals, dropdown menus, actively engaged components |
| Modal (Level 4) | `0px 8px 24px rgba(0, 0, 0, 0.2)` | Full-screen modals, toast notifications, highest-priority overlays |

**Shadow Philosophy:**
Shadows serve functional roles: they communicate depth hierarchy, draw attention to actionable elements, and separate overlays from background content. Subtle, consistent shadows (achieved through multiple blur layers) create a cohesive visual language. Avoid harsh, dark shadows that suggest unnecessary depth; Swiggy favors soft, diffused elevation that feels modern and approachable. Shadows are reserved for interactive and container elements; text and icons remain flat unless active.

## 7. Do's and Don'ts

### Do
- **Use the primary orange (`#FC8019`) sparingly for high-intent CTAs** — its warmth draws attention; overuse dilutes impact.
- **Maintain 1.5x+ line height in body text** — improves mobile readability and reduces eye strain during rapid scrolling.
- **Test all color combinations for WCAG AA contrast** — ensure text is readable for all users, including those with color vision deficiency.
- **Implement rounded corners consistently** — use the scale provided to maintain visual cohesion across breakpoints.
- **Apply shadows thoughtfully to indicate interactivity** — only elevate components that are actionable or require emphasis.
- **Leverage whitespace to guide attention** — group related content with proximity; separate unrelated sections with breathing room.
- **Use semantic colors for status and messaging** — green for success, red for error, amber for caution; don't mix roles.
- **Scale typography relative to content hierarchy** — avoid more than 3–4 distinct heading levels on a single page.

### Don't
- **Don't use more than 2–3 primary accent colors per page** — visual chaos diminishes scannability.
- **Don't set type smaller than 14px for body text on mobile** — violates accessibility standards and frustrates users.
- **Don't apply heavy shadows to text or non-interactive elements** — creates visual confusion about what's clickable.
- **Don't rely solely on color to communicate state** — combine color with icons, labels, and visual indicators (checkmarks, underlines).
- **Don't break the grid system** — maintain consistent column alignment and gutter spacing across all breakpoints.
- **Don't use hover states on touch devices without fallback feedback** — implement active/pressed states for tap interactions.
- **Don't nest more than 2 levels of shadows** — simplifies rendering and maintains visual clarity.
- **Don't adjust letter-spacing beyond ±0.5px** — risks readability; rely on weight and size instead.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile | 320px–599px | Single column, full-width cards, bottom navigation, collapsed headers, 20px side margins |
| Tablet | 600px–1023px | 2–4 columns, increased padding (30px), side-by-side layouts, persistent top nav |
| Desktop | 1024px–1440px | Full 12-column grid, 60px side margins, expanded layouts, multicolumn grids |
| Wide | 1441px+ | Max-width containers (1440px), centered content, horizontal spacing optimization |

### Touch Targets
- **Minimum Interactive Size:** `44px × 44px` for all touch-sensitive elements (buttons, links, form inputs).
- **Recommended Spacing Between Targets:** `8px` minimum to prevent accidental taps.
- **Form Input Height:** `48px` for comfortable mobile interaction.
- **Button Padding:** Ensure clickable area exceeds minimum; use `12px` vertical, `16px` horizontal at minimum.
- **Icon Buttons:** `40px × 40px` with centered icon; if smaller than 44px, add focus ring.

### Collapsing Strategy
- **Navigation:** Top nav collapses into hamburger menu at 599px breakpoint; bottom tab nav appears on mobile.
- **Cards:** Stack vertically on mobile (full width); arrange in 2–3 columns on tablet; expand to 3–4 columns on desktop.
- **Images:** Full width on mobile; constrained to max-width with aspect-ratio preservation on desktop.
- **Modals:** Full screen minus 20px margins on mobile; centered with max-width 500px on tablet/desktop.
- **Forms:** Single-column on mobile; 2-column grid on tablet/desktop with equal-width fields.
- **Typography:** Reduce base body size to 14px on mobile if needed; maintain H1 at 32px minimum on mobile.
- **Spacing:** Reduce margin/padding by 1 scale step on mobile (e.g., 24px → 16px).

## 9. Agent Prompt Guide

### Quick Color Reference
- **Primary CTA:** Primary Action Orange (`#FC8019`)
- **Primary Text:** Text Primary (`#1C1C1C`)
- **Secondary Text:** Text Secondary (`#6F6F6F`)
- **Background:** Background White (`#FFFFFF`)
- **Surface Secondary:** Surface Secondary (`#F5F5F5`)
- **Border:** Divider Gray (`#E8E8E8`)
- **Success State:** Success Green (`#03AA63`)
- **Error State:** Error Red (`#E74C3C`)
- **Warning State:** Warning Amber (`#F39C12`)
- **Disabled State:** Disabled State (`#D3D3D3`)
- **Heading Text:** Text Primary (`#1C1C1C`)
- **Link Color:** Link Teal (`#0066CC`)

### Iteration Guide
1. **All interactive elements use Primary Action Orange (`#FC8019`)** for primary CTAs; reserve Secondary and Ghost variants for lower-priority actions.
2. **Typography baseline is 16px body text at 400 weight** with 1.5x line height; scale up for headings using the provided hierarchy table.
3. **Card and container default is Level 1 elevation** (`0px 1px 4px rgba(0, 0, 0, 0.08)`); elevate on hover to Level 2 for depth feedback.
4. **Padding within components uses 8px or 12px internally**; gaps between components are 16px–20px; section breaks are 24px or greater.
5. **Border radius is 8px for buttons and inputs, 12px for cards and containers**, and 16px for badges and pills.
6. **Form inputs include a 3px focus ring** (`box-shadow: 0px 0px 0px 3px rgba(252, 128, 25, 0.1)`) for accessibility and discoverability.
7. **All buttons meet minimum touch target of 44px height**; use padding to achieve this if text alone is insufficient.
8. **Responsive breakpoints are 600px (tablet) and 1024px (desktop)**; always test layouts at 320px minimum for edge cases.
9. **Whitespace is semantic**—group related content with 8px–12px, separate unrelated sections with 24px+; never collapse critical breathing room.
10. **Semantic colors are non-negotiable**: Success Green for confirmations, Error Red for failures, Warning Amber for alerts; never repurpose these roles for aesthetic reasons.