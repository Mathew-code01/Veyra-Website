# VEYRA Cross-Platform Motion Reference Catalog & Specification

This document records VEYRA's motion design research, selection rationale, and shared animation tokens across **VEYRA Website** (`veyra-website`) and **VEYRA Desktop** (`Veyra`).

It translates insights from public MotionSites references and product engineering benchmarks (Apple, Linear, Raycast, Stripe) into original, maintainable implementations using the libraries already installed in each repository.

---

## 1. Design Philosophy

- **One brand, two interaction contexts**:
  - **VEYRA Website (`veyra-website`)** uses editorial choreography, scroll-linked storytelling (`GSAP ScrollTrigger` + `framer-motion`/`motion`), interactive product state machines, and spatial desktop stage layering so first-time visitors immediately see what the copilot does during an interview.
  - **VEYRA Desktop (`Veyra`)** is a live productivity instrument people rely on during real interviews. Motion must be **calm, crisp, deterministic, and unobtrusive**—built with lightweight CSS transitions and keyframe primitives (`client/src/styles/experience.css` + `globals.css`) that never distract, cover the interview window, or lag on modest hardware.
- **Purpose over decoration**: Every transition clarifies state (idle → listening → thinking → suggestion ready → paused), spatial hierarchy (desktop app beneath the floating overlay), or user control (mic/screen off by default).
- **Accessible by default**: Every animated primitive and sequence honors `prefers-reduced-motion: reduce`.

---

## 2. Motion Reference Catalog

| Reference | Purpose | Trigger | Movement | Timing | Easing | Layers | Interaction | Technology | VEYRA Adaptation |
|---|---|---|---|---|---|---|---|---|---|
| **MotionSites — Vocari Hero** (`/design/vocari-hero`) + **Raycast** | Communicate real-time voice copilot presence and floating UI overlays cleanly | Load + interactive overlay state selection | Stacked UI cards elevate subtly over dark backdrop; live audio bar meter modulates vertically; suggestion card streams in | `450ms–780ms` hero entrance, `180ms` state swap | `[0.22, 1, 0.36, 1]` editorial ease-out | Background call/work frame, subtle waveform aura, foreground floating overlay | Switch states (`idle` / `listening` / `thinking` / `answer` / `paused`) + toggle context signals without fake capture | `framer-motion` `AnimatePresence` + `layoutId` + CSS bars | Website `/live-copilot` interactive overlay workbench & Hero floating stage; Desktop `CopilotOverlay` compact state strip |
| **MotionSites — Strata AI** (`/design/strata-ai`) + **Linear** | Explain structured capability layers (Context, Voice, Modes, AI Routing) without flat stacked cards | Scroll into view + segment selection | Layered translucent/bordered planes shift Z/Y depth slightly (`8px–14px`); active layer highlights with hairline indigo stroke | `280ms` switch, `560ms` scroll reveal | `[0.22, 1, 0.36, 1]` | Subtle grid backdrop, mid card stack, crisp data labels | Click/keyboard-select AI mode (`VEYRA Cloud`, `BYOK`, `Local Ollama`, `Hybrid`) to inspect real constraints | `framer-motion` shared layout + hairline borders | Website `/ai-configuration` interactive routing & capability explorer; Homepage AI layer comparisons |
| **MotionSites — Draftwise** (`/design/draftwise`) + **Stripe** | Show grounded prompt → evidence retrieval → crisp output generation | Hover / step progression / click | Editorial contrast between dark analytical workspace and crisp paper sheet; prompt tokens & cited evidence slide (`10px`) with subtle highlight sweep | `220ms–480ms` staggered by `55ms` | `[0.22, 1, 0.36, 1]` | Surface canvas, evidence chips, generated answer stream | Step through interviewer question → local evidence match → structured guidance | `framer-motion` + CSS keyframe clip lines (`ClipLine`) | Website homepage `LiveSessionStory` & `MidConversation` bento showcase |
| **MotionSites — Corvana AI** (`/design/corvana-ai`) + **Linear** | Establish immediate trust around local-first hardware & privacy controls | Mount / expand details / state change | Crisp pill badges, calm height accordion expand, tabular readiness counters | `180ms–260ms` | `cubic-bezier(0.2, 0.75, 0.25, 1)` | Flat high-contrast `#FFFFFF` card on `#F7F8FC` / `#F5F6FA` canvas | Expandable privacy guarantees & desktop readiness indicators | `framer-motion` accordion + CSS transitions | Website `PrivacyAdvantage` interactive guarantees & `/download` verification; Desktop `UpdatesSettings` & `PrivacySettings` |
| **MotionSites — Solace FAQ** (`/design/solace-faq`) | Keep dense technical/privacy Q&A scannable inside a high-contrast structured band | Sticky scroll + category click + accordion toggle | Active category indicator (`layoutId`) glides vertically; answer panel height interpolates cleanly without layout snap | `240ms` spring nav indicator, `260ms` accordion | Spring `{ stiffness: 420, damping: 32 }` | Micro-dot radial texture at low opacity, sticky index col, accordion stack | Keyboard & click switching across FAQ categories | `framer-motion` `layoutId` + sticky container | Website `FaqSplit` sticky category rail & accordion transitions |
| **MotionSites — Wayfinder** (`/design/wayfinder`) & **Apple** Scroll Storytelling | Maintain continuous visual rhythm and refined interactive affordances across sections | Scroll progress + link hover/focus | Header/footer links draw hairline underline left-to-right (`scaleX(0 -> 1)`); pinned 6-scene interview arc translates desktop preview smoothly across stages | Link `240ms`; Pinned narrative scrubbed (`scrub: 0.75`) | `power2.out` / `cubic-bezier(0.22, 1, 0.36, 1)` | Scroll-pinned stage (`#0B1330`), ambient glow shifted per stage, interactive scene selector | Scrub or jump between all 6 interview workflow steps | `GSAP` + `ScrollTrigger` (`gsap.matchMedia()`) + CSS underline pseudo-element | Website `InterviewJourney` pinned arc & `veyra-link-underline` nav affordance; subtle bridge accents |

