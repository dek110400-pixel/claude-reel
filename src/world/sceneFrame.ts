import { createContext, useContext } from "react";
import { useCurrentFrame } from "remotion";

/**
 * Frame of the current screen of the world. Unlike useCurrentFrame() inside
 * <Freeze>, it can be negative: a screen arriving with a camera pan is already
 * visible a few frames before its scene starts (pre-roll).
 */
export const SceneFrameContext = createContext<number | null>(null);

export const useSceneFrame = () => {
  const ctx = useContext(SceneFrameContext);
  const f = useCurrentFrame();
  return ctx ?? f;
};
