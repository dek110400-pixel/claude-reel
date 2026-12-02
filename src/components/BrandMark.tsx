import React from "react";
import { colors } from "../theme";

/**
 * PLACEHOLDER for the official Claude mark.
 * The real logo is intentionally NOT recreated here. If you own the official
 * assets, drop the SVG in /public and return it from this component, e.g.
 *   <Img src={staticFile("claude-mark.svg")} style={{ width: size, height: size }} />
 * Until then it renders a neutral terracotta dot.
 */
export const BrandMark: React.FC<{ size?: number; color?: string }> = ({ size = 40, color = colors.terracotta }) => (
  <div
    aria-label="brand mark placeholder"
    style={{ width: size, height: size, borderRadius: "50%", background: color, flexShrink: 0 }}
  />
);

/** Wordmark: the word "Claude" set in Fraunces (no logo reconstruction). */
export const Wordmark: React.FC<{ size?: number; color?: string; withMark?: boolean }> = ({
  size = 40,
  color = colors.text,
  withMark = true,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.28 }}>
    {withMark ? <BrandMark size={size * 0.62} /> : null}
    <span
      style={{
        fontFamily: "Fraunces, Georgia, serif",
        fontWeight: 500,
        fontSize: size,
        letterSpacing: "-0.03em",
        color,
        lineHeight: 1,
      }}
    >
      Claude
    </span>
  </div>
);
