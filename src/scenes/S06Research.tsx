import { useSceneFrame } from "../world/sceneFrame";
import React from "react";
import { AbsoluteFill } from "remotion";
import { lerp, mix, rand, sp } from "../anim";
import { Wordmark } from "../components/BrandMark";
import { Caption } from "../components/Caption";
import { Bar } from "../components/Card";
import { GlobeIcon, SearchIcon } from "../components/Icons";
import { copy } from "../copy";
import { colors, fonts, radius, shadow } from "../theme";
import { badgeCenter, HUB, PARA, RESEARCH, SEARCH } from "../world/layout";

const CHIP = { w: 380, h: 84 };
const N = 10;
const chipHome = (i: number) => ({
  x: 100 + (i % 2) * 440 + (rand(i + 3) - 0.5) * 30,
  y: 430 + Math.floor(i / 2) * 104 + (rand(i + 7) - 0.5) * 20,
});
const DOT = [colors.terracotta, colors.green, colors.clay, "#8B857A", "#D9A441"];

export const S06Research: React.FC = () => {
  const f = useSceneFrame();
  const q = copy.research.query;
  const typed = Math.max(0, Math.min(q.length, Math.floor((f - (SEARCH.clickAt + 2)) * 1.6)));
  const bar = sp(f, -10, "soft");
  const card = sp(f, 36, "snappy");
  const outro = lerp(f, [RESEARCH.badgeClick + 2, RESEARCH.badgeClick + 10], [0, 1]);
  const morph = sp(f, RESEARCH.badgeClick + 1, "soft", RESEARCH.morphTo - RESEARCH.badgeClick - 1);

  return (
    <AbsoluteFill>
      {/* depth: a slow-spinning wireframe globe */}
      <div style={{ position: "absolute", left: 620, top: 1120, opacity: 0.1, transform: `rotate(${f * 0.6}deg)` }}>
        <GlobeIcon size={520} color={colors.terracotta} stroke={0.6} />
      </div>

      <div style={{ opacity: 1 - outro }}>
        {/* search field */}
        <div
          style={{
            position: "absolute",
            left: SEARCH.left,
            top: SEARCH.top,
            width: SEARCH.width,
            height: SEARCH.height,
            borderRadius: SEARCH.height / 2,
            background: colors.white,
            boxShadow: shadow.card,
            border: `3px solid ${f >= SEARCH.clickAt ? colors.terracotta : "transparent"}`,
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "0 34px",
            fontFamily: fonts.sans,
            fontSize: 32,
            fontWeight: 500,
            color: colors.text,
            opacity: bar,
            transform: `translateY(${(1 - bar) * -40}px)`,
          }}
        >
          <SearchIcon size={40} color={colors.terracotta} stroke={2.6} />
          <span style={{ whiteSpace: "nowrap" }}>{q.slice(0, typed)}</span>
          {f >= SEARCH.clickAt && typed < q.length ? <span style={{ width: 3, height: 36, background: colors.terracotta }} /> : null}
        </div>

        {/* sources rain down, settle, then get pulled into the answer */}
        {Array.from({ length: N }).map((_, i) => {
          const fall = sp(f, 14 + i * 1.6, "snappy", 14);
          const pull = sp(f, 34 + (i % 5) * 1.5, "soft", 14);
          const home = chipHome(i);
          const target = { x: PARA.left + PARA.width / 2 - CHIP.w / 2, y: PARA.top + PARA.height / 2 - CHIP.h / 2 };
          const x = mix(home.x, target.x, pull);
          const y = mix(home.y - 900, home.y, fall) * (1 - pull) + target.y * pull;
          if (fall <= 0 || pull > 0.97) return null;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: CHIP.w,
                height: CHIP.h,
                borderRadius: 20,
                background: colors.white,
                boxShadow: shadow.card,
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "0 20px",
                transform: `rotate(${(1 - fall) * (rand(i) - 0.5) * 40 + (rand(i + 1) - 0.5) * 4}deg) scale(${1 - pull * 0.75})`,
                opacity: 1 - pull * 0.6,
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 12, background: DOT[i % DOT.length], opacity: 0.85 }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                <Bar w={`${60 + rand(i + 11) * 35}%`} h={14} color="#D8D1C4" />
                <Bar w={`${35 + rand(i + 21) * 25}%`} h={10} />
              </div>
            </div>
          );
        })}

        {/* the answer, with margin citations */}
        <div
          style={{
            position: "absolute",
            left: PARA.left,
            top: PARA.top,
            width: PARA.width,
            height: PARA.height,
            borderRadius: radius,
            background: colors.white,
            boxShadow: shadow.lift,
            opacity: card,
            transform: `scale(${0.85 + card * 0.15})`,
          }}
        />
        {copy.research.lines.map((line, i) => {
          const p = sp(f, 42 + i * 4, "soft");
          const lit = sp(f, 50 + i * 4, "pop");
          const b = badgeCenter(i);
          return (
            <React.Fragment key={line}>
              <div
                style={{
                  position: "absolute",
                  left: PARA.left + 48,
                  top: b.y - 26,
                  fontFamily: fonts.serif,
                  fontSize: 44,
                  fontWeight: 500,
                  letterSpacing: "-0.02em",
                  color: colors.text,
                  opacity: p,
                  filter: `blur(${(1 - p) * 8}px)`,
                  whiteSpace: "nowrap",
                }}
              >
                {line}
              </div>
              {i > 0 || f < RESEARCH.badgeClick ? (
                <div
                  style={{
                    position: "absolute",
                    left: b.x - 30,
                    top: b.y - 24,
                    width: 60,
                    height: 48,
                    borderRadius: 14,
                    background: lit > 0.5 ? colors.terracotta : colors.ui,
                    color: lit > 0.5 ? colors.white : colors.muted,
                    fontFamily: fonts.sans,
                    fontSize: 24,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: p,
                    transform: `scale(${1 + Math.sin(Math.min(1, lit) * Math.PI) * 0.35})`,
                  }}
                >
                  {i + 1}
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>

      <div style={{ opacity: 1 - outro }}>
        <Caption lines={copy.research.caption} delay={10} />
      </div>

      {/* citation [1] is clicked → swells into the hub of the next scene */}
      {f >= RESEARCH.badgeClick
        ? (() => {
            const b = badgeCenter(0);
            const w = mix(60, HUB.d, morph);
            const h = mix(48, HUB.d, morph);
            const cx = mix(b.x, HUB.x, morph);
            const cy = mix(b.y, HUB.y, morph);
            return (
              <div
                style={{
                  position: "absolute",
                  left: cx - w / 2,
                  top: cy - h / 2,
                  width: w,
                  height: h,
                  borderRadius: mix(14, HUB.d / 2, morph),
                  background: morph > 0.7 ? colors.white : colors.terracotta,
                  boxShadow: shadow.lift,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: colors.white,
                  fontFamily: fonts.sans,
                  fontWeight: 700,
                  fontSize: 24,
                }}
              >
                {morph < 0.3 ? "1" : null}
                {morph > 0.7 ? (
                  <div style={{ opacity: (morph - 0.7) / 0.3 }}>
                    <Wordmark size={54} withMark={false} />
                  </div>
                ) : null}
              </div>
            );
          })()
        : null}
    </AbsoluteFill>
  );
};
