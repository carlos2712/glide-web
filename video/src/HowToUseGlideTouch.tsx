import { Series } from "remotion";
import { Intro, Outro } from "./scenes/IntroOutro";
import { AllowAccessibility, InstallHost } from "./scenes/Setup";
import { Pair } from "./scenes/Pair";
import { BEAT, Gestures } from "./scenes/Gestures";
import { s } from "./theme";

// See ../SCRIPT.md for the scene-by-scene script.
const scenes = [
  { component: Intro, frames: s(3) },
  { component: InstallHost, frames: s(5) },
  { component: AllowAccessibility, frames: s(5) },
  { component: Pair, frames: s(8) },
  { component: Gestures, frames: BEAT * 4 },
  { component: Outro, frames: s(4) },
];

export const TOTAL_FRAMES = scenes.reduce((sum, scene) => sum + scene.frames, 0);

export const HowToUseGlideTouch: React.FC = () => (
  <Series>
    {scenes.map(({ component: Component, frames }, i) => (
      <Series.Sequence key={i} durationInFrames={frames}>
        <Component />
      </Series.Sequence>
    ))}
  </Series>
);
