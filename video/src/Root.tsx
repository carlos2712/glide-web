import { Composition } from "remotion";
import { HowToUseGlidepad, TOTAL_FRAMES } from "./HowToUseGlidepad";
import { FPS } from "./theme";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="HowToUseGlidepad"
    component={HowToUseGlidepad}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
