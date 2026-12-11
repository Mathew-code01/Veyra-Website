# VEYRA 2026 Visual & Motion Research Catalog

This catalog documents VEYRA's design research across **MotionSites** (`https://motionsites.ai/`), flagship product sites (**Apple**, **Linear**, **Raycast**, **Stripe**), and motion engineering primitives (**GSAP ScrollTrigger**, **Motion / Framer Motion**).

All references were inspected via legitimately accessible public previews and descriptions. No paywalls were bypassed and no reference codebases or prompt libraries were copied verbatim.

---

## 1. Selected Reference Matrix

| Reference | Source | Purpose in Composition | Trigger | Movement & Layers | Timing & Easing | VEYRA Adaptation |
|---|---|---|---|---|---|---|
| **Vocari Hero** (`/design/vocari-hero`) | MotionSites | Communicate live AI voice assistance alongside active software context | Page load + interactive pill click | Stacked dark/light UI layers, subtle audio level equalizer bars, floating copilot card gliding (`8px`) over desktop workspace | Hero `450ms–780ms`, tab swap `280ms`, `cubic-bezier(0.22, 1, 0.36, 1)` | Website `/live-copilot` interactive overlay workbench + Homepage Hero floating `live-copilot-overlay.png` layer; Desktop `CopilotOverlay` calm response reveal |
| **Strata AI** (`/design/strata-ai`) | MotionSites | Clarify complex routing / model architecture without static vertical card stacks | Mode click + scroll reveal | Spatial layered diagram planes shifting with restrained indigo/blue/green indicators over an architectural grid canvas | `280ms` state crossfade, subtle hover lift `2px` | Website `/ai-configuration` 3-hop execution path explorer (`Cloud`, `BYOK`, `Local`, `Prep-only`) & `/features#ai` |
| **Draftwise** (`/design/draftwise`) | MotionSites | Express prompt -> grounded evidence retrieval -> concise output clarity | Scroll + beat selection | Editorial contrast between dark workspace context and structured light card; progressive line clipping (`ClipLine`) and staggered evidence chips | `55ms` stagger, `280ms` panel morph, `[0.22, 1, 0.36, 1]` | Website `LiveSessionStory`, `MidConversation`, and `/live-copilot` 4-step session flow |
| **Corvana AI** (`/design/corvana-ai`) | MotionSites | Convey immediate reliability, OS transparency, and trustworthy status metrics | Mount + toggle | Crisp rounded border pills, calm tabular readouts, non-jitter height transitions on accordions/details | `180ms–260ms`, `cubic-bezier(0.2, 0.75, 0.25, 1)` | Website `/download` release matrix & verification disclosures; Desktop `UpdatesSettings` & `PrivacyAdvantage` |
| **Solace FAQ** (`/design/solace-faq`) | MotionSites | Keep dense Q&A and guardrails readable inside a high-contrast dark band | Sticky scroll + click | Micro-dot halftone texture behind sticky index column and active hairline indicator (`layoutId`) | Spring `{ stiffness: 420, damping: 32 }` | Website `FaqSplit` sticky category rail + `/live-copilot` `.veyra-halftone-dark` guardrail band |
| **Wayfinder** (`/design/wayfinder`) | MotionSites | Unify navigation and footer links with tactile left-to-right draw precision | Hover + `:focus-visible` | Hairline `1px` pseudo-element underline scaling `scaleX(0 -> 1)` from left origin | `240ms`, `cubic-bezier(0.22, 1, 0.36, 1)` | Website `.veyra-link-underline` on Footer and editorial inline navigation links |
| **Apple / Linear / Raycast / Stripe** | Secondary benchmarks | Continuous hero-to-navbar integration, pinned scroll storytelling, compact desktop palette discipline | Scroll (`ScrollTrigger`) + pointer tilt + keyboard focus | Fixed floating navigation pill embedded directly over full-bleed `#FBFAFF` / `#0B1330` hero canvas; 6-scene scrubbed interview narrative (`scrub: 0.75`) | `780ms` hero clip entrance; instant (`0.01ms`) under `prefers-reduced-motion` | Website global fixed pill `<Header />` with unbroken hero continuity; Desktop `AppShell`, `Settings`, `QuestionPractice` transitions |

---

## 2. Selection Rationale & Rejection Criteria

- **Why floating + embedded navigation over stacked sticky blocks**: Stacking `<Header />` in flow created a white strip above hero gradients and architectural grids. Floating `<Header />` over generous hero top padding preserves hero continuity from `y = 0` while remaining accessible during scroll.
- **Why Website vs. Desktop diverge in energy**: Candidates use `Veyra` during live stressful interviews; bouncy springs, background blobs, or continuous pulsing WebGL effects distract or obscure calls. Website uses scroll-linked storytelling (`GSAP ScrollTrigger` + `framer-motion`), while Desktop uses fast `180ms–200ms` CSS transforms with `prefers-reduced-motion: reduce`.
- **What was explicitly rejected**: Generic pulse-glow SaaS templates, repetitive identical slide-up cards across every band, fake mockups claiming covert screen cloaking, and adding extra heavy runtime packages to Electron.
