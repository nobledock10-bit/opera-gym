# ANIMATIONS.md — Minimalist Motion & Micro-Interactions

## 1. Core Motion Philosophy
- **Feel:** Calm, weighted, and editorial (Apple-style). Every motion should feel intentional and physical—never bouncy, springy, or distracting.
- **Performance First:** Animate only GPU-accelerated properties (`transform`, `opacity`, `filter`). Never animate `width`, `height`, `top`, `left`, or `margin`.
- **Restraint:** Prefer pure CSS / Tailwind transitions for hover, focus, and tap states. Use lightweight `IntersectionObserver` (or Framer Motion if already installed) only for scroll-triggered reveals.

---

## 2. Timing & Easing Tokens
- **Primary Smooth Ease (Default):** `cubic-bezier(0.22, 1, 0.36, 1)` — smooth deceleration with zero overshoot.
- **Subtle Exit Ease:** `cubic-bezier(0.4, 0, 1, 1)`
- **Durations:**
  - Micro-interactions (buttons, links, active taps): `150ms–200ms`
  - Cards, borders, and surface shifts: `300ms`
  - Image hover zoom & scroll reveals: `500ms–700ms`
  - Hero / page entrance: `700ms–900ms`

---

## 3. Image Interactions (Hover & Mobile Touch)
- **Container Rule:** Every animated image **must** be wrapped in an `overflow-hidden` container with matching border-radius so scaling never breaks layout or bleeds outside.
- **Desktop Hover:** Apply a slow, subtle zoom (`group-hover:scale-[1.03]`, `duration-700`, `ease-[cubic-bezier(0.22,1,0.36,1)]`).
- **Mobile Touch / Tap:** Since mobile has no hover, add responsive tactile feedback using `active:scale-[0.98]` (on the card/wrapper) or a subtle brightness shift (`active:brightness-95`, `duration-150`).
- **Optional Subtle Vignette Shift:** On dark cards with text over images, slightly lighten or deepen the gradient overlay on hover (`duration-500`) to keep text crisp.

---

## 4. Cards & Bento Containers
- **Hover State:** Keep cards grounded. Use a subtle border highlight (e.g., `hover:border-white/25` on dark or `hover:border-black/15` on light) and a minimal vertical lift (`hover:-translate-y-0.5` or `-translate-y-1`, `duration-300`).
- **No Clutter:** Avoid heavy drop-shadow explosions, neon glows, or 3D tilt gimmicks.
- **Touch Feedback:** `active:scale-[0.99]` for clickable cards.

---

## 5. Buttons, Links & Navigation
- **Primary & Secondary Buttons:**
  - Smooth color/opacity transition (`transition-all duration-200`).
  - Subtle tactile press on click/tap: `active:scale-[0.97]`.
  - If the button has an arrow/chevron icon (`→` or `↗`), nudge it slightly on hover (`group-hover:translate-x-0.5` or `group-hover:-translate-y-0.5`, `duration-200`).
- **Text Links:** Subtle opacity shift or clean underline reveal (`duration-200`).
- **Sticky Navbar:** Smooth backdrop-blur and background opacity transition (`duration-300`) when the user scrolls past the top hero area.

---

## 6. Scroll Reveals (Viewport Entry)
- **Animation:** Start at `opacity: 0` and `translateY(16px)` → animate to `opacity: 1` and `translateY(0)`.
- **Duration & Curve:** `600ms` using `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Stagger:** For grids (like facility cards, features, or pricing), stagger sibling items by `60ms–80ms` max so the page never feels slow.
- **Trigger Once:** Always animate **only once** when entering the viewport (`once: true`, threshold ~`0.15`). Never hide elements again when scrolling back up.
- **Above the Fold:** Hero headline, primary CTA, and hero background must load immediately without waiting for scroll triggers.

---

## 7. Modals, Drawers & Mobile Menu
- **Backdrop:** Fade in/out (`opacity 0 → 1`, `duration-200`).
- **Panel / Sheet:** Subtle scale (`scale-95 → scale-100`) or smooth slide-in (`duration-300`, primary smooth ease).

---

## 8. Accessibility (Mandatory)
- Strictly respect `prefers-reduced-motion: reduce`:
  - Disable all `transform` movement (zooms, slides, lifts, parallax).
  - Replace scroll slides with instant visibility or a minimal `150ms` opacity fade.
  - Pause background videos when reduced motion is enabled.