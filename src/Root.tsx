import React from "react";
import { Composition } from "remotion";
import "./fonts";
import { Video } from "./Video";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./theme";

export const COMPOSITION_ID = "ClaudeReel";

export const RemotionRoot: React.FC = () => (
  <Composition
    id={COMPOSITION_ID}
    component={Video}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
    defaultProps={{ showSafeZones: false }}
  />
);
