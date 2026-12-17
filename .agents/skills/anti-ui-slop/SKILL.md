---
name: anti-ui-slop
description: Stop coding agents from shipping generic UI. Define a product-specific design contract, cover real interactive states, and run a hard finish gate.
---

# Anti-UI-Slop Playbook & Finish Gate

## 1. Decide the Interface
- Identify the primary visitor (hiring manager, engineering lead, prospective client), their main task (assessing real engineering capability & shipped work), and the primary action (viewing work / downloading CV / starting a conversation).
- Choose one coherent visual direction grounded in the developer's actual craft (enterprise web systems, Angular/CodeIgniter/Next.js architecture, clean shipping history).
- Establish a clear reading order: orientation -> proof of shipped work -> career trajectory -> technical depth -> direct contact.

## 2. Build Complete States
- Every interactive control must function (no dead links, inert buttons, or fake forms).
- Include feedback states (e.g., copied email confirmation, active filter/tab selection, print/CV download readiness, responsive mobile navigation).
- Define responsive behavior structurally: decide what stacks, collapses, or pins on mobile vs desktop rather than merely shrinking desktop columns.

## 3. Hard Pre-Ship Quality Gate
- [ ] Zero generic SaaS 3-card icon grids or purple/blue neon blobs.
- [ ] Real portfolio data from source repository accurately represented and elevated.
- [ ] Static export (`output: 'export'`) builds cleanly with zero hydration or image errors.
- [ ] Visually inspected in browser across desktop and mobile viewports for clipping, overlap, contrast, and interaction fidelity.
