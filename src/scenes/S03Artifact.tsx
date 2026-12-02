import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { lerp, mix, rand, sp } from "../anim";
import { Caption } from "../components/Caption";
import { CHAT, ChatScreen } from "../components/ChatScreen";
import { Cursor } from "../components/Cursor";
import { CodeIcon } from "../components/Icons";
import { Phone, PHONE } from "../components/Phone";
import { copy } from "../copy";
import { colors, fonts, radius, shadow } from "../theme";
import { PHONE_POS, phoneTilt } from "./S02Chat";

/** Final artifact window (canvas px). Shared with scene 4 for the match cut. */
export const ARTIFACT = { left: 110, top: 300, width: 800, height: 860 } as const;

const CLICKS = [44, 62]; // cursor clicks on "+ 1 day"
const PLUS_BTN = { x: ARTIFACT.left + 590, y: ARTIFACT.top + 742 }; // centre of "+ 1 day"

/** One rolling number cell: old value slides up, new one comes from below. */
const Roll: React.FC<{ from: number; to: number; p: number }> = ({ from, to, p }) => (
  <div style={{ position: "relative", height: "1.15em", overflow: "hidden" }}>
    <div style={{ transform: `translateY(${-p * 50}%)` }}>
      <div style={{ height: "1.15em", lineHeight: "1.15em" }}>{String(from).padStart(2, "0")}</div>
      <div style={{ height: "1.15em", lineHeight: "1.15em" }}>{String(to).padStart(2, "0")}</div>
    </div>
  </div>
);

