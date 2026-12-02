import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { colors } from "../theme";

/**
 * Global back layer (screen space): ivory paper with slow-drifting warm light.
 * It lives outside the scene sequences, so it never resets on a cut → the
 * background keeps moving through the whole spot (continuous depth layer).
 */
export const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const blob = (x: number, y: number, r: number, c: string) =>
    `radial-gradient(circle ${r}px at ${x}px ${y}px, ${c}, transparent 70%)`;
  return (
    <AbsoluteFill style={{ backgroundColor: colors.ivory }}>
      <AbsoluteFill
        style={{
          background: [
            blob(260 + Math.sin(t * 0.5) * 120, 420 + Math.cos(t * 0.4) * 90, 620, "rgba(217,119,87,0.16)"),
            blob(860 + Math.cos(t * 0.35) * 110, 1300 + Math.sin(t * 0.45) * 140, 700, "rgba(196,98,63,0.11)"),
            blob(540 + Math.sin(t * 0.3) * 200, 1820, 520, "rgba(90,138,94,0.06)"),
          ].join(","),
        }}
      />
    </AbsoluteFill>
  );
};
