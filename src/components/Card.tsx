import React from "react";
import { colors, radius, shadow } from "../theme";

/** White rounded surface with soft shadow — the base of every mock UI. */
export const Card: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div
    style={{
      position: "absolute",
      background: colors.white,
      borderRadius: radius,
      boxShadow: shadow.soft,
      overflow: "hidden",
      ...style,
    }}
  >
    {children}
  </div>
);

/** A grey placeholder text line. */
export const Bar: React.FC<{ w: number | string; h?: number; color?: string; style?: React.CSSProperties }> = ({
  w,
  h = 16,
  color = colors.ui,
  style,
}) => <div style={{ width: w, height: h, borderRadius: h / 2, background: color, ...style }} />;
