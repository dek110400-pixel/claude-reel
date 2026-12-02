/**
 * WORLD CAMERA
 * All scenes are screens laid out on one big canvas (WORLD_COLS × WORLD_ROWS).
 * The camera sits on the active scene, travels when a scene enters with "pan",
 * and in the outro pulls back to reveal the whole mosaic.
 */
import { Easing, interpolate } from "remotion";
import {
  HEIGHT,
  PAN_FRAMES,
  SceneId,
  TIMELINE,
  WIDTH,
  WORLD_COLS,
  WORLD_GAP,
  WORLD_ROWS,
} from "../theme";

export type Cam = { cx: number; cy: number; z: number };

export const WORLD_W = WORLD_COLS * WIDTH + (WORLD_COLS - 1) * WORLD_GAP;
export const WORLD_H = WORLD_ROWS * HEIGHT + (WORLD_ROWS - 1) * WORLD_GAP;

export const slotOrigin = (slot: readonly [number, number]) => ({
  x: slot[0] * (WIDTH + WORLD_GAP),
  y: slot[1] * (HEIGHT + WORLD_GAP),
});

export const sceneOrigin = (id: SceneId) => slotOrigin(TIMELINE.find((s) => s.id === id)!.slot);

const centerOf = (slot: readonly [number, number]) => {
  const o = slotOrigin(slot);
  return { x: o.x + WIDTH / 2, y: o.y + HEIGHT / 2 };
};

const panEase = Easing.bezier(0.65, 0, 0.25, 1);

/** Outro timing (frames inside the outro scene). */
export const OUTRO = { zoomOut: [0, 20] as const, collapse: [23, 35] as const };

/** Zoom that fits the whole world grid on screen with a margin. */
export const FIT_Z = Math.min((WIDTH * 0.9) / WORLD_W, (HEIGHT * 0.86) / WORLD_H);

export const getCamera = (g: number): Cam => {
  const outro = TIMELINE[TIMELINE.length - 1];
  const voice = TIMELINE[TIMELINE.length - 2];

  // outro: pull back from the last screen to the whole mosaic
  if (g >= outro.from) {
    const t = interpolate(g - outro.from, OUTRO.zoomOut, [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.6, 0, 0.2, 1),
    });
    const a = centerOf(voice.slot);
    const b = { x: WORLD_W / 2, y: WORLD_H / 2 };
    // zoom in log space so the pull-back feels linear to the eye
    const z = Math.exp(Math.log(1) + (Math.log(FIT_Z) - Math.log(1)) * t);
    return { cx: a.x + (b.x - a.x) * t, cy: a.y + (b.y - a.y) * t, z };
  }

  // find the active scene
  let i = TIMELINE.findIndex((s) => g >= s.from && g < s.from + s.duration);
  if (i < 0) i = 0;
  const cur = TIMELINE[i];
  const next = TIMELINE[i + 1];

  // a pan into the next scene lands exactly on its first frame (the beat)
  if (next && next.enter === "pan" && g >= next.from - PAN_FRAMES) {
    const t = panEase((g - (next.from - PAN_FRAMES)) / PAN_FRAMES);
    const a = centerOf(cur.slot);
    const b = centerOf(next.slot);
    return { cx: a.x + (b.x - a.x) * t, cy: a.y + (b.y - a.y) * t, z: 1 };
  }

  const c = centerOf(cur.slot);
  return { cx: c.x, cy: c.y, z: 1 };
};

/** World point → screen point for a camera. */
export const worldToScreen = (cam: Cam, x: number, y: number) => ({
  x: (x - cam.cx) * cam.z + WIDTH / 2,
  y: (y - cam.cy) * cam.z + HEIGHT / 2,
});

/** Point inside a scene's screen (scene-local px) → screen point at frame g. */
export const sceneToScreen = (g: number, id: SceneId, x: number, y: number) => {
  const o = sceneOrigin(id);
  return worldToScreen(getCamera(g), o.x + x, o.y + y);
};
