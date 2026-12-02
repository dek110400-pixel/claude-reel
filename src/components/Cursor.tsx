import React from "react";
import { colors } from "../theme";

/** Generic arrow pointer. `press` 0→1 squashes it and shows a click ripple. */
export const Cursor: React.FC<{ x: number; y: number; press?: number; ripple?: number; scale?: number }> = ({
  x,
  y,
  press = 0,
  ripple = 0,
  scale = 1,
}) => (
  <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none", zIndex: 50 }}>
    {ripple > 0 && ripple < 1 ? (
      <div
        style={{
          position: "absolute",
          left: -60 * ripple,
          top: -60 * ripple,
          width: 120 * ripple,
          height: 120 * ripple,
          borderRadius: "50%",
          border: `4px solid ${colors.terracotta}`,
          opacity: 1 - ripple,
        }}
      />
    ) : null}
    <svg
      width={56 * scale}
      height={56 * scale}
      viewBox="0 0 28 28"
      style={{
        transform: `scale(${1 - press * 0.15})`,
        transformOrigin: "4px 3px",
        filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.25))",
      }}
    >
      <path d="M4 3 L4 22 L9.5 17 L13 25 L16.5 23.5 L13 15.8 L20.5 15.5 Z" fill={colors.dark} stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  </div>
);
