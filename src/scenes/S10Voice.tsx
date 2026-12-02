import { useSceneFrame } from "../world/sceneFrame";
import React from "react";
import { AbsoluteFill } from "remotion";
import { lerp, sp } from "../anim";
import { Wordmark } from "../components/BrandMark";
import { Caption } from "../components/Caption";
import { MicIcon } from "../components/Icons";
import { Phone } from "../components/Phone";
import { copy } from "../copy";
import { colors, fonts } from "../theme";
import { MIC, VOICE } from "../world/layout";
import { PHONE_POS, phoneTilt } from "./S02Chat";

const BARS = 26;

/** Speech-like envelope: syllable bursts with short pauses. */
const speech = (f: number) => {
  const syll = Math.max(0, Math.sin(f * 0.55)) * 0.7 + Math.max(0, Math.sin(f * 0.23 + 1)) * 0.5;
  const phrase = 0.55 + 0.45 * Math.sin(f * 0.09);
  return Math.min(1, syll * phrase + 0.08);
};

export const S10Voice: React.FC = () => {
  const f = useSceneFrame();
  const enter = sp(f, -12, "soft");
  const tilt = phoneTilt(f + 400);
  const on = sp(f, VOICE.micClick, "snappy");
  const env = speech(f) * on;

  const inner = { x: PHONE_POS.left + 14, y: PHONE_POS.top + 14 };

  return (
    <AbsoluteFill>
      {/* depth: sound rings expanding from the phone */}
      {[0, 10, 20].map((d) => {
        const t = (((f + d) % 30) / 30);
        return (
          <div
            key={d}
            style={{
              position: "absolute",
              left: 540 - 300,
              top: 700 - 300,
              width: 600,
              height: 600,
              borderRadius: "50%",
              border: `3px solid ${colors.terracotta}`,
              opacity: on * (1 - t) * 0.35,
              transform: `scale(${1 + t * 1.2})`,
            }}
          />
        );
      })}

      <div style={{ position: "absolute", inset: 0, perspective: 2400 }}>
        <div
          style={{
            position: "absolute",
            left: PHONE_POS.left,
            top: PHONE_POS.top,
            transform: `translateY(${(1 - enter) * 200}px) rotateY(${tilt.rotY}deg) rotateX(${tilt.rotX}deg)`,
            transformOrigin: "50% 40%",
            opacity: enter,
          }}
        >
          <Phone>
            <div style={{ position: "absolute", top: 74, left: 32, right: 32, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Wordmark size={36} />
              <div style={{ fontFamily: fonts.sans, fontSize: 20, fontWeight: 600, color: on > 0.5 ? colors.terracotta : colors.muted }}>
                <span style={{ display: "inline-block", width: 12, height: 12, borderRadius: 6, marginRight: 8, background: on > 0.5 ? colors.terracotta : colors.ui, opacity: 0.6 + 0.4 * Math.sin(f / 4) }} />
                Voice
              </div>
            </div>

            {/* orb */}
            <div
              style={{
                position: "absolute",
                left: 276 - 150,
                top: 300,
                width: 300,
                height: 300,
                borderRadius: "50%",
                background: `radial-gradient(circle at 35% 35%, #F0A88C, ${colors.terracotta} 55%, ${colors.clay})`,
                boxShadow: `0 0 ${40 + env * 80}px rgba(217,119,87,${0.3 + env * 0.4})`,
                transform: `scale(${0.85 + env * 0.18 + Math.sin(f / 8) * 0.02})`,
              }}
            />

            {/* waveform */}
            <div style={{ position: "absolute", left: 40, right: 40, top: 700, height: 160, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              {Array.from({ length: BARS }).map((_, i) => {
                const centre = 1 - Math.abs(i - (BARS - 1) / 2) / (BARS / 2);
                const wob = 0.35 + 0.65 * Math.abs(Math.sin(f * 0.42 + i * 0.9) * Math.cos(f * 0.17 + i * 0.37));
                const h = 10 + 150 * env * wob * (0.35 + centre * 0.65);
                return <div key={i} style={{ width: 10, height: h, borderRadius: 5, background: colors.terracotta, opacity: 0.55 + centre * 0.45 }} />;
              })}
            </div>

            {/* mic + end buttons */}
            <div
              style={{
                position: "absolute",
                left: MIC.x - inner.x - 56,
                top: MIC.y - inner.y - 56,
                width: 112,
                height: 112,
                borderRadius: 56,
                background: on > 0.5 ? colors.terracotta : colors.white,
                border: `2px solid ${colors.ui}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MicIcon size={52} color={on > 0.5 ? colors.white : colors.text} stroke={2.2} />
            </div>
            <div
              style={{
                position: "absolute",
                left: MIC.x - inner.x + 104,
                top: MIC.y - inner.y - 56,
                width: 112,
                height: 112,
                borderRadius: 56,
                background: colors.ui,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: fonts.sans,
                fontSize: 46,
                color: colors.text,
              }}
            >
              ×
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 628, textAlign: "center", fontFamily: fonts.sans, fontSize: 24, color: colors.muted, opacity: lerp(f, [VOICE.micClick + 4, VOICE.micClick + 10], [0, 1]) }}>
              Listening…
            </div>
          </Phone>
        </div>
      </div>

      <Caption lines={copy.voice.caption} delay={8} />
    </AbsoluteFill>
  );
};
