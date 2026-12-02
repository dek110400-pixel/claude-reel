import React from "react";
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from "remotion";
import { Backdrop } from "./components/Backdrop";
import { SafeZones } from "./components/SafeZones";
import { copy } from "./copy";
import { S01Hook } from "./scenes/S01Hook";
import { S02Chat } from "./scenes/S02Chat";
import { S03Artifact } from "./scenes/S03Artifact";
import { Placeholder } from "./scenes/Placeholder";
import { DURATION_IN_FRAMES, END_HOLD, SceneId, TIMELINE } from "./theme";

export type VideoProps = {
  /** Shows the Reels/TikTok UI safe zones. Preview only (false in the render). */
  showSafeZones: boolean;
};

/** Which component plays each scene. Timing lives in theme.ts → SCENES. */
const SCENE_COMPONENTS: Record<SceneId, React.FC> = {
  "01-hook": S01Hook,
  "02-chat": S02Chat,
  "03-artifact": S03Artifact,
  "04-docs-slides": () => <Placeholder label="Docs + Slides" caption={copy.docs.caption} />,
  "05-sheets": () => <Placeholder label="Sheets" caption={copy.sheets.caption} />,
  "06-research": () => <Placeholder label="Research" caption={copy.research.caption} />,
  "07-connectors": () => <Placeholder label="Connectors" caption={copy.connectors.caption} />,
  "08-memory": () => <Placeholder label="Memory" caption={copy.memory.caption} />,
  "09-agent": () => <Placeholder label="Agent" caption={copy.agent.caption} />,
  "10-voice": () => <Placeholder label="Voice" caption={copy.voice.caption} />,
  "11-outro": () => <Placeholder label="Outro" caption={[copy.outro.tagline]} />,
};

const Timeline: React.FC = () => (
  <>
    <Backdrop />
    {TIMELINE.map((s) => {
      const Scene = SCENE_COMPONENTS[s.id];
      return (
        <Sequence key={s.id} name={s.label} from={s.from} durationInFrames={s.duration}>
          <Scene />
        </Sequence>
      );
    })}
  </>
);

export const Video: React.FC<VideoProps> = ({ showSafeZones }) => {
  const frame = useCurrentFrame();
  const holdFrom = DURATION_IN_FRAMES - END_HOLD;
  return (
    <AbsoluteFill style={{ backgroundColor: "#F5F0E8" }}>
      {/* last END_HOLD frames are frozen → clean Reel loop */}
      <Freeze frame={holdFrom} active={frame >= holdFrom}>
        <Timeline />
      </Freeze>
      {showSafeZones ? <SafeZones /> : null}
    </AbsoluteFill>
  );
};
