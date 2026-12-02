import React from "react";
import { lerp, rand, sp } from "../anim";
import { copy } from "../copy";
import { colors, fonts, radius } from "../theme";
import { Wordmark } from "./BrandMark";
import { ArrowUpIcon, CodeIcon, MicIcon, PlusIcon } from "./Icons";

/** Layout of the chat inside the phone screen (screen-local px). */
export const CHAT = {
  pad: 32,
  userY: 158,
  introY: 272,
  phases: [338, 462, 586],
  card: { x: 32, y: 720, w: 488, h: 150 },
  inputY: 932,
} as const;

/** Timing (frames, local to scene 2). */
export const CHAT_T = {
  typeStart: 6,
  charEvery: 1,
  send: 31,
  intro: 38,
  phases: [46, 54, 62],
  card: 70,
  cardClick: 82, // the pointer taps the artifact card
} as const;

const PHASES = ["Phase 1 · Tease", "Phase 2 · Launch", "Phase 3 · Follow up"];

/** A blurred "streaming" text line that sharpens left to right. */
const StreamLine: React.FC<{ f: number; at: number; width: number; y: number }> = ({ f, at, width, y }) => {
  const p = lerp(f, [at, at + 9], [0, 1]);
  return (
    <div
      style={{
        position: "absolute",
        left: CHAT.pad,
        top: y,
        height: 18,
        width: width * p,
        borderRadius: 9,
        background: `linear-gradient(90deg, ${colors.ui} 70%, rgba(217,119,87,0.35))`,
        filter: p < 0.99 ? `blur(${(1 - p) * 6}px)` : undefined,
        opacity: p > 0 ? 1 : 0,
      }}
    />
  );
};

/** The chat UI. `f` = frame in scene-2 time; pass a large value for the finished state. */
export const ChatScreen: React.FC<{ f: number; cardOpacity?: number }> = ({ f, cardOpacity = 1 }) => {
  const prompt = copy.chat.prompt;
  const typed = Math.max(0, Math.min(prompt.length, Math.floor((f - CHAT_T.typeStart) / CHAT_T.charEvery)));
  const sent = f >= CHAT_T.send;
  const sendPress = sp(f, CHAT_T.send - 3, "snappy", 8) - sp(f, CHAT_T.send + 1, "snappy", 8);
  const bubble = sp(f, CHAT_T.send, "snappy");
  const intro = sp(f, CHAT_T.intro, "soft");
  const card = sp(f, CHAT_T.card, "snappy");
  const tap = sp(f, CHAT_T.cardClick - 2, "snappy", 6) - sp(f, CHAT_T.cardClick + 2, "snappy", 8);

  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: fonts.sans, color: colors.text }}>
      {/* header */}
      <div
        style={{
          position: "absolute",
          top: 74,
          left: CHAT.pad,
          right: CHAT.pad,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Wordmark size={36} />
        <div style={{ fontSize: 20, fontWeight: 500, color: colors.muted }}>New chat</div>
      </div>

      {/* user bubble — flies up from the input bar */}
      {sent ? (
        <div
          style={{
            position: "absolute",
            right: CHAT.pad,
            top: CHAT.userY + (1 - bubble) * (CHAT.inputY - CHAT.userY),
            padding: "18px 24px",
            borderRadius: radius,
            background: colors.ui,
            fontSize: 26,
            fontWeight: 500,
            opacity: Math.min(1, bubble * 2),
          }}
        >
          {prompt}
        </div>
      ) : null}

      {/* reply intro */}
      <div
        style={{
          position: "absolute",
          left: CHAT.pad,
          right: CHAT.pad,
          top: CHAT.introY,
          fontFamily: fonts.serif,
          fontSize: 30,
          lineHeight: 1.2,
          opacity: intro,
          filter: intro < 0.99 ? `blur(${(1 - intro) * 8}px)` : undefined,
          transform: `translateY(${(1 - intro) * 14}px)`,
        }}
      >
        {copy.chat.replyIntro}
      </div>

      {/* streaming phases */}
      {PHASES.map((label, i) => {
        const at = CHAT_T.phases[i];
        const y = CHAT.phases[i];
        const p = sp(f, at, "soft");
        return (
          <React.Fragment key={label}>
            <div
              style={{
                position: "absolute",
                left: CHAT.pad,
                top: y,
                fontSize: 22,
                fontWeight: 600,
                color: colors.clay,
                opacity: p,
                filter: p < 0.99 ? `blur(${(1 - p) * 6}px)` : undefined,
              }}
            >
              {label}
            </div>
            <StreamLine f={f} at={at + 2} width={420 + rand(i) * 60} y={y + 42} />
            <StreamLine f={f} at={at + 5} width={260 + rand(i + 9) * 120} y={y + 72} />
          </React.Fragment>
        );
      })}

      {/* artifact card — this is what detaches in scene 3 */}
      <div
        style={{
          position: "absolute",
          left: CHAT.card.x,
          top: CHAT.card.y,
          width: CHAT.card.w,
          height: CHAT.card.h,
          borderRadius: radius,
          border: `2px solid ${colors.terracotta}`,
          boxShadow: "0 12px 30px rgba(217,119,87,0.18)",
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "0 26px",
          opacity: card * cardOpacity,
          transform: `translateY(${(1 - card) * 30}px) scale(${0.94 + card * 0.06 - tap * 0.04})`,
          background: tap > 0.05 ? "#FFF6F1" : colors.white,
        }}
      >
        <div
          style={{
            width: 76,
            height: 76,
            borderRadius: 18,
            background: "rgba(217,119,87,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CodeIcon size={40} color={colors.terracotta} stroke={2.4} />
        </div>
        <div>
          <div style={{ fontSize: 26, fontWeight: 600 }}>{copy.chat.replyCard}</div>
          <div style={{ fontSize: 20, color: colors.muted, marginTop: 6 }}>Interactive artifact</div>
        </div>
      </div>

      {/* input bar */}
      <div
        style={{
          position: "absolute",
          left: 24,
          right: 24,
          top: CHAT.inputY,
          height: 92,
          borderRadius: 46,
          background: colors.white,
          border: `2px solid ${colors.ui}`,
          display: "flex",
          alignItems: "center",
          padding: "0 14px 0 24px",
          gap: 14,
          fontSize: 26,
        }}
      >
        <PlusIcon size={30} color={colors.muted} />
        <div style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", color: sent ? colors.muted : colors.text }}>
          {sent ? "Reply to Claude…" : prompt.slice(0, typed)}
          {!sent && f >= CHAT_T.typeStart ? (
            <span style={{ display: "inline-block", width: 3, height: 30, marginLeft: 2, verticalAlign: "middle", background: colors.terracotta }} />
          ) : null}
        </div>
        <MicIcon size={30} color={colors.muted} />
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            background: typed > 0 && !sent ? colors.terracotta : colors.ui,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${1 - sendPress * 0.18})`,
          }}
        >
          <ArrowUpIcon size={32} color={colors.white} stroke={2.6} />
        </div>
      </div>
    </div>
  );
};
