import React from "react";
import { colors, fonts, shadow } from "../theme";

export const PHONE = { width: 580, height: 1090, bezel: 14, radius: 74 } as const;

/** Simplified phone: dark bezel, ivory screen, neutral status bar. */
export const Phone: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties; screenBg?: string }> = ({
  children,
  style,
  screenBg = colors.ivoryLight,
}) => (
  <div
    style={{
      width: PHONE.width,
      height: PHONE.height,
      borderRadius: PHONE.radius,
      background: colors.dark,
      padding: PHONE.bezel,
      boxShadow: shadow.lift,
      ...style,
    }}
  >
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: PHONE.radius - PHONE.bezel,
        background: screenBg,
        overflow: "hidden",
      }}
    >
      {/* status bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 44px",
          fontFamily: fonts.sans,
          fontWeight: 600,
          fontSize: 22,
          color: colors.text,
          zIndex: 5,
        }}
      >
        <span>10:28</span>
        <div style={{ width: 120, height: 34, borderRadius: 20, background: colors.dark }} />
        <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ width: 30, height: 14, borderRadius: 4, border: `2px solid ${colors.text}`, padding: 1 }}>
            <span style={{ display: "block", width: "80%", height: "100%", background: colors.text, borderRadius: 2 }} />
          </span>
        </span>
      </div>
      {children}
    </div>
  </div>
);