export const ArtifactWindow: React.FC<{ f: number; contentOpacity?: number }> = ({ f, contentOpacity = 1 }) => {
  const c1 = sp(f, CLICKS[0] + 1, "snappy", 10);
  const c2 = sp(f, CLICKS[1] + 1, "snappy", 10);
  const days = f < CLICKS[1] + 1 ? { from: 12, to: 13, p: c1 } : { from: 13, to: 14, p: c2 };
  // seconds tick down in real time; minutes fixed for clarity
  const secs = 59 - (Math.floor(f / 30) % 60);
  const prevSecs = secs === 59 ? 0 : secs + 1;
  const secP = sp(f % 30, 0, "snappy", 8);
  const units = copy.artifact.units;
  const readiness = lerp(f, [10, 80], [0.42, 0.78]);
  const press = (i: number) => sp(f, CLICKS[i] - 2, "snappy", 6) - sp(f, CLICKS[i] + 2, "snappy", 6);

  const cells = [
    <Roll key="d" from={days.from} to={days.to} p={days.p} />,
    <div key="h">08</div>,
    <div key="m">30</div>,
    <Roll key="s" from={prevSecs} to={secs} p={secP} />,
  ];

  return (
    <div style={{ position: "absolute", inset: 0, opacity: contentOpacity, fontFamily: fonts.sans, color: colors.text }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "40px 48px 0" }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: "rgba(217,119,87,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CodeIcon size={36} color={colors.terracotta} stroke={2.4} />
        </div>
        <div style={{ fontSize: 34, fontWeight: 600, flex: 1 }}>{copy.artifact.title}</div>
        <div style={{ fontSize: 20, fontWeight: 600, color: colors.clay, background: "rgba(217,119,87,0.12)", padding: "8px 16px", borderRadius: 999 }}>
          {copy.artifact.tag}
        </div>
      </div>

      <div style={{ padding: "40px 48px 0", fontFamily: fonts.serif, fontSize: 40, letterSpacing: "-0.02em" }}>
        T-minus
      </div>

      {/* counters */}
      <div style={{ display: "flex", gap: 18, padding: "20px 48px 0" }}>
        {cells.map((cell, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 210,
              borderRadius: radius,
              background: i === 0 ? colors.dark : colors.ivory,
              color: i === 0 ? colors.ivory : colors.text,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <div style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: 96, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>{cell}</div>
            <div style={{ fontSize: 22, fontWeight: 500, opacity: 0.6 }}>{units[i]}</div>
          </div>
        ))}
      </div>

      {/* readiness bar */}
      <div style={{ padding: "48px 48px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, fontWeight: 500 }}>
          <span>Launch readiness</span>
          <span style={{ color: colors.green, fontVariantNumeric: "tabular-nums" }}>{Math.round(readiness * 100)}%</span>
        </div>
        <div style={{ marginTop: 16, height: 18, borderRadius: 9, background: colors.ui, overflow: "hidden" }}>
          <div style={{ width: `${readiness * 100}%`, height: "100%", borderRadius: 9, background: colors.green }} />
        </div>
      </div>

      {/* checklist strip */}
      <div style={{ display: "flex", gap: 12, padding: "36px 48px 0" }}>
        {["Teaser", "Press kit", "Landing page"].map((t, i) => (
          <div key={t} style={{ fontSize: 22, fontWeight: 500, padding: "10px 18px", borderRadius: 999, border: `2px solid ${colors.ui}`, color: i === 0 ? colors.green : colors.muted }}>
            {t}
          </div>
        ))}
      </div>

      {/* buttons */}
      <div style={{ position: "absolute", left: 48, right: 48, bottom: 48, display: "flex", gap: 20 }}>
        <div style={{ flex: 1, height: 96, borderRadius: radius, border: `2px solid ${colors.ui}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 600 }}>
          {copy.artifact.minus}
        </div>
        <div
          style={{
            flex: 1,
            height: 96,
            borderRadius: radius,
            background: colors.terracotta,
            color: colors.white,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
            fontWeight: 600,
            transform: `scale(${1 - Math.max(press(0), press(1)) * 0.06})`,
          }}
        >
          {copy.artifact.plus}
        </div>
      </div>
    </div>
  );
};

export const S03Artifact: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = sp(frame, 2, "soft", 24);

  // phone recedes (continuing scene 2's tilt) while the card lifts off it
  const tilt = phoneTilt(frame + 150);
  const away = sp(frame, 0, "soft", 26);

  // card rect: from its slot inside the phone → artifact window
  const from = {
    left: PHONE_POS.left + 14 + CHAT.card.x,
    top: PHONE_POS.top + 14 + CHAT.card.y,
    width: CHAT.card.w,
    height: CHAT.card.h,
  };
  const rect = {
    left: mix(from.left, ARTIFACT.left, grow),
    top: mix(from.top, ARTIFACT.top, grow),
    width: mix(from.width, ARTIFACT.width, grow),
    height: mix(from.height, ARTIFACT.height, grow),
  };
  const drift = Math.sin(frame / 22) * 6; // keeps the window floating

  // cursor path: enters bottom-right, reaches "+ 1 day", clicks twice
  const cIn = sp(frame, 26, "soft", 18);
  const cx = mix(1020, PLUS_BTN.x + 92, cIn) + Math.sin(frame / 7) * (frame > 46 && frame < 58 ? 3 : 0);
  const cy = mix(1500, PLUS_BTN.y + 4, cIn) + drift;
  const press = (c: number) => interpolate(frame, [c - 2, c, c + 3], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ripple = (c: number) => lerp(frame, [c, c + 12], [0, 1]);
  const activeClick = frame < CLICKS[1] - 4 ? CLICKS[0] : CLICKS[1];

  return (
    <AbsoluteFill>
      {/* depth: soft terracotta code brackets drifting */}
      <div style={{ position: "absolute", right: -40 + frame * 0.6, top: 120, fontFamily: fonts.serif, fontSize: 360, color: colors.terracotta, opacity: 0.08 }}>
        {"{ }"}
      </div>

      {/* receding phone */}
      <div style={{ position: "absolute", inset: 0, perspective: 2400 }}>
        <div
          style={{
            position: "absolute",
            left: PHONE_POS.left,
            top: PHONE_POS.top,
            transform: `translateY(${away * 260}px) scale(${1 - away * 0.3}) rotateY(${tilt.rotY}deg) rotateX(${tilt.rotX + away * 10}deg)`,
            transformOrigin: "50% 40%",
            opacity: 1 - away,
            filter: `blur(${away * 6}px)`,
            width: PHONE.width,
          }}
        >
          <Phone>
            <ChatScreen f={200} cardOpacity={0} />
          </Phone>
        </div>
      </div>

      {/* the card → artifact window */}
      <div
        style={{
          position: "absolute",
          left: rect.left,
          top: rect.top + drift * grow,
          width: rect.width,
          height: rect.height,
          borderRadius: radius + grow * 8,
          background: colors.white,
          border: `2px solid ${grow > 0.95 ? colors.ui : colors.terracotta}`,
          boxShadow: shadow.lift,
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, width: ARTIFACT.width, height: ARTIFACT.height, transform: `scale(${rect.width / ARTIFACT.width})`, transformOrigin: "0 0" }}>
          <ArtifactWindow f={frame} contentOpacity={lerp(frame, [8, 18], [0, 1])} />
        </div>
        {/* card face fades out as the window opens */}
        <div style={{ position: "absolute", inset: 0, background: colors.white, opacity: 1 - lerp(frame, [4, 14], [0, 1]), display: "flex", alignItems: "center", gap: 22, padding: "0 26px", fontFamily: fonts.sans }}>
          <div style={{ width: 76, height: 76, borderRadius: 18, background: "rgba(217,119,87,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <CodeIcon size={40} color={colors.terracotta} stroke={2.4} />
          </div>
          <div style={{ fontSize: 26, fontWeight: 600, color: colors.text }}>{copy.chat.replyCard}</div>
        </div>
      </div>

      {/* confetti on each click: the small premio */}
      {CLICKS.map((c) =>
        Array.from({ length: 8 }).map((_, i) => {
          const t = lerp(frame, [c, c + 20], [0, 1], (x) => 1 - Math.pow(1 - x, 3));
          if (t <= 0 || t >= 1) return null;
          const a = (i / 8) * Math.PI * 2 + rand(c + i) * 0.6;
          const d = 80 + rand(i + c * 3) * 70;
          return (
            <div
              key={`${c}-${i}`}
              style={{
                position: "absolute",
                left: PLUS_BTN.x + Math.cos(a) * d * t,
                top: PLUS_BTN.y + drift + Math.sin(a) * d * t + t * t * 40,
                width: 14,
                height: 14,
                borderRadius: i % 2 ? 4 : 7,
                background: i % 3 === 0 ? colors.green : colors.terracotta,
                opacity: 1 - t,
                transform: `rotate(${t * 180}deg)`,
              }}
            />
          );
        }),
      )}

      {frame >= 24 ? <Cursor x={cx} y={cy} press={press(activeClick)} ripple={ripple(activeClick)} /> : null}

      <Caption lines={copy.artifact.caption} delay={12} />
    </AbsoluteFill>
  );
};
