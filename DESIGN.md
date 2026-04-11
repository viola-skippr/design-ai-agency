# Design System Inspired by ElevenLabs

## 1. Visual Theme & Atmosphere

ElevenLabs' website is a study in restrained elegance — a near-white canvas (`#ffffff`, `#f5f5f5`) where typography and subtle shadows do all the heavy lifting. The design feels like a premium audio product brochure: clean, spacious, and confident enough to let the content speak (literally, given ElevenLabs makes voice AI). There's an almost Apple-like quality to the whitespace strategy, but warmer — the occasional warm stone tint (`#f5f2ef`, `#777169`) prevents the purity from feeling clinical.

The typography system is built on a fascinating duality: Waldenburg at weight 300 (light) for display headings creates ethereal, whisper-thin titles that feel like sound waves rendered in type — delicate, precise, and surprisingly impactful at large sizes. This light-weight display approach is the design's signature — where most sites use bold headings to grab attention, ElevenLabs uses lightness to create intrigue. Inter handles all body and UI text with workmanlike reliability, using slight positive letter-spacing (0.14px–0.18px) that gives body text an airy, well-spaced quality. WaldenburgFH appears as a bold uppercase variant for specific button labels.

What makes ElevenLabs distinctive is its multi-layered shadow system. Rather than simple box-shadows, elements use complex stacks: inset border-shadows (`rgba(0,0,0,0.075) 0px 0px 0px 0.5px inset`), outline shadows (`rgba(0,0,0,0.06) 0px 0px 0px 1px`), and soft elevation shadows (`rgba(0,0,0,0.04) 0px 4px 4px`) — all at remarkably low opacities. The result is a design where surfaces seem to barely exist, floating just above the page with the lightest possible touch. Pill-shaped buttons (9999px) with warm-tinted backgrounds (`rgba(245,242,239,0.8)`) and warm shadows (`rgba(78,50,23,0.04)`) add a tactile, physical quality.

**Key Characteristics:**
- Near-white canvas with warm undertones (`#f5f5f5`, `#f5f2ef`)
- Waldenburg weight 300 (light) for display — ethereal, whisper-thin headings
- Inter with positive letter-spacing (0.14–0.18px) for body — airy readability
- Multi-layered shadow stacks at sub-0.1 opacity — surfaces barely exist
- Pill buttons (9999px) with warm stone-tinted backgrounds
- WaldenburgFH bold uppercase for specific CTA labels
- Warm shadow tints: `rgba(78, 50, 23, 0.04)` — shadows have color, not just darkness
- Geist Mono / ui-monospace for code snippets

## 2. Color Palette & Roles

> **Color Override: Dark Matter Theme (tweakcn)**
> This project uses the Dark Matter color palette instead of the original ElevenLabs achromatic scheme.
> All other design tokens (typography, shadows, spacing, layout, components) follow the ElevenLabs system.

### CSS Variables (OKLCH) — Light Mode

| Role | Variable | Value | Description |
|------|----------|-------|-------------|
| Background | `--background` | `oklch(1.0 0 0)` | Pure white |
| Foreground | `--foreground` | `oklch(0.2101 0.0318 264.66)` | Dark blue-gray text |
| Card | `--card` | `oklch(1.0 0 0)` | White card surfaces |
| Card Foreground | `--card-foreground` | `oklch(0.2101 0.0318 264.66)` | Dark text on cards |
| Primary | `--primary` | `oklch(0.6716 0.1368 48.51)` | **Warm amber** — main brand color |
| Primary Foreground | `--primary-foreground` | `oklch(1.0 0 0)` | White on primary |
| Secondary | `--secondary` | `oklch(0.5360 0.0398 196.03)` | **Teal** — secondary accent |
| Secondary Foreground | `--secondary-foreground` | `oklch(1.0 0 0)` | White on secondary |
| Muted | `--muted` | `oklch(0.967 0.0029 264.54)` | Light muted surface |
| Muted Foreground | `--muted-foreground` | `oklch(0.551 0.0234 264.36)` | Gray text |
| Accent | `--accent` | `oklch(0.9491 0 0)` | Subtle neutral accent surface |
| Accent Foreground | `--accent-foreground` | `oklch(0.2101 0.0318 264.66)` | Dark text on accent |
| Destructive | `--destructive` | `oklch(0.6368 0.2078 25.33)` | Red for errors |
| Border | `--border` | `oklch(0.9276 0.0058 264.53)` | Light border |
| Input | `--input` | `oklch(0.9276 0.0058 264.53)` | Input border |
| Ring | `--ring` | `oklch(0.6716 0.1368 48.51)` | Focus ring (amber) |

