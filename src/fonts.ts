/**
 * Loads Fraunces + Inter through @remotion/google-fonts.
 * loadFont() wraps the download in delayRender(), so no frame is captured
 * before the real fonts are ready (no fallback flash in the render).
 */
import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const fraunces = loadFraunces("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});
const frauncesItalic = loadFraunces("italic", {
  weights: ["400", "500"],
  subsets: ["latin"],
});
const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const fontsReady = Promise.all([
  fraunces.waitUntilDone(),
  frauncesItalic.waitUntilDone(),
  inter.waitUntilDone(),
]);
