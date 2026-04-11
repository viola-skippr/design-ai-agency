@AGENTS.md

# Design System

Follow the design system defined in DESIGN.md for all UI work.

This project uses the **ElevenLabs-inspired design system** (typography, shadows, spacing, layout, component patterns) combined with the **Dark Matter color theme** from tweakcn.

## Key rules
- **Colors**: Use Tailwind CSS variables (`bg-primary`, `text-foreground`, etc.) from the Dark Matter palette. Never hardcode hex colors. Primary = warm amber, Secondary = teal.
- **Typography**: Waldenburg weight 300 for display headings (ethereal, light). Inter for body/UI text. Geist Mono for code.
- **Shadows**: Use the Dark Matter shadow scale (`shadow-sm` through `shadow-xl`). Multi-layer, sub-0.1 opacity.
- **Buttons**: Pill shape (9999px radius). Primary amber CTA, secondary teal.
- **Cards**: 16–24px radius, multi-layer shadow.
- **Dark mode**: Deep purple-black (`oklch(0.18 0.004 308)`), not pure black.
- **Spacing**: 8px base unit, generous whitespace.

See DESIGN.md for the full specification including typography hierarchy, component patterns, layout principles, and agent prompt guide.