### CSS Variables (OKLCH) — Dark Mode

| Role | Variable | Value | Description |
|------|----------|-------|-------------|
| Background | `--background` | `oklch(0.1797 0.0043 308.19)` | Deep purple-black |
| Foreground | `--foreground` | `oklch(0.8109 0 0)` | Light gray text |
| Card | `--card` | `oklch(0.1822 0 0)` | Near-black card |
| Primary | `--primary` | `oklch(0.7214 0.1337 49.98)` | **Brighter amber** |
| Primary Foreground | `--primary-foreground` | `oklch(0.1797 0.0043 308.19)` | Dark bg on primary |
| Secondary | `--secondary` | `oklch(0.5940 0.0443 196.02)` | **Brighter teal** |
| Muted | `--muted` | `oklch(0.252 0 0)` | Dark muted surface |
| Muted Foreground | `--muted-foreground` | `oklch(0.6268 0 0)` | Mid-gray text |
| Accent | `--accent` | `oklch(0.3211 0 0)` | Dark accent surface |
| Border | `--border` | `oklch(0.252 0 0)` | Dark border |

### Chart Colors
| Variable | Light | Dark |
|----------|-------|------|
| `--chart-1` | `oklch(0.594 0.044 196.02)` (teal) | `oklch(0.594 0.044 196.02)` |
| `--chart-2` | `oklch(0.721 0.134 49.98)` (amber) | `oklch(0.721 0.134 49.98)` |
| `--chart-3` | `oklch(0.872 0.086 68.55)` (gold) | `oklch(0.872 0.086 68.55)` |
| `--chart-4` | `oklch(0.627 0 0)` (gray) | `oklch(0.627 0 0)` |
| `--chart-5` | `oklch(0.683 0 0)` (light gray) | `oklch(0.683 0 0)` |

### Theme Config
- **Radius**: `0.75rem`
- **Font Sans**: `Geist Mono, ui-monospace, monospace`
- **Font Mono**: `JetBrains Mono, monospace`
- **Spacing**: `0.25rem`

### Shadows (Dark Matter)
- **2xs/xs**: `0px 1px 4px 0px hsl(0 0% 0% / 0.03)`
- **sm/default**: `0px 1px 4px 0px hsl(0 0% 0% / 0.05), 0px 1px 2px -1px hsl(0 0% 0% / 0.05)`
- **md**: `0px 1px 4px 0px hsl(0 0% 0% / 0.05), 0px 2px 4px -1px hsl(0 0% 0% / 0.05)`
- **lg**: `0px 1px 4px 0px hsl(0 0% 0% / 0.05), 0px 4px 6px -1px hsl(0 0% 0% / 0.05)`
- **xl**: `0px 1px 4px 0px hsl(0 0% 0% / 0.05), 0px 8px 10px -1px hsl(0 0% 0% / 0.05)`
- **2xl**: `0px 1px 4px 0px hsl(0 0% 0% / 0.13)`

### Color Application Rules
- Use `--primary` (warm amber) for CTAs, active states, and brand emphasis
- Use `--secondary` (teal) for secondary actions, links, and supporting accents
- The ElevenLabs "warm stone" button variant should use `--primary` amber tones instead
- Dark mode uses a deep purple-black (`oklch(0.18 0.004 308)`) — not pure black
- All ElevenLabs shadow principles still apply (multi-layer, sub-0.1 opacity) alongside the Dark Matter shadow scale

## 3. Typography Rules

