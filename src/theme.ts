/**
 * THEME — colors, fonts, sizes, motion and timing.
 * Change a value here and the whole spot follows.
 * This file has no imports on purpose: scripts/stills.ts reads it from Node.
 */

// ── Video format ─────────────────────────────────────────────────────────────
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

/** 120 BPM → 1 beat = 0.5 s = 15 frames. Every cut sits on this grid. */
export const BPM = 120;
export const BEAT = (FPS * 60) / BPM; // 15

// ── Palette ──────────────────────────────────────────────────────────────────
export const colors = {
  ivory: "#F5F0E8",
  ivoryLight: "#FBF8F2",
  dark: "#141413",
  terracotta: "#D97757",
  clay: "#C4623F",
  text: "#1F1E1D",
  ui: "#E8E2D6",
  green: "#5A8A5E",
  muted: "#8B857A",
  white: "#FFFFFF",
} as const;

// ── Type ─────────────────────────────────────────────────────────────────────
/** Family names registered by @remotion/google-fonts (see src/fonts.ts). */
export const fonts = {
  serif: "Fraunces, Georgia, serif",
  sans: "Inter, Helvetica, Arial, sans-serif",
} as const;

export const type = {
  caption: 84, // on-screen captions (Fraunces)
  hook: 104, // scene 1 typing line
  ui: 30, // UI body text inside mockups (Inter)
  uiSmall: 24,
} as const;

// ── Shape ────────────────────────────────────────────────────────────────────
export const radius = 24;
export const shadow = {
  soft: "0 40px 90px rgba(31,30,29,0.13), 0 10px 28px rgba(31,30,29,0.08)",
  card: "0 18px 44px rgba(31,30,29,0.10), 0 4px 12px rgba(31,30,29,0.06)",
  lift: "0 60px 120px rgba(31,30,29,0.20), 0 16px 40px rgba(31,30,29,0.10)",
} as const;

// ── Reels / TikTok safe zones (px on the 1080×1920 canvas) ───────────────────
export const safe = {
  top: 220,
  bottom: 380,
  right: 120,
  left: 60, // not required by the platforms, keeps text off the bezel
} as const;

/** Vertical band where captions live: just above the bottom safe line. */
export const captionArea = {
  bottom: HEIGHT - safe.bottom - 20, // last pixel a caption may touch
  left: safe.left + 12,
  right: safe.right + 12,
} as const;

// ── Motion ───────────────────────────────────────────────────────────────────
/** spring() configs. Damping 14–20: confident, never cartoonish. */
export const springs = {
  soft: { damping: 20, stiffness: 110, mass: 1 },
  snappy: { damping: 16, stiffness: 190, mass: 0.8 },
  pop: { damping: 14, stiffness: 160, mass: 0.9 },
} as const;

/** Frames between two words of a caption entering one by one. */
export const WORD_STAGGER = 3;

// ── Timeline ─────────────────────────────────────────────────────────────────
/**
 * Scene lengths in beats (1 beat = 15 frames). Total must be 56 beats = 28 s.
 * `still` = frame inside the scene used for the CI control PNG (the "fullest" moment).
 */
export const SCENES = [
  { id: "01-hook", label: "Hook", beats: 4, still: 46 },
  { id: "02-chat", label: "Chat", beats: 6, still: 82 },
  { id: "03-artifact", label: "Artifact", beats: 6, still: 76 },
  { id: "04-docs-slides", label: "Docs", beats: 6, still: 80 },
  { id: "05-sheets", label: "Sheets", beats: 5, still: 68 },
  { id: "06-research", label: "Research", beats: 5, still: 66 },
  { id: "07-connectors", label: "Apps", beats: 5, still: 62 },
  { id: "08-memory", label: "Memory", beats: 5, still: 64 },
  { id: "09-agent", label: "Agent", beats: 5, still: 64 },
  { id: "10-voice", label: "Voice", beats: 4, still: 40 },
  { id: "11-outro", label: "Outro", beats: 5, still: 70 },
] as const;

export type SceneId = (typeof SCENES)[number]["id"];

/** Computed timing: start frame and duration (frames) for every scene. */
export const TIMELINE = SCENES.reduce<
  { id: SceneId; label: string; from: number; duration: number; still: number }[]
>((acc, s) => {
  const from = acc.length ? acc[acc.length - 1].from + acc[acc.length - 1].duration : 0;
  acc.push({ id: s.id, label: s.label, from, duration: s.beats * BEAT, still: s.still });
  return acc;
}, []);

export const DURATION_IN_FRAMES = TIMELINE.reduce((n, s) => n + s.duration, 0); // 840

/** Last frames held completely still so the Reel loops cleanly. */
export const END_HOLD = 12;
