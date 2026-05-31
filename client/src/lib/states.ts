/* ============================================================
   INNER WAKE — Canonical State Descriptions
   These strings are LOCKED. Never modify them to soften
   "negative" states. Tight and Restless are felt-states
   to be honored, not problems to be fixed.
   Voice doctrine: no toxic positivity. Use verbatim.
   ============================================================ */

export interface OrbState {
  id: string;
  label: string;
  tagline: string;
  description: string;
  sigil: string;
  orbImage: string;
  orbVideo: string;
  // Color temperature for the ambient glow around the orb
  glowColor: string;
  // Animation character
  animationClass: string;
}

export const ORB_STATES: OrbState[] = [
  {
    id: "tight",
    label: "Tight",
    tagline: "Contracted, holding on",
    description: "Contracted. Focused. Holding energy close.",
    sigil: "◉",
    orbImage: "/manus-storage/Tight_2a6ba914.webp",
    orbVideo: "/manus-storage/TightMotion_2838a39c.mp4",
    glowColor: "rgba(180, 60, 20, 0.35)",
    animationClass: "orb-tight",
  },
  {
    id: "restless",
    label: "Restless",
    tagline: "Agitated, in motion",
    description: "Agitated. Unsettled. Energy in motion.",
    sigil: "◈",
    orbImage: "/manus-storage/Restless_7161f4ed.webp",
    orbVideo: "/manus-storage/Restless_Motion_202605311028_a26e547d.mp4",
    glowColor: "rgba(220, 140, 20, 0.4)",
    animationClass: "orb-restless",
  },
  {
    id: "flat",
    label: "Flat",
    tagline: "Steady, present",
    description: "Steady. Even. Balanced and calm.",
    sigil: "○",
    orbImage: "/manus-storage/Flat_2a351f5d.webp",
    orbVideo: "/manus-storage/Flat_Motion_202605311034_3cf99507.mp4",
    glowColor: "rgba(180, 140, 40, 0.25)",
    animationClass: "orb-flat",
  },
  {
    id: "open",
    label: "Open",
    tagline: "Expansive, available",
    description: "Expansive. Receptive. Open and available.",
    sigil: "◎",
    orbImage: "/manus-storage/Open_c10cc755.webp",
    orbVideo: "/manus-storage/Open_Motion_202605311037_7ee94840.mp4",
    glowColor: "rgba(212, 168, 67, 0.45)",
    animationClass: "orb-open",
  },
  {
    id: "flowing",
    label: "Flowing",
    tagline: "In flow, at ease",
    description: "In flow. Effortless. Aligned and at ease.",
    sigil: "✦",
    orbImage: "/manus-storage/Flowing_0a9ddd22.webp",
    orbVideo: "/manus-storage/Flowing_motion_202605311043_fbccd786.mp4",
    glowColor: "rgba(240, 200, 80, 0.55)",
    animationClass: "orb-flowing",
  },
];

export const DEFAULT_STATE = ORB_STATES[3]; // Open — the neutral/default state
export const MASTER_MARK = "/manus-storage/MasterMark_e38f8481.webp";
export const ORB_POSTER = "/manus-storage/orb-poster_9b12e367.jpg";

// Video assets mapped to hero contexts
export const ORB_VIDEOS = {
  hero: "/manus-storage/breathe-dark_78d4a7fa.mp4",       // Main hero loop — breathing on dark bg
  heroGold: "/manus-storage/breathe-gold_56edbdd9.mp4",   // Gold breathing rhythm
  breathe: "/manus-storage/breathe_5a1fa798.mp4",          // Standard breathe
  morph: "/manus-storage/morph_2b98d4a8.mp4",              // State transition morphing
  expand: "/manus-storage/expand_a4f3fc78.mp4",            // Expanding / opening
};
