# InnerWake Marketing Site — Design Brainstorm

## Three Design Directions

<response>
<probability>0.07</probability>
<idea>

**Design Movement:** Void Luminism — the aesthetic of deep space observation, where light is precious and darkness is the canvas.

**Core Principles:**
1. Darkness as presence, not absence — the deep void is the home, not the container
2. Every element earns its light — only what matters glows
3. Atmospheric depth through layered translucency and blur
4. Sacred geometry as the only ornamentation

**Color Philosophy:**
- Background: `#05040a` (near-black with a violet undertone — not pure black, which feels dead)
- Orb warm core: `#f5c842` → `#e8883a` (amber to burnt gold)
- Orb outer glow: `#c4622d` with opacity fade
- Text: `#f0ece0` (warm off-white, like aged paper)
- Accent gold: `#d4a843`
- Muted text: `#7a7060`
- Particle stars: `#ffffff` at 10–40% opacity

**Layout Paradigm:**
- Full-bleed vertical scroll with each section taking 100vh minimum
- No gutters or containers — content floats in the void
- Text placed asymmetrically — sometimes far left, sometimes centered, never in a grid
- Horizontal scroll for the Five Currents section using CSS scroll-snap

**Signature Elements:**
1. The breathing orb — WebGL canvas, cursor-reactive, scroll-reactive
2. Drifting particle starfield — 200–400 particles, slow Perlin noise drift
3. Sacred geometry glyphs (◉ ◈ ○ ◎ ✦) as section punctuation

**Interaction Philosophy:**
- Everything responds to presence, not clicks
- Cursor proximity changes orb warmth and size
- Scroll position shifts orb color temperature
- No hover states that feel like "buttons" — everything feels like touching light

**Animation:**
- Orb: CSS keyframe breathing (scale 1.0 → 1.04 → 1.0, 4s ease-in-out infinite)
- Particles: requestAnimationFrame canvas loop with Perlin noise
- Section reveals: Intersection Observer → opacity 0 to 1 + translateY(20px) to 0, 800ms ease-out
- Stagger: 80ms between sibling elements
- Scroll-linked: orb color shifts via CSS custom property updated on scroll

**Typography System:**
- Display: Cormorant Garamond 300 italic — for hero taglines and section headers
- Display bold: Cormorant Garamond 600 — for "Inner Wake" wordmark
- Body: Cormorant Garamond 400 — for paragraphs (matches app)
- Labels/caps: Inter 300 letter-spacing 0.3em — for small caps labels
- Scale: 11px label → 16px body → 24px subhead → 48px display → 80px hero

</idea>
</response>

<response>
<probability>0.06</probability>
<idea>

**Design Movement:** Contemplative Brutalism — raw structure softened by warmth, like a monastery built from stone that catches afternoon light.

**Core Principles:**
1. Structure is visible but not aggressive
2. Warmth lives in the typography, not the layout
3. Negative space is the primary design element
4. Motion is slow, deliberate, inevitable

**Color Philosophy:**
- Background: `#0a0806` (very dark warm brown-black)
- Primary text: `#e8dcc8` (warm cream)
- Gold accent: `#c9933a`
- Section dividers: hairline `#2a2218`
- Orb: amber-gold with deep orange corona

**Layout Paradigm:**
- Asymmetric vertical rhythm — sections alternate between left-heavy and centered
- Large typographic moments with single words at 120px+
- Content never wider than 680px, floating in a 100vw canvas
- Horizontal current cards: fixed-height 100vh panels

**Signature Elements:**
1. Single-word typographic anchors at massive scale
2. Hairline rule dividers with generous padding
3. The five energy state sigils as section markers

**Interaction Philosophy:**
- Interactions feel like turning pages in a book
- Scroll is the primary interaction — no hover tricks
- The orb is the only truly interactive element

**Animation:**
- Slow fade-in reveals, 1200ms
- Parallax: background elements move at 0.3x scroll speed
- Typography: words appear letter by letter on scroll enter

**Typography System:**
- Display: Cormorant Garamond italic at extreme scale
- Body: Cormorant Garamond regular
- Micro: Inter 200 uppercase

</idea>
</response>

<response>
<probability>0.05</probability>
<idea>

**Design Movement:** Quantum Minimalism — the aesthetic of particle physics visualizations, where invisible forces become visible through light trails.

**Core Principles:**
1. The invisible made visible
2. Energy as the organizing principle
3. Precision in every measurement
4. Warmth through amber light, not color fields

**Color Philosophy:**
- Background: `#030507` (near-black blue-black)
- Energy trails: amber `#e8a020` at low opacity
- Text: pure white `#f8f8f8`
- Accent: `#d4891a`

**Layout Paradigm:**
- Centered axis with content radiating outward
- Orb at exact center of every section as through-line
- Grid-free, measurement-based spacing

**Signature Elements:**
1. Energy field lines emanating from orb
2. Precision measurement marks as decorative elements
3. Minimal geometric forms

**Interaction Philosophy:**
- Everything orbits the central orb
- Cursor creates ripple effects in the particle field

**Animation:**
- Particle trails follow cursor
- Orb pulses in sync with a slow heartbeat rhythm

**Typography System:**
- Display: Cormorant Garamond
- Body: Inter 300
- Labels: Inter 200 monospace-style

</idea>
</response>

---

## Chosen Direction: **Void Luminism**

The first direction — Void Luminism — is the clear choice. It most faithfully embodies the brief's instruction that the site should feel like "a quiet creative studio's homepage" rather than a SaaS landing page. The deep void background, precious warm light, and sacred geometry language directly mirror the in-app aesthetic (Cormorant Garamond, amber gold, dark mode). The breathing orb becomes the literal center of gravity for the entire experience.

**Committed design tokens:**
- Background: `#05040a`
- Orb warm: `#f5c842` → `#e8883a`
- Text: `#f0ece0`
- Gold accent: `#d4a843`
- Muted: `#7a7060`
- Font display: Cormorant Garamond (italic for poetry, regular for body)
- Font label: Inter 300 with wide letter-spacing
