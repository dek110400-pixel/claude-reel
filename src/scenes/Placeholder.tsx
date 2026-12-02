import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Caption } from "../components/Caption";
import { colors, fonts } from "../theme";

/** Temporary stand-in for scenes not built yet (keeps the 840-frame timeline intact). */
export const Placeholder: React.FC<{ label: string; caption: readonly string[] }> = ({ label, caption }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          width: 640,
          height: 640,
          marginTop: -300,
          borderRadius: 48,
          border: `3px dashed ${colors.terracotta}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: fonts.sans,
          fontSize: 40,
          color: colors.muted,
          transform: `rotate(${Math.sin(f / 20) * 2}deg)`,
        }}
      >
        {label} — coming next
      </div>
      <Caption lines={caption} delay={6} />
    </AbsoluteFill>
  );
};