### Font Families
- **Display**: `Waldenburg`, fallback: `Waldenburg Fallback`
- **Display Bold**: `WaldenburgFH`, fallback: `WaldenburgFH Fallback`
- **Body / UI**: `Inter`, fallback: `Inter Fallback`
- **Monospace**: `Geist Mono` or `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas`

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Display Hero | Waldenburg | 48px (3.00rem) | 300 | 1.08 (tight) | -0.96px | Whisper-thin, ethereal |
| Section Heading | Waldenburg | 36px (2.25rem) | 300 | 1.17 (tight) | normal | Light display |
| Card Heading | Waldenburg | 32px (2.00rem) | 300 | 1.13 (tight) | normal | Light card titles |
| Body Large | Inter | 20px (1.25rem) | 400 | 1.35 | normal | Introductions |
| Body | Inter | 18px (1.13rem) | 400 | 1.44–1.60 | 0.18px | Standard reading text |
| Body Standard | Inter | 16px (1.00rem) | 400 | 1.50 | 0.16px | UI text |
| Body Medium | Inter | 16px (1.00rem) | 500 | 1.50 | 0.16px | Emphasized body |
| Nav / UI | Inter | 15px (0.94rem) | 500 | 1.33–1.47 | 0.15px | Navigation links |
| Button | Inter | 15px (0.94rem) | 500 | 1.47 | normal | Button labels |
| Button Uppercase | WaldenburgFH | 14px (0.88rem) | 700 | 1.10 (tight) | 0.7px | `text-transform: uppercase` |
| Caption | Inter | 14px (0.88rem) | 400–500 | 1.43–1.50 | 0.14px | Metadata |
| Small | Inter | 13px (0.81rem) | 500 | 1.38 | normal | Tags, badges |
| Code | Geist Mono | 13px (0.81rem) | 400 | 1.85 (relaxed) | normal | Code blocks |
| Micro | Inter | 12px (0.75rem) | 500 | 1.33 | normal | Tiny labels |
| Tiny | Inter | 10px (0.63rem) | 400 | 1.60 (relaxed) | normal | Fine print |

### Principles
- **Light as the hero weight**: Waldenburg at 300 is the defining typographic choice. Where other design systems use bold for impact, ElevenLabs uses lightness — thin strokes that feel like audio waveforms, creating intrigue through restraint.
- **Positive letter-spacing on body**: Inter uses +0.14px to +0.18px tracking across body text, creating an airy, well-spaced reading rhythm that contrasts with the tight display tracking (-0.96px).
- **WaldenburgFH for emphasis**: A bold (700) uppercase variant of Waldenburg appears only in specific CTA button labels with 0.7px letter-spacing — the one place where the type system gets loud.
- **Monospace as ambient**: Geist Mono at relaxed line-height (1.85) for code blocks feels unhurried and readable.

## 4. Component Stylings

### Buttons

**Primary Black Pill**
- Background: `#000000`
- Text: `#ffffff`
- Padding: 0px 14px
- Radius: 9999px (full pill)
- Use: Primary CTA

**White Pill (Shadow-bordered)**
- Background: `#ffffff`
- Text: `#000000`
- Radius: 9999px
- Shadow: `rgba(0,0,0,0.4) 0px 0px 1px, rgba(0,0,0,0.04) 0px 4px 4px`
- Use: Secondary CTA on white

**Warm Stone Pill**
- Background: `rgba(245, 242, 239, 0.8)` (warm translucent)
- Text: `#000000`
- Padding: 12px 20px 12px 14px (asymmetric)
- Radius: 30px
- Shadow: `rgba(78, 50, 23, 0.04) 0px 6px 16px` (warm-tinted)
- Use: Featured CTA, hero action — the signature warm button

**Uppercase Waldenburg Button**
- Font: WaldenburgFH 14px weight 700
- Text-transform: uppercase
- Letter-spacing: 0.7px
- Use: Specific bold CTA labels

### Cards & Containers
- Background: `#ffffff`
- Border: `1px solid #e5e5e5` or shadow-as-border
- Radius: 16px–24px
- Shadow: multi-layer stack (inset + outline + elevation)
- Content: product screenshots, code examples, audio waveform previews

