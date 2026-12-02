/**
 * THE POINTER — the protagonist of the spot.
 * One continuous path across the whole 28 s. Each keyframe is expressed either
 * in a scene's local space (it follows that screen when the camera moves) or in
 * screen space. Positions are converted to screen at the current frame, then
 * eased, so the pointer can "hold" a screen, drag the world, or ride a pan.
 */
import { Easing, interpolate } from "remotion";
import { HOOK } from "../scenes/S01Hook";
import { ARTIFACT, ARTIFACT_GRAB, CLICKS, PLUS_BTN } from "../scenes/S03Artifact";
import { SceneId, sceneStart } from "../theme";
import { sceneToScreen } from "./camera";
import {
  AGENT,
  APPS,
  badgeCenter,
  DECK,
  deckX,
  gridCellCenter,
  MEMORY,
  MIC,
  orbitPos,
  OUTRO_T,
  projectRow,
  RESEARCH,
  SEARCH,
  SHEET,
  VOICE,
} from "./layout";

type Space = SceneId | "screen";
type Key = { g: number; space: Space; x: number; y: number };

const S = sceneStart;
const k = (space: Space, local: number, x: number, y: number): Key => ({
  g: space === "screen" ? local : S(space) + local,
  space,
  x,
  y,
});

const sendBtn = { x: 264 + 482, y: 236 + 978 };
const chatCard = { x: 264 + 276, y: 236 + 795 };
const plus = { x: PLUS_BTN.x + 92, y: PLUS_BTN.y + 4 };
const grabPt = { x: ARTIFACT.left + ARTIFACT_GRAB.dx, y: ARTIFACT.top + ARTIFACT_GRAB.dy };
const slideGrab = (f: number) => ({ x: deckX(DECK.grabIndex, f) + DECK.w / 2, y: DECK.top + DECK.h / 2 });
const cellA = gridCellCenter(SHEET.selectCol, 0);
const cellB = gridCellCenter(SHEET.selectCol, 5);
const filesAt = (f: number) => orbitPos(APPS.grabIndex, f);
const row0 = projectRow(0);
const SLEEP_SPOT = { x: 170, y: 1290 };

export const KEYS: Key[] = [
  // 01 hook — born from the caret, clicks "fix"
  k("01-hook", HOOK.spawn, HOOK.caretEnd.x, HOOK.caretEnd.y),
  k("01-hook", HOOK.click - 1, HOOK.fix.x, HOOK.fix.y),
  k("01-hook", 57, HOOK.fix.x + 10, HOOK.fix.y + 20),
  // 02 chat — send, then tap the artifact card
  k("02-chat", 12, 700, 1120),
  k("02-chat", 29, sendBtn.x, sendBtn.y),
  k("02-chat", 33, sendBtn.x + 6, sendBtn.y + 4),
  k("02-chat", 60, 760, 1150),
  k("02-chat", 80, chatCard.x, chatCard.y),
  k("02-chat", 89, chatCard.x + 4, chatCard.y + 2),
  // 03 artifact — ride the growing window, click + twice, grab the title bar
  k("03-artifact", 22, 760, 900),
  k("03-artifact", CLICKS[0] - 3, plus.x, plus.y),
  k("03-artifact", CLICKS[0] + 6, plus.x + 18, plus.y + 22),
  k("03-artifact", CLICKS[1] - 3, plus.x, plus.y),
  k("03-artifact", CLICKS[1] + 4, plus.x + 10, plus.y + 14),
  k("03-artifact", ARTIFACT_GRAB.at - 2, grabPt.x, grabPt.y),
  k("03-artifact", ARTIFACT_GRAB.at, grabPt.x, grabPt.y),
  // carried: yank up, ride the pan down, set it down on the next screen
  k("screen", S("03-artifact") + 80, grabPt.x + 90, grabPt.y - 110),
  k("04-docs-slides", 0, grabPt.x, grabPt.y),
  // 04 docs — leave, then grab a slide from the moving carousel
  k("04-docs-slides", 14, 830, 640),
  k("04-docs-slides", 40, 760, 960),
  k("04-docs-slides", DECK.grabAt - 4, slideGrab(DECK.grabAt - 4).x, slideGrab(DECK.grabAt - 4).y),
  k("04-docs-slides", DECK.grabAt, slideGrab(DECK.grabAt).x, slideGrab(DECK.grabAt).y),
  k("04-docs-slides", DECK.centerAt, 540, 880),
  k("04-docs-slides", 76, 560, 900),
  k("04-docs-slides", 88, 520, 560),
  // 05 sheets — marquee-select a column, then fling the dashboard sideways
  k("05-sheets", SHEET.selectFrom - 3, cellA.x, cellA.y),
  k("05-sheets", SHEET.selectFrom, cellA.x, cellA.y),
  k("05-sheets", SHEET.selectTo, cellB.x, cellB.y),
  k("05-sheets", 36, cellB.x + 120, cellB.y + 120),
  k("05-sheets", 48, 600, 900),
  k("05-sheets", SHEET.flickAt, 470, 880),
  k("screen", S("05-sheets") + SHEET.flickTo, 930, 900),
  // 06 research — click the search field, wait, click citation [1]
  k("06-research", SEARCH.clickAt - 2, SEARCH.left + 150, SEARCH.top + 50),
  k("06-research", SEARCH.clickAt + 6, SEARCH.left + 160, SEARCH.top + 66),
  k("06-research", 30, 760, 620),
  k("06-research", RESEARCH.badgeClick - 3, badgeCenter(0).x, badgeCenter(0).y),
  k("06-research", RESEARCH.badgeClick + 2, badgeCenter(0).x + 6, badgeCenter(0).y + 6),
  k("06-research", 74, 720, 1040),
  // 07 connectors — catch the Files icon on its orbit and carry it away
  k("07-connectors", 34, 380, 1150),
  k("07-connectors", APPS.grabAt - 3, filesAt(APPS.grabAt - 3).x, filesAt(APPS.grabAt - 3).y),
  k("07-connectors", APPS.grabAt, filesAt(APPS.grabAt).x, filesAt(APPS.grabAt).y),
  k("07-connectors", 58, 560, 980),
  k("08-memory", MEMORY.drop, row0.x + row0.w / 2, row0.y + row0.h / 2),
  // 08 memory — rest, then doze off in the corner
  k("08-memory", 16, 640, 1180),
  k("08-memory", 40, 660, 1160),
  k("screen", S("08-memory") + MEMORY.sleepAt, SLEEP_SPOT.x, SLEEP_SPOT.y),
  k("screen", S("09-agent") + AGENT.wakeAt, SLEEP_SPOT.x, SLEEP_SPOT.y),
  // wake up → run to the microphone on the next screen
  k("screen", S("09-agent") + AGENT.wakeAt + 4, SLEEP_SPOT.x + 10, SLEEP_SPOT.y - 60),
  k("10-voice", VOICE.micClick - 1, MIC.x, MIC.y),
  k("10-voice", VOICE.micClick + 4, MIC.x + 8, MIC.y + 8),
  k("10-voice", 24, 800, 1250),
  k("10-voice", 59, 830, 1270),
  // 11 outro — ride the pull-back, then dive into the centre
  k("screen", S("11-outro") + OUTRO_T.dive, 830, 1240),
  k("screen", S("11-outro") + OUTRO_T.diveEnd, 540, 840),
].sort((a, b) => a.g - b.g);

