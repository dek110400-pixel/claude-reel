/**
 * Scene layouts and the moments the pointer interacts with them.
 * Scene-local pixels on the 1080×1920 screen, scene-local frames.
 * Shared by the scenes and by the pointer script (src/world/cursor.ts).
 */

// ── 04 Docs + Slides ─────────────────────────────────────────────────────────
export const DECK = {
  top: 1010,
  w: 400,
  h: 225,
  gap: 28,
  speed: 3.2, // carousel px per frame
  grabIndex: 1, // which slide the pointer grabs
  grabAt: 60,
  centerAt: 70, // slide reaches the centre
  fillFrom: 72, // slide starts filling the screen
  fillTo: 88,
} as const;
/** x of slide k in the carousel (scene-local) at frame f. */
export const deckX = (k: number, f: number) => 60 + 60 + k * (DECK.w + DECK.gap) - f * DECK.speed;

// ── 05 Sheets + Dashboard ────────────────────────────────────────────────────
export const DASH = { left: 100, top: 250, width: 880, height: 1060 } as const;
export const GRID = { left: 140, top: 300, colW: [150, 160, 160, 160, 160], rowH: 58, rows: 6 } as const;
export const gridColX = (c: number) => GRID.left + GRID.colW.slice(0, c).reduce((a, b) => a + b, 0);
export const gridCellCenter = (c: number, r: number) => ({
  x: gridColX(c) + GRID.colW[c] / 2,
  y: GRID.top + GRID.rowH * (r + 1) + GRID.rowH / 2, // r = 0..5 data rows (header above)
});
export const SHEET = {
  selectFrom: 16,
  selectTo: 28,
  selectCol: 1,
  fly: 31,
  kpi: [38, 62] as const,
  flickAt: 56,
  flickTo: 64,
} as const;

// ── 06 Research ──────────────────────────────────────────────────────────────
export const SEARCH = { left: 110, top: 290, width: 800, height: 100, clickAt: 3 } as const;
export const PARA = { left: 110, top: 700, width: 800, height: 400, lineY0: 760, lineGap: 100 } as const;
export const badgeCenter = (i: number) => ({ x: PARA.left + PARA.width - 48 - 30, y: PARA.lineY0 + i * PARA.lineGap });
export const RESEARCH = { badgeClick: 60, morphTo: 74 } as const;

// ── 07 Connectors ────────────────────────────────────────────────────────────
export const HUB = { x: 510, y: 760, d: 260 } as const;
export const ORBIT_R = 330;
export const orbitAngle = (i: number, f: number) => ((-90 + i * 90 + f * 0.8) * Math.PI) / 180;
export const orbitPos = (i: number, f: number) => ({
  x: HUB.x + Math.cos(orbitAngle(i, f)) * ORBIT_R,
  y: HUB.y + Math.sin(orbitAngle(i, f)) * ORBIT_R,
});
export const APPS = { grabIndex: 2, grabAt: 48, card: 150 } as const;

// ── 08 Memory + Projects ─────────────────────────────────────────────────────
export const WIN = { left: 100, top: 270, width: 880, height: 980, sidebar: 290 } as const;
export const projectRow = (i: number) => ({ x: WIN.left + 24, y: WIN.top + 130 + i * 72, w: WIN.sidebar - 48, h: 60 });
export const MEMORY = { drop: 0, noteLand: 26, checkAt: 34, shrinkFrom: 42, sleepAt: 54 } as const;

// ── 09 Agent ─────────────────────────────────────────────────────────────────
export const BROWSER = { left: 100, top: 440, width: 420, height: 760 } as const;
export const TASKS = { left: 540, top: 440, width: 400, height: 760 } as const;
export const FIELDS = [
  { label: "Name", value: "Launch team", y: 640 },
  { label: "Date", value: "Friday", y: 790 },
  { label: "Guests", value: "120", y: 940 },
] as const;
export const SUBMIT = { x: BROWSER.left + 210, y: 1110 } as const;
export const AGENT = {
  fieldClick: [4, 18, 32] as const,
  submitClick: 46,
  taskChecks: [14, 28, 42, 52] as const,
  wakeAt: 56,
} as const;

// ── 10 Voice ─────────────────────────────────────────────────────────────────
export const VOICE = { micClick: 7 } as const;
/** Mic button centre in scene-local px (phone at PHONE_POS). */
export const MIC = { x: 250 + 14 + 196, y: 222 + 14 + 930 } as const;

// ── 11 Outro (screen space) ──────────────────────────────────────────────────
export const OUTRO_T = { dive: 25, diveEnd: 34, mark: 33, tagline: 39, url: 45 } as const;