### Inputs & Forms
- Textarea: padding 12px 20px, transparent text at default
- Select: white background, standard styling
- Radio: standard with tw-ring focus
- Focus: `var(--tw-ring-offset-shadow)` ring system

### Navigation
- Clean white sticky header
- Inter 15px weight 500 for nav links
- Pill CTAs right-aligned (black primary, white secondary)
- Mobile: hamburger collapse at 1024px

### Image Treatment
- Product screenshots and audio waveform visualizations
- Warm gradient backgrounds in feature sections
- 20px–24px radius on image containers
- Full-width sections alternating white and light gray

### Distinctive Components

**Audio Waveform Sections**
- Colorful gradient backgrounds showcasing voice AI capabilities
- Warm amber, blue, and green gradients behind product demos
- Screenshots of the ElevenLabs product interface

**Warm Stone CTA Block**
- `rgba(245,242,239,0.8)` background with warm shadow
- Asymmetric padding (more right padding)
- Creates a physical, tactile quality unique to ElevenLabs

## 5. Layout Principles

### Spacing System
- Base unit: 8px
- Scale: 1px, 3px, 4px, 8px, 9px, 10px, 11px, 12px, 16px, 18px, 20px, 24px, 28px, 32px, 40px

### Grid & Container
- Centered content with generous max-width
- Single-column hero, expanding to feature grids
- Full-width gradient sections for product showcases
- White card grids on light gray backgrounds

### Whitespace Philosophy
- **Apple-like generosity**: Massive vertical spacing between sections creates a premium, unhurried pace. Each section is an exhibit.
- **Warm emptiness**: The whitespace isn't cold — the warm stone undertones and warm shadows give empty space a tactile, physical quality.
- **Typography-led rhythm**: The light-weight Waldenburg headings create visual "whispers" that draw the eye through vast white space.

### Border Radius Scale
- Minimal (2px): Small links, inline elements
- Subtle (4px): Nav items, tab panels, tags
- Standard (8px): Small containers
- Comfortable (10px–12px): Medium cards, dropdowns
- Card (16px): Standard cards, articles
- Large (18px–20px): Featured cards, code panels
- Section (24px): Large panels, section containers
- Warm Button (30px): Warm stone CTA
- Pill (9999px): Primary buttons, navigation pills

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (Level 0) | No shadow | Page background, text blocks |
| Inset Edge (Level 0.5) | `rgba(0,0,0,0.075) 0px 0px 0px 0.5px inset, #fff 0px 0px 0px 0px inset` | Internal border definition |
| Outline Ring (Level 1) | `rgba(0,0,0,0.06) 0px 0px 0px 1px` + `rgba(0,0,0,0.04) 0px 1px 2px` + `rgba(0,0,0,0.04) 0px 2px 4px` | Shadow-as-border for cards |
| Card (Level 2) | `rgba(0,0,0,0.4) 0px 0px 1px, rgba(0,0,0,0.04) 0px 4px 4px` | Button elevation, prominent cards |
| Warm Lift (Level 3) | `rgba(78,50,23,0.04) 0px 6px 16px` | Featured CTAs — warm-tinted |
| Focus (Accessibility) | `var(--tw-ring-offset-shadow)` blue ring | Keyboard focus |

**Shadow Philosophy**: ElevenLabs uses the most refined shadow system of any design system analyzed. Every shadow is at sub-0.1 opacity, many include both outward cast AND inward inset components, and the warm CTA shadows use an actual warm color (`rgba(78,50,23,...)`) rather than neutral black. The inset half-pixel borders (`0px 0px 0px 0.5px inset`) create edges so subtle they're felt rather than seen — surfaces define themselves through the lightest possible touch.

## 7. Do's and Don'ts

