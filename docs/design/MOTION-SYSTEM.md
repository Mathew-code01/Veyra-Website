# VEYRA Cross-Platform Motion System

Shared motion rules across **VEYRA Website** (`veyra-website`) and **VEYRA Desktop** (`Veyra`).

---

## 1. Timing & Easing Tokens

| Token | CSS Variable / Key | Website Value | Desktop Value | Usage |
|---|---|---|---|---|
| `fast` | `--motion-fast` | `160ms` | `160ms` | Pill switches, badge/status feedback, focus transitions |
| `base` | `--motion-base` | `280ms` | `200ms` | Route enter (`workspace-arrive`), settings tab panel, overlay guidance enter |
| `slow` | `--motion-slow` | `480ms` | `320ms` | Practice progress bar fills, expandable disclosure heights |
| `cinematic` | `--motion-cinematic` | `780ms` | `N/A` (omitted) | Hero `ClipLine` reveals, website mask reveals (`veyra-mask-reveal`) |
| `ease-out` | `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | `cubic-bezier(0.22, 1, 0.36, 1)` | Editorial entrances, underline draws, progress bars |
| `ease-emphasized` | `--ease-emphasized` | `cubic-bezier(0.2, 0.75, 0.25, 1)` | `cubic-bezier(0.2, 0.75, 0.25, 1)` | Desktop view switches, tab panels, dialogs |

---

## 2. Responsive & Reduced-Motion Rules

1. **`prefers-reduced-motion: reduce`**:
   - Global CSS rule collapses transitions/animations to `0.01ms` (`globals.css` in both repos).
   - Framer Motion components read `useReducedMotion()` and switch spring/duration transitions to `{ duration: 0 }`.
   - GSAP `InterviewJourney` uses `gsap.matchMedia()` so desktop pinned scroll scenes unmount cleanly when reduced motion is preferred, keeping all scenes legible in normal document flow.
2. **Mobile & Narrow Viewport Fallbacks**:
   - Pointer-tracked 3D stage tilt runs only when `event.pointerType === 'mouse'` and `!reduceMotion`.
   - Pinned scroll storytelling falls back below `900px` to normal vertical progression without sticky locking or horizontal clipping.
3. **Desktop Overlay Invariance**:
   - `CopilotOverlay` uses `.veyra-stage-switch` (`opacity` + `translate3d(0, 5px, 0)`) inside fixed/max-bounded layout containers so new guidance never expands or covers the user's call unexpectedly.

---

## 3. Libraries Used (Zero Unnecessary Additions)

- **Website**: `framer-motion`, `motion`, `gsap` + `@gsap/react`, `lucide-react`, CSS custom properties & keyframes.
- **Desktop**: Pure CSS custom keyframes (`client/src/styles/globals.css`, `experience.css`) + `lucide-react` — zero extra runtime bundle bloat in Electron.
