import { useSceneFrame } from "../world/sceneFrame";
import React from "react";
import { AbsoluteFill } from "remotion";
import { lerp, sp } from "../anim";
import { Caption } from "../components/Caption";
import { ChatScreen } from "../components/ChatScreen";
import { Phone, PHONE } from "../components/Phone";
import { copy } from "../copy";
import { colors, fonts } from "../theme";

/** Phone placement shared with scene 3 (match cut). */
export const PHONE_POS = { left: (1080 - PHONE.width) / 2, top: 222 } as const;

/** Slow tilt the phone keeps across scenes 2→3, so the cut never feels static. */
export const phoneTilt = (globalF: number) => ({
  rotY: Math.sin(globalF / 40) * 4,
  rotX: 1 + Math.cos(globalF / 55) * 1,
});

export const S02Chat: React.FC = () => {
  const frame = useSceneFrame();
  const enter = sp(frame, 0, "soft");
  const tilt = phoneTilt(frame + 60);

  return (
    <AbsoluteFill>
      {/* depth layer: a huge faint quote mark drifting behind the phone */}
      <div
        style={{
          position: "absolute",
          left: -60 + frame * 0.5,
          top: 140,
          fontFamily: fonts.serif,
          fontSize: 900,
          lineHeight: 1,
          color: colors.terracotta,
          opacity: 0.07,
          fontStyle: "italic",
        }}
      >
        “
      </div>

      <div style={{ position: "absolute", inset: 0, perspective: 2400 }}>
        <div
          style={{
            position: "absolute",
            left: PHONE_POS.left,
            top: PHONE_POS.top,
            transform: `translateY(${(1 - enter) * 160}px) scale(${1.12 - enter * 0.12}) rotateY(${tilt.rotY}deg) rotateX(${tilt.rotX}deg)`,
            transformOrigin: "50% 40%",
            opacity: lerp(frame, [0, 4], [0, 1]),
          }}
        >
          <Phone>
            <ChatScreen f={frame} />
          </Phone>
        </div>
      </div>

      <Caption lines={copy.chat.caption} delay={10} />
    </AbsoluteFill>
  );
};