### Do
- Use Waldenburg weight 300 for all display headings — the lightness IS the brand
- Apply multi-layer shadows (inset + outline + elevation) at sub-0.1 opacity
- Use warm stone tints (`#f5f2ef`, `rgba(245,242,239,0.8)`) for featured elements
- Apply positive letter-spacing (+0.14px to +0.18px) on Inter body text
- Use 9999px radius for primary buttons — pill shape is standard
- Use warm-tinted shadows (`rgba(78,50,23,0.04)`) on featured CTAs
- Keep the page predominantly white with subtle gray section differentiation
- Use WaldenburgFH bold uppercase ONLY for specific CTA button labels

### Don't
- Don't use bold (700) Waldenburg for headings — weight 300 is non-negotiable
- Don't use heavy shadows (>0.1 opacity) — the ethereal quality requires whisper-level depth
- Don't use cool gray borders — the system is warm-tinted throughout
- Don't skip the inset shadow component — half-pixel inset borders define edges
- Don't apply negative letter-spacing to body text — Inter uses positive tracking
- Don't use sharp corners (<8px) on cards — the generous radius is structural
- Don't introduce brand colors — the palette is intentionally achromatic with warm undertones
- Don't make buttons opaque and heavy — the warm translucent stone treatment is the signature

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile | <1024px | Single column, hamburger nav, stacked sections |
| Desktop | >1024px | Full layout, horizontal nav, multi-column grids |

### Touch Targets
- Pill buttons with generous padding (12px–20px)
- Navigation links at 15px with adequate spacing
- Select dropdowns maintain comfortable sizing

### Collapsing Strategy
- Navigation: horizontal → hamburger at 1024px
- Feature grids: multi-column → stacked
- Hero: maintains centered layout, font scales proportionally
- Gradient sections: full-width maintained, content stacks
- Spacing compresses proportionally

### Image Behavior
- Product screenshots scale responsively
- Gradient backgrounds simplify on mobile
- Audio waveform previews maintain aspect ratio
- Rounded corners maintained across breakpoints

## 9. Agent Prompt Guide

### Quick Color Reference
- Background: `var(--background)` — pure white (light) / deep purple-black (dark)
- Text: `var(--foreground)` — dark blue-gray (light) / light gray (dark)
- Primary (amber): `var(--primary)` — warm amber for CTAs, brand, focus rings
- Secondary (teal): `var(--secondary)` — teal for secondary actions and accents
- Muted text: `var(--muted-foreground)` — gray
- Border: `var(--border)` — light gray (light) / dark gray (dark)

### Example Component Prompts
- "Create a hero on white background. Headline at 48px Waldenburg weight 300, line-height 1.08, letter-spacing -0.96px, foreground text. Subtitle at 18px Inter weight 400, line-height 1.60, letter-spacing 0.18px, muted-foreground. Two pill buttons: primary amber (9999px, bg-primary text-primary-foreground) and secondary teal (9999px, bg-secondary text-secondary-foreground)."
- "Design a card: bg-card, 20px radius. Shadow from the Dark Matter scale (shadow-md). Title at 32px Waldenburg weight 300, body at 16px Inter weight 400 letter-spacing 0.16px, text-muted-foreground."
- "Build a primary pill button: bg-primary text-primary-foreground, 9999px radius, shadow-sm. Text at 15px Inter weight 500."
- "Create an uppercase CTA label: 14px WaldenburgFH weight 700, text-transform uppercase, letter-spacing 0.7px, text-primary."
- "Design navigation: white sticky header. Inter 15px weight 500. Primary amber pill CTA right-aligned. Border-bottom: border."

### Iteration Guide
1. Use Tailwind CSS variables (`bg-primary`, `text-foreground`, etc.) — never hardcode hex values
2. Waldenburg 300 for headings — never bold, the lightness is the identity
3. Use Dark Matter shadow scale (`shadow-sm` through `shadow-xl`) for elevation
4. Positive letter-spacing on Inter body (+0.14px to +0.18px) — the airy reading quality
5. Primary amber CTA is the signature — `bg-primary text-primary-foreground` with `shadow-md`
6. Pill (9999px) for buttons, generous radius (16px–24px) for cards
7. Dark mode uses deep purple-black, not pure black — respect the Dark Matter dark palette
