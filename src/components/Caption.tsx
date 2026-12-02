import { useSceneFrame } from "../world/sceneFrame";
import React from "react";

import { sp } from "../anim";
import { captionArea, colors, fonts, type, WORD_STAGGER } from "../theme";

type Props = {
  lines: readonly string[];
  /** Frame (inside the scene) when the first word starts entering. */
  delay?: number;
  color?: string;
  accent?: string;
  size?: number;
};

/** Parses "with a *chat.*" → words, marking *accented* ones. */
const parse = (line: string) =>
  line.split(" ").map((w) => {
    const accent = w.startsWith("*") && w.endsWith("*");
    return { text: accent ? w.slice(1, -1) : w, accent };
  });

/**
 * Kinetic caption: words enter one by one (rise + unblur), sitting inside the
 * Reels safe area. Lines are pre-broken in copy.ts (max 6 words each).
 */
export const Caption: React.FC<Props> = ({
  lines,
  delay = 6,
  color = colors.text,
  accent = colors.terracotta,
  size = type.caption,
}) => {
  const frame = useSceneFrame();
  let index = 0;
  return (
    <div
      style={{
        position: "absolute",
        left: captionArea.left,
        right: captionArea.right,
        bottom: 1920 - captionArea.bottom,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        fontFamily: fonts.serif,
        fontWeight: 500,
        fontSize: size,
        lineHeight: 1.04,
        letterSpacing: "-0.025em",
        color,
        pointerEvents: "none",
      }}
    >
      {lines.map((line, li) => (
        <div key={li} style={{ whiteSpace: "nowrap" }}>
          {parse(line).map((w, wi) => {
            const p = sp(frame, delay + index++ * WORD_STAGGER, "snappy");
            return (
              <span
                key={wi}
                style={{
                  display: "inline-block",
                  marginRight: "0.24em",
                  opacity: Math.min(1, p * 1.4),
                  transform: `translateY(${(1 - p) * 38}px)`,
                  filter: p < 0.99 ? `blur(${(1 - Math.min(1, p)) * 10}px)` : undefined,
                  color: w.accent ? accent : undefined,
                  fontStyle: w.accent ? "italic" : "normal",
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
