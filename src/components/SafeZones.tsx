import React from "react";
import { AbsoluteFill } from "remotion";
import { HEIGHT, safe } from "../theme";

const zone: React.CSSProperties = {
  position: "absolute",
  background: "rgba(255,0,80,0.22)",
  border: "2px dashed rgba(255,0,80,0.8)",
  color: "rgba(140,0,40,0.9)",
  fontFamily: "Inter, sans-serif",
  fontSize: 26,
  fontWeight: 600,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

/** Reels/TikTok UI overlay guides. Preview only — off in the render. */
export const SafeZones: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ ...zone, left: 0, right: 0, top: 0, height: safe.top }}>top {safe.top}px</div>
    <div style={{ ...zone, left: 0, right: 0, bottom: 0, height: safe.bottom }}>bottom {safe.bottom}px</div>
    <div
      style={{
        ...zone,
        right: 0,
        top: safe.top,
        width: safe.right,
        height: HEIGHT - safe.top - safe.bottom,
        writingMode: "vertical-rl",
      }}
    >
      right {safe.right}px
    </div>
  </AbsoluteFill>
);