/** Click moments (global frames). */
export const PRESSES: number[] = [
  S("01-hook") + HOOK.click,
  S("02-chat") + 31,
  S("02-chat") + 82,
  S("03-artifact") + CLICKS[0],
  S("03-artifact") + CLICKS[1],
  S("06-research") + SEARCH.clickAt,
  S("06-research") + RESEARCH.badgeClick,
  S("10-voice") + VOICE.micClick,
];

/** Hold (drag) ranges, global frames [start, end]. */
export const HOLDS: [number, number][] = [
  [S("03-artifact") + ARTIFACT_GRAB.at, S("04-docs-slides")],
  [S("04-docs-slides") + DECK.grabAt, S("04-docs-slides") + 74],
  [S("05-sheets") + SHEET.selectFrom, S("05-sheets") + SHEET.selectTo],
  [S("05-sheets") + SHEET.flickAt, S("05-sheets") + SHEET.flickTo],
  [S("07-connectors") + APPS.grabAt, S("08-memory") + MEMORY.drop],
];

export const SLEEP: [number, number] = [S("08-memory") + MEMORY.sleepAt, S("09-agent") + AGENT.wakeAt];
export const VISIBLE: [number, number] = [S("01-hook") + HOOK.spawn, S("11-outro") + OUTRO_T.diveEnd];

const ease = Easing.bezier(0.42, 0, 0.22, 1);

const toScreen = (key: Key, g: number) =>
  key.space === "screen" ? { x: key.x, y: key.y } : sceneToScreen(g, key.space, key.x, key.y);

/** Pointer position on screen at global frame g. */
export const pointerAt = (g: number) => {
  if (g <= KEYS[0].g) return toScreen(KEYS[0], g);
  const last = KEYS[KEYS.length - 1];
  if (g >= last.g) return toScreen(last, g);
  let i = 0;
  while (KEYS[i + 1].g <= g) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const t = b.g === a.g ? 1 : ease((g - a.g) / (b.g - a.g));
  const pa = toScreen(a, g);
  const pb = toScreen(b, g);
  return { x: pa.x + (pb.x - pa.x) * t, y: pa.y + (pb.y - pa.y) * t };
};

export const isHolding = (g: number) => HOLDS.some(([s, e]) => g >= s && g <= e);

/** 0→1→0 squash around each click. */
export const pressAt = (g: number) =>
  Math.max(
    0,
    ...PRESSES.map((p) => interpolate(g, [p - 2, p, p + 3], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
  );

/** Ripple progress (0..1) of the latest click, or 0. */
export const rippleAt = (g: number) => {
  const p = [...PRESSES].reverse().find((x) => g >= x && g < x + 14);
  return p === undefined ? 0 : (g - p) / 14;
};
