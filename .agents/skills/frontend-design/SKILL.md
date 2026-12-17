---
name: frontend-design
description: Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.
---

# Frontend Design (Anti-Slop Studio Standard)

Approach this as the design lead at a design studio known for giving every client a distinct visual identity that is not mistaken for anyone else's. Make deliberate, opinionated choices about palette, typography, and layout that are specific to this brief, and take aesthetic risk if justified.

## Ground designs in the subject matter
- Identify the concrete subject, audience, and primary job before designing.
- Build with real content and subject matter throughout — never filler SaaS slogans.

## Typography & Hierarchy
- Use one family or two clearly distinct families; set an intentional type scale following *The Elements of Typographic Style*.
- Keep body copy line lengths under 80 characters.
- **Avoid AI typographic tells**:
  - Accenting a single word in a headline with italic/gradient/color.
  - Using tracked-out ALL-CAPS eyebrow labels above every single heading.
  - Meta strings joined everywhere with middle dots (`A · B · C`) or `WORD — fragment` spaced em-dashes.
  - Appending `→` to every link and button.
  - Numbered markers (`01 / 02 / 03`) unless the content is genuinely chronological or sequential.

## Anti-Slop Palette & Layout Calibration
Do not default to generic AI clusters without explicit brief reason:
1. Warm cream `#F4F1EA` + `#D97757` terracotta Claude-default.
2. Near-black `#0B0B0B` + acid-green or generic purple-indigo SaaS gradients (`from-indigo-500 to-purple-500`).
3. The SaaS-card kit: chopping every piece of content into identical 3-column rounded cards with uniform soft grey shadows and decorative pulsing green status dots.

## Motion & Restraint
- Spend boldness in one memorable place; keep surrounding structure quiet and disciplined.
- Use non-user-triggered motion sparingly (one orchestrated reveal beats scattered fade-up on every card). Motion that answers user interaction (filtering, inspecting, opening, copying) should be crisp and informative, respecting `prefers-reduced-motion`.
- Build to a high quality floor: responsive down to mobile, visible keyboard focus, semantic structure, accessible contrast.
