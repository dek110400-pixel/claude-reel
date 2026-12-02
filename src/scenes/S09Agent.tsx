import { useSceneFrame } from "../world/sceneFrame";
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { lerp, mix, rand, sp } from "../anim";
import { Caption } from "../components/Caption";
import { Bar } from "../components/Card";
import { CheckIcon } from "../components/Icons";
import { copy } from "../copy";
import { colors, fonts, radius } from "../theme";
import { AGENT, BROWSER, FIELDS, SUBMIT, TASKS } from "../world/layout";

/** The agent's own pointer: terracotta, working alone. */
const AgentArrow: React.FC<{ x: number; y: number; press: number }> = ({ x, y, press }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${1 - press * 0.18})`, transformOrigin: "4px 3px", filter: "drop-shadow(0 6px 14px rgba(217,119,87,0.55))" }}>
    <svg width={52} height={52} viewBox="0 0 28 28">
      <path d="M4 3 L4 22 L9.5 17 L13 25 L16.5 23.5 L13 15.8 L20.5 15.5 Z" fill={colors.terracotta} stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  </div>
);

export const S09Agent: React.FC = () => {
  const f = useSceneFrame();
  const in1 = sp(f, -10, "soft");
  const in2 = sp(f, -6, "soft");

  // agent pointer path: field 1 → 2 → 3 → submit
  const stops = [
    { f: -4, x: BROWSER.left + 330, y: BROWSER.top + 120 },
    ...FIELDS.map((fl, i) => ({ f: AGENT.fieldClick[i], x: BROWSER.left + 300, y: fl.y + 44 })),
    { f: AGENT.submitClick, x: SUBMIT.x + 40, y: SUBMIT.y + 8 },
    { f: 75, x: SUBMIT.x + 90, y: SUBMIT.y + 70 },
  ];
  const ax = interpolate(f, stops.map((s) => s.f), stops.map((s) => s.x), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => t * t * (3 - 2 * t) });
  const ay = interpolate(f, stops.map((s) => s.f), stops.map((s) => s.y), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => t * t * (3 - 2 * t) });
  const clicks = [...AGENT.fieldClick, AGENT.submitClick];
  const press = Math.max(0, ...clicks.map((c) => interpolate(f, [c - 1, c + 1, c + 4], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const sent = sp(f, AGENT.submitClick + 1, "pop");

  // time-lapse clock: hands accelerate
  const minuteDeg = Math.pow(Math.max(0, f + 14), 2) * 0.9;
  const moon = sp(f, -8, "soft", 60);

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #0E0E0D 0%, ${colors.dark} 55%, #2A231F 100%)` }}>
      {/* stars */}
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: rand(i) * 1080,
            top: rand(i + 40) * 1300,
            width: 3 + rand(i + 80) * 3,
            height: 3 + rand(i + 80) * 3,
            borderRadius: "50%",
            background: colors.ivory,
            opacity: 0.15 + 0.35 * Math.abs(Math.sin(f / 10 + i)),
          }}
        />
      ))}

      {/* rising moon (behind the cards) */}
      <div
        style={{
          position: "absolute",
          left: 760,
          top: mix(560, 250, moon),
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: colors.ivory,
          boxShadow: "0 0 80px 20px rgba(245,240,232,0.25)",
        }}
      >
        <div style={{ position: "absolute", left: 40, top: 30, width: 30, height: 30, borderRadius: "50%", background: "rgba(31,30,29,0.08)" }} />
        <div style={{ position: "absolute", left: 85, top: 80, width: 20, height: 20, borderRadius: "50%", background: "rgba(31,30,29,0.08)" }} />
      </div>

      {/* clock */}
      <div style={{ position: "absolute", left: 150, top: 250, width: 140, height: 140, borderRadius: "50%", border: `5px solid ${colors.ivory}`, opacity: 0.9 }}>
        {[0, 1, 2, 3].map((q) => (
          <div key={q} style={{ position: "absolute", left: 65, top: 6, width: 4, height: 14, background: colors.ivory, transformOrigin: "2px 59px", transform: `rotate(${q * 90}deg)` }} />
        ))}
        <div style={{ position: "absolute", left: 66, top: 22, width: 4, height: 48, borderRadius: 2, background: colors.terracotta, transformOrigin: "2px 48px", transform: `rotate(${minuteDeg}deg)` }} />
        <div style={{ position: "absolute", left: 65, top: 38, width: 6, height: 32, borderRadius: 3, background: colors.ivory, transformOrigin: "3px 32px", transform: `rotate(${minuteDeg / 12 + 300}deg)` }} />
      </div>

      {/* browser: the agent fills the form */}
      <div
        style={{
          position: "absolute",
          left: BROWSER.left,
          top: BROWSER.top,
          width: BROWSER.width,
          height: BROWSER.height,
          borderRadius: radius,
          background: colors.white,
          overflow: "hidden",
          opacity: in1,
          transform: `translateY(${(1 - in1) * 80}px)`,
          fontFamily: fonts.sans,
          color: colors.text,
        }}
      >
        <div style={{ height: 64, background: colors.ivory, display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
          {[0, 1, 2].map((d) => (
            <div key={d} style={{ width: 14, height: 14, borderRadius: 7, background: colors.ui }} />
          ))}
          <div style={{ flex: 1, height: 30, borderRadius: 15, background: colors.white, marginLeft: 10 }} />
        </div>
        <div style={{ fontFamily: fonts.serif, fontSize: 40, fontWeight: 500, padding: "32px 30px 0" }}>Venue booking</div>
      </div>
      {FIELDS.map((fl, i) => {
        const at = AGENT.fieldClick[i];
        const typed = Math.max(0, Math.min(fl.value.length, Math.floor((f - at - 1) * 1.3)));
        const active = f >= at && f < (AGENT.fieldClick[i + 1] ?? AGENT.submitClick);
        return (
          <div key={fl.label} style={{ position: "absolute", left: BROWSER.left + 30, top: fl.y, width: BROWSER.width - 60, opacity: in1, fontFamily: fonts.sans }}>
            <div style={{ fontSize: 20, fontWeight: 600, color: colors.muted }}>{fl.label}</div>
            <div style={{ marginTop: 10, height: 64, borderRadius: 14, border: `2px solid ${active ? colors.terracotta : colors.ui}`, display: "flex", alignItems: "center", padding: "0 18px", fontSize: 26, fontWeight: 500, color: colors.text }}>
              {fl.value.slice(0, typed)}
            </div>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: BROWSER.left + 30,
          top: SUBMIT.y - 36,
          width: BROWSER.width - 60,
          height: 72,
          borderRadius: 16,
          background: sent > 0.5 ? colors.green : colors.dark,
          color: colors.white,
          fontFamily: fonts.sans,
          fontSize: 26,
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          opacity: in1,
          transform: `scale(${1 - press * (f > AGENT.submitClick - 3 ? 0.05 : 0)})`,
        }}
      >
        {sent > 0.5 ? (
          <>
            <CheckIcon size={30} color={colors.white} stroke={3} progress={sent} /> Booked
          </>
        ) : (
          "Submit"
        )}
      </div>

      {/* task list ticks itself */}
      <div
        style={{
          position: "absolute",
          left: TASKS.left,
          top: TASKS.top,
          width: TASKS.width,
          height: TASKS.height,
          borderRadius: radius,
          background: colors.white,
          opacity: in2,
          transform: `translateY(${(1 - in2) * 80}px)`,
          padding: "34px 30px",
          fontFamily: fonts.sans,
          color: colors.text,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.08em", color: colors.muted }}>TONIGHT</div>
        {copy.agent.tasks.map((t, i) => {
          const c = sp(f, AGENT.taskChecks[i], "pop");
          const running = f >= (AGENT.taskChecks[i - 1] ?? -20) && f < AGENT.taskChecks[i];
          return (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 34 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 23,
                  flexShrink: 0,
                  background: c > 0.4 ? colors.green : "transparent",
                  border: `3px solid ${c > 0.4 ? colors.green : running ? colors.terracotta : colors.ui}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${1 + Math.sin(Math.min(c, 1) * Math.PI) * 0.25}) rotate(${running ? f * 12 : 0}deg)`,
                  borderTopColor: running ? "transparent" : undefined,
                }}
              >
                {c > 0.4 ? <CheckIcon size={30} color={colors.white} stroke={3} progress={c} /> : null}
              </div>
              <div style={{ fontSize: 25, fontWeight: 500, lineHeight: 1.2, color: c > 0.5 ? colors.muted : colors.text }}>{t}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 30, right: 30, bottom: 34 }}>
          <Bar w={`${lerp(f, [0, 60], [8, 100])}%`} h={10} color={colors.green} />
        </div>
      </div>

      {f > -4 ? <AgentArrow x={ax} y={ay} press={press} /> : null}

      <Caption lines={copy.agent.caption} delay={10} color={colors.ivory} />
    </AbsoluteFill>
  );
};
