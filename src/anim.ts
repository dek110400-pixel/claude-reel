/** Small motion helpers shared by all scenes. */
import { interpolate, spring, Easing } from "remotion";
import { FPS, springs } from "./theme";

type SpringName = keyof typeof springs;

/** 0→1 spring starting at `delay` frames. */
export const sp = (frame: number, delay = 0, cfg: SpringName = "soft", durationInFrames?: number) =>
  spring({ frame: frame - delay, fps: FPS, config: springs[cfg], durationInFrames });

/** Clamped linear map. */
export const lerp = (
  frame: number,
  input: [number, number],
  output: [number, number],
  ease: (t: number) => number = Easing.inOut(Easing.cubic),
) => interpolate(frame, input, output, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

/** Mix two numbers by t. */
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Deterministic pseudo-random in [0,1) from an integer seed. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Cursor blink: on for 8 frames, off for 8. */
export const blink = (frame: number) => (Math.floor(frame / 8) % 2 === 0 ? 1 : 0);