---

## 3. Shared Motion Tokens & Curves

Both `veyra-website` and `Veyra` share the same foundational timing scale and easing philosophy so the web experience and the desktop application feel designed by one team:

| Token | Value | Usage |
|---|---|---|
| `duration-instant` | `80ms–100ms` | Button press (`scale(0.985)`), micro hover state changes |
| `duration-fast` | `160ms` | Desktop active indicator shifts, tooltip/chip reveals, overlay pill switches |
| `duration-base` | `260ms–280ms` | Panel expands, Desktop view & Settings tab enter (`workspace-arrive`), accordion transitions |
| `duration-slow` | `480ms–560ms` | Website scroll reveals, interactive demo scene crossfades |
| `duration-cinematic` | `780ms` | Website hero `ClipLine` headline entrance & masked screenshot reveals |
| `ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Website entrances, masked wipes, underline draws |
| `ease-product` | `cubic-bezier(0.2, 0.75, 0.25, 1)` | Desktop view transitions, modals, drawers, Practice & Live Copilot stage transitions |

### Desktop-Specific Constraints (`Veyra`)
1. **No bounce or elastic overshoot** during Live Copilot sessions or in `CopilotOverlay`.
2. **Compact overlay invariance**: Expanding/collapsing settings or switching overlay states must never widen/tall-jump the floating window across an interview call.
3. **Zero heavy runtime blur loops or WebGL backgrounds**: Uses GPU-composited `transform`, `opacity`, and subtle hairline borders.
4. **Reduced motion**: CSS media query `@media (prefers-reduced-motion: reduce)` reduces durations to `0.01ms` while keeping focus rings and semantic status badges intact.

---

## 4. Technology Mapping

- **Website (`C:\Users\MATTHEW\Desktop\veyra-website`)**:
  - `framer-motion` / `motion`: `ClipLine`, `StaggerGrid`, `ScrollReveal`, `AnimatePresence`, `layoutId` tab rails, `InteractiveCopilotWorkbench`, `InteractiveAiRouter`.
  - `gsap` + `@gsap/react` (`ScrollTrigger`): Scroll-pinned 6-scene `InterviewJourney` wrapped in `gsap.matchMedia()` so desktop scrubbing respects `(prefers-reduced-motion: reduce)`.
  - CSS `@keyframes` (`src/app/globals.css`): `.veyra-clip-line`, `.veyra-link-underline`, `.veyra-lifecycle-line`.
- **Desktop (`C:\Users\MATTHEW\Desktop\Veyra`)**:
  - Pure CSS tokens & keyframes (`client/src/styles/globals.css` + `client/src/styles/experience.css`): `.veyra-view-enter`, `.veyra-stagger`, `.veyra-tab-panel`, `.veyra-nav-pill`, `.veyra-overlay-enter`, `.veyra-stage-switch`, `.veyra-audio-bars`, `.veyra-status-live` (no extra heavy JS animation dependency shipped inside Electron bundle).
