# VEYRA Design System

## 1. Brand Foundation
VEYRA uses a light-first, crisp software-tool visual language grounded in the recovered Figma foundation and real VEYRA Desktop UI, paired with ParakeetAI-level editorial section cadence, bento cards, dark contrast bands, and interactive product showcases.

## 2. Color Tokens
- **Navy (Dark Bands & Primary Ink)**: `#0B1330` (`rgb(11 19 48)`)
- **Ink (Headings)**: `#0F1B3D` (`rgb(15 27 61)`)
- **Secondary Ink (Body)**: `#3B4766` (`rgb(59 71 102)`)
- **Muted Text**: `#6B7694` (`rgb(107 118 148)`)
- **Line / Border**: `#E4E7F0` (`rgb(228 231 240)`)
- **Canvas (Soft Section Ground)**: `#F7F8FC` (`rgb(247 248 252)`)
- **Brand Primary (Indigo)**: `#6B4FE0` (`rgb(107 79 224)`)
- **Brand Hover**: `#5638C4` (`rgb(86 56 196)`)
- **Brand Soft (Badges / Pills)**: `#F5F2FF` (`rgb(245 242 255)`)
- **Success**: `#1F8A5B`
- **Warning**: `#9A6200`
- **Error**: `#C23B3B`
- **Info**: `#2B6CB0`

## 3. Typography
- **Font Family**: `Geist` (`--font-sans`), fallback `Inter, system-ui, sans-serif`
- **Hero Display (H1)**: `40px/46px` mobile → `60px/66px` desktop (`font-bold`, `tracking-tight`)
- **Section Heading (H2)**: `28px/36px` mobile → `40px/48px` desktop (`font-bold`, `tracking-tight`)
- **Card / Subheading (H3)**: `18px–24px` (`font-semibold`)
- **Body**: `15px–17px` (`leading-[1.65]`)
- **Label / Eyebrow**: `12px` (`font-semibold uppercase tracking-[0.14em]`)

## 4. Layout & Grid
- **Max Container**: `1280px` (`max-w-[1280px]`), marketing outer `1440px`
- **Horizontal Padding**: `20px` mobile (`px-5`), `48px` desktop (`min-[700px]:px-12`)
- **Section Vertical Rhythm**: `py-16 min-[900px]:py-24` (`64px` → `96px`)
- **Responsive Breakpoints**: `360px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`

## 5. Components & Surfaces
- **Floating Sticky Header**: `68px` height, clean white/blur bar, centered navigation with Product & Resources dropdowns, `Sign in` + `Get VEYRA` CTA
- **Buttons**: `10px` radius (`rounded-[10px]`), `44px` height (`h-11`), crisp hover & focus-visible rings
- **Bento Cards**: `16px` radius (`rounded-2xl`), `1px solid #E4E7F0`, subtle shadow `0_12px_32px_rgba(15,27,61,0.06)`
- **Dark Contrast Sections**: `#0B1330` ground with `1px solid rgba(255,255,255,0.10)` card borders and `#9A85F5` / `#6B4FE0` accents
- **Product Visuals**: Real VEYRA Desktop screenshots in `/public/images/desktop/` framed in crisp window chrome with explicit captions

## 6. Motion & Accessibility
- Never leave above-the-fold hero elements at `opacity: 0` on initial SSR/hydration! Use immediate visible rendering or fast `initial={false}` / GPU-only subtle transforms.
- `prefers-reduced-motion` respected globally in `globals.css` and Framer Motion hooks.
- One clear `<h1>` per page, semantic `<section>` and `<nav>`, minimum `44px` mobile touch targets.
