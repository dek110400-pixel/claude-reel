import { useSceneFrame } from "../world/sceneFrame";
import React from "react";
import { AbsoluteFill } from "remotion";
import { lerp, mix, sp } from "../anim";
import { Caption } from "../components/Caption";
import { Bar, Card } from "../components/Card";
import { CheckIcon, DocIcon } from "../components/Icons";
import { copy } from "../copy";
import { colors, fonts, radius, shadow } from "../theme";
import { ARTIFACT, ArtifactWindow } from "./S03Artifact";
import { DECK, deckX } from "../world/layout";
import { pointerAt } from "../world/cursor";
import { sceneStart } from "../theme";

const DOC = { left: 200, top: 262, width: 600, height: 700 };
const SLIDE = { w: DECK.w, h: DECK.h, gap: DECK.gap, top: DECK.top };
const ORIGIN = { x: 540, y: 640 }; // where everything fans out from (the shrunk artifact)

const Slide: React.FC<{ i: number; title: string; f: number }> = ({ i, title, f }) => {
  const dark = i === 0;
  const fg = dark ? colors.ivory : colors.text;
  const grow = (d: number) => sp(f, d, "soft");
  return (
    <div
      style={{
        width: SLIDE.w,
        height: SLIDE.h,
        borderRadius: 18,
        background: dark ? colors.dark : colors.white,
        boxShadow: shadow.card,
        padding: 26,
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <div style={{ fontFamily: fonts.serif, fontSize: 34, fontWeight: 500, color: fg, letterSpacing: "-0.02em" }}>{title}</div>
      {i === 0 ? (
        <div style={{ position: "absolute", right: -40, bottom: -40, width: 170, height: 170, borderRadius: "50%", background: colors.terracotta, transform: `scale(${0.6 + grow(20) * 0.4})` }} />
      ) : null}
      {i === 1 ? (
        <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{ flex: 1, height: 100, borderRadius: 12, background: k === 1 ? "rgba(217,119,87,0.25)" : colors.ivory, transform: `scaleY(${grow(18 + k * 3)})`, transformOrigin: "bottom" }} />
          ))}
        </div>
      ) : null}
      {i === 2 ? (
        <div style={{ position: "relative", marginTop: 56, height: 40 }}>
          <div style={{ position: "absolute", top: 18, left: 0, height: 4, width: `${grow(18) * 100}%`, background: colors.ui, borderRadius: 2 }} />
          {[0, 1, 2, 3].map((k) => (
            <div key={k} style={{ position: "absolute", left: `${k * 31}%`, top: 6, width: 28, height: 28, borderRadius: 14, background: k === 3 ? colors.terracotta : colors.green, transform: `scale(${grow(20 + k * 3)})` }} />
          ))}
        </div>
      ) : null}
      {i === 3 ? (
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }}>
          {[0.9, 0.7, 0.8].map((w, k) => (
            <div key={k} style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 18, height: 18, borderRadius: 9, background: colors.terracotta }} />
              <Bar w={`${w * 80 * grow(18 + k * 3)}%`} h={14} />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export const S04DocsSlides: React.FC = () => {
  const f = useSceneFrame();
  const g = f + sceneStart("04-docs-slides");

  // 1. artifact (from scene 3) folds down into a small tile at ORIGIN
  const fold = sp(f, 0, "snappy", 12);
  const art = {
    w: mix(ARTIFACT.width, 220, fold),
    h: mix(ARTIFACT.height, 220, fold),
  };
  const artX = mix(ARTIFACT.left, ORIGIN.x - 110, fold);
  const artY = mix(ARTIFACT.top, ORIGIN.y - 110, fold);
  const artFade = 1 - lerp(f, [9, 15], [0, 1]);

  // 2. document fans out to the upper area
  const d = sp(f, 7, "soft");
  const docFloat = Math.sin(f / 18) * 5;
  const docCx = DOC.left + DOC.width / 2;
  const docCy = DOC.top + DOC.height / 2;

  // 3. slides fan out, then scroll horizontally forever
  // grabbed slide: follows the pointer, then fills the whole screen (zoom-through into scene 5)
  const grabbed = f >= DECK.grabAt;
  const ptr = pointerAt(g);
  const fill = lerp(f, [DECK.fillFrom, DECK.fillTo], [0, 1], (t) => t * t * (3 - 2 * t));
  const pick = sp(f, DECK.grabAt, "snappy", 8);
  const held = { x: ptr.x - SLIDE.w / 2, y: ptr.y - SLIDE.h / 2, w: SLIDE.w * (1 + pick * 0.12), h: SLIDE.h * (1 + pick * 0.12) };
  const slideRect = {
    x: mix(held.x - (held.w - SLIDE.w) / 2, 0, fill),
    y: mix(held.y - (held.h - SLIDE.h) / 2, 0, fill),
    w: mix(held.w, 1080, fill),
    h: mix(held.h, 1920, fill),
  };
  const fadeRest = 1 - lerp(f, [DECK.fillFrom + 4, DECK.fillTo - 2], [0, 1]);

  return (
    <AbsoluteFill>
      {/* depth: giant page-corner shapes drifting */}
      <div style={{ position: "absolute", left: -120 + f * 0.8, top: 380, width: 420, height: 540, borderRadius: 40, border: `3px solid rgba(217,119,87,0.14)`, transform: `rotate(${-12 + f * 0.05}deg)` }} />
      <div style={{ position: "absolute", right: -160 - f * 0.6, top: 200, width: 380, height: 380, borderRadius: "50%", border: `3px solid rgba(196,98,63,0.12)` }} />

      {/* the document */}
      <div
        style={{
          position: "absolute",
          left: DOC.left,
          top: DOC.top,
          width: DOC.width,
          height: DOC.height,
          transform: `translate(${(1 - d) * (ORIGIN.x - docCx)}px, ${(1 - d) * (ORIGIN.y - docCy) + docFloat}px) scale(${0.3 + d * 0.7}) rotate(${mix(14, -3, d)}deg)`,
          opacity: Math.min(1, d * 3),
        }}
      >
        <Card style={{ inset: 0, padding: "44px 48px", fontFamily: fonts.sans, color: colors.text }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, color: colors.muted, fontSize: 20, fontWeight: 600 }}>
            <DocIcon size={30} color={colors.terracotta} stroke={2.2} /> DOCUMENT
          </div>
          <div style={{ fontFamily: fonts.serif, fontSize: 54, fontWeight: 500, letterSpacing: "-0.03em", marginTop: 18 }}>{copy.docs.docTitle}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 26 }}>
            {[0.95, 0.88, 0.92, 0.6].map((w, i) => (
              <Bar key={i} w={`${w * 100 * lerp(f, [14 + i * 3, 24 + i * 3], [0, 1])}%`} />
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 40 }}>
            {copy.docs.checklist.map((item, i) => {
              const at = 34 + i * 9;
              const c = sp(f, at, "snappy");
              const appear = sp(f, 22 + i * 4, "soft");
              return (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontWeight: 500, opacity: appear, transform: `translateX(${(1 - appear) * 30}px)` }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, border: `3px solid ${c > 0.5 ? colors.green : colors.ui}`, background: c > 0.5 ? colors.green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + Math.sin(c * Math.PI) * 0.15})` }}>
                    <CheckIcon size={30} color={colors.white} stroke={3} progress={c} />
                  </div>
                  <span style={{ color: c > 0.5 ? colors.muted : colors.text, textDecoration: c > 0.9 ? "line-through" : "none", textDecorationColor: colors.muted }}>{item}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* the deck: 4 slides fanning out of the origin into a scrolling strip */}
      <div
        style={{
          position: "absolute",
          left: 60,
          width: 900,
          top: SLIDE.top - 40,
          height: SLIDE.h + 80,
          maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        }}
      >
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const i = k % 4;
          const p = sp(f, 12 + k * 3, "soft");
          if (k === DECK.grabIndex && f >= DECK.grabAt) return null; // in the pointer's hand
          const finalX = deckX(k, f) - 60;
          const fromX = ORIGIN.x - 60 - SLIDE.w / 2;
          const fromY = ORIGIN.y - SLIDE.top;
          return (
            <div
              key={k}
              style={{
                position: "absolute",
                top: 40,
                left: 0,
                transform: `translate(${mix(fromX, finalX, p)}px, ${mix(fromY, 0, p)}px) rotate(${mix(-20 + k * 8, 0, p)}deg) scale(${mix(0.4, 1, p)})`,
                opacity: Math.min(1, p * 2),
              }}
            >
              <Slide i={i} title={copy.docs.slides[i]} f={f - k * 3} />
            </div>
          );
        })}
      </div>

      {/* shrinking artifact (match cut from scene 3) */}
      {artFade > 0 && f >= 0 ? (
        <div style={{ position: "absolute", left: artX, top: artY, width: art.w, height: art.h, borderRadius: radius, background: colors.white, boxShadow: shadow.lift, overflow: "hidden", opacity: artFade }}>
          <div style={{ width: ARTIFACT.width, height: ARTIFACT.height, transform: `scale(${art.w / ARTIFACT.width}, ${art.h / ARTIFACT.height})`, transformOrigin: "0 0" }}>
            <ArtifactWindow f={90 + f} />
          </div>
        </div>
      ) : null}

      <div style={{ opacity: fadeRest }}>
        <Caption lines={copy.docs.caption} delay={10} />
      </div>

      {grabbed ? (
        <div
          style={{
            position: "absolute",
            left: slideRect.x,
            top: slideRect.y,
            width: slideRect.w,
            height: slideRect.h,
            borderRadius: mix(18, 0, fill),
            background: colors.white,
            boxShadow: shadow.lift,
            overflow: "hidden",
            transform: `rotate(${(1 - fill) * (pick * 3 + Math.sin(f / 5) * 1.5)}deg)`,
          }}
        >
          <div style={{ width: SLIDE.w, height: SLIDE.h, transform: `scale(${slideRect.w / SLIDE.w})`, transformOrigin: "0 0", opacity: 1 - fill * 0.85 }}>
            <Slide i={DECK.grabIndex} title={copy.docs.slides[DECK.grabIndex]} f={40} />
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
