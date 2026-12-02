import { useSceneFrame } from "../world/sceneFrame";
import React from "react";
import { AbsoluteFill } from "remotion";
import { blink, lerp, rand, sp } from "../anim";
import { copy } from "../copy";
import { colors, fonts, safe, type } from "../theme";

/** Frame at which each character appears — irregular gaps = "a scatti" typing. */
const schedule = (text: string, start: number, seed: number) => {
  let t = start;
  return text.split("").map((_, i) => {
    const at = t;
    t += 0.35 + rand(seed + i) * 0.7 + (text[i] === " " ? 0.6 : 0);
    return at;
  });
};

const FIRST = copy.hook.first;
const SECOND = copy.hook.second;
const firstAt = schedule(FIRST, 7, 11);
const SELECT = 30; // select-all highlight
const DELETE = 34; // text gone
const secondAt = schedule(SECOND, 35, 51);
/** The pointer is born from the caret and clicks on "fix" → the flash. */
export const HOOK = { spawn: 46, click: 50, fix: { x: 470, y: 792 }, caretEnd: { x: 880, y: 790 } } as const;
const FLASH = HOOK.click;

const TABS = 47; // the premio: count them.

/** Text with per-char visibility; hidden chars keep layout stable while typing. */
const Typed: React.FC<{ text: string; at: number[]; frame: number; accentWords: string[]; selected?: boolean; showCursor: boolean }> = ({
  text,
  at,
  frame,
  accentWords,
  selected,
  showCursor,
}) => {
  const visible = at.filter((a) => frame >= a).length;
  // word index per char for accent colouring
  const words = text.split(" ");
  const charAccent: boolean[] = [];
  words.forEach((w, wi) => {
    const clean = w.replace(/[.,]/g, "");
    for (let i = 0; i < w.length; i++) charAccent.push(accentWords.includes(clean));
    if (wi < words.length - 1) charAccent.push(false);
  });
  return (
    <span style={{ background: selected ? "rgba(217,119,87,0.45)" : "transparent", borderRadius: 8 }}>
      {text.split("").map((c, i) => (
        <React.Fragment key={i}>
          {i === visible && showCursor ? <Caret frame={frame} /> : null}
          <span
            style={{
              opacity: i < visible ? 1 : 0,
              color: charAccent[i] ? colors.terracotta : undefined,
              fontStyle: charAccent[i] ? "italic" : "normal",
            }}
          >
            {c}
          </span>
        </React.Fragment>
      ))}
      {visible >= text.length && showCursor ? <Caret frame={frame} /> : null}
    </span>
  );
};

const Caret: React.FC<{ frame: number }> = ({ frame }) => (
  <span style={{ display: "inline-block", width: 0, position: "relative" }}>
    <span
      style={{
        position: "absolute",
        left: 4,
        top: "0.08em",
        width: 8,
        height: "0.95em",
        borderRadius: 3,
        background: colors.terracotta,
        opacity: blink(frame),
      }}
    />
  </span>
);

export const S01Hook: React.FC = () => {
  const frame = useSceneFrame();
  const firstVisible = frame < DELETE;
  const secondStarted = frame >= DELETE;
  const caretOnly = frame < firstAt[0];

  // whole text block slowly pushes in (keeps motion alive during holds)
  const push = lerp(frame, [0, 60], [1, 1.06]);

  // flash: terracotta disk, then ivory disk, both from the caret area
  const flashA = sp(frame, FLASH, "snappy", 8);
  const flashB = sp(frame, FLASH + 4, "snappy", 6);
  const originX = HOOK.fix.x;
  const originY = HOOK.fix.y;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.dark, overflow: "hidden" }}>
      {/* depth layer: 47 faint tabs drifting; they close when we "fix that" */}
      <AbsoluteFill style={{ transform: `translateX(${-frame * 1.4}px) rotate(-8deg) scale(1.2)` }}>
        {Array.from({ length: TABS }).map((_, i) => {
          const col = i % 6;
          const row = Math.floor(i / 6);
          const close = sp(frame, secondAt[0] + (i % 12) * 0.6, "snappy", 12);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: col * 190 + (row % 2) * 70 - 40,
                top: row * 230 + 40,
                width: 150,
                height: 44,
                borderRadius: "14px 14px 4px 4px",
                border: "2px solid rgba(245,240,232,0.10)",
                background: "rgba(245,240,232,0.035)",
                transform: `scale(${1 - close})`,
                opacity: 1 - close * 0.9,
              }}
            >
              <div style={{ margin: "14px 16px", width: 60 + rand(i) * 50, height: 12, borderRadius: 6, background: "rgba(245,240,232,0.10)" }} />
            </div>
          );
        })}
      </AbsoluteFill>

      {/* foreground: the typed lines */}
      <div
        style={{
          position: "absolute",
          left: safe.left + 50,
          right: safe.right + 30,
          top: 720,
          fontFamily: fonts.serif,
          fontWeight: 500,
          fontSize: type.hook,
          lineHeight: 1.08,
          letterSpacing: "-0.03em",
          color: colors.ivory,
          transform: `scale(${push})`,
          transformOrigin: "30% 50%",
        }}
      >
        {caretOnly ? <Caret frame={frame} /> : null}
        {!caretOnly && firstVisible ? (
          <Typed text={FIRST} at={firstAt} frame={frame} accentWords={["47"]} selected={frame >= SELECT} showCursor={frame < SELECT} />
        ) : null}
        {secondStarted ? (
          <Typed text={SECOND} at={secondAt} frame={frame} accentWords={["fix"]} showCursor={frame < HOOK.spawn} />
        ) : null}
      </div>

      {/* flash transition into ivory */}
      <div
        style={{
          position: "absolute",
          left: originX,
          top: originY,
          width: 0,
          height: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 4400,
            height: 4400,
            left: -2200,
            top: -2200,
            borderRadius: "50%",
            background: colors.terracotta,
            transform: `scale(${flashA})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 4400,
            height: 4400,
            left: -2200,
            top: -2200,
            borderRadius: "50%",
            background: colors.ivory,
            transform: `scale(${flashB})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
