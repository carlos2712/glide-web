import { Composition } from "remotion";
import { HowToUseGlideTouch, TOTAL_FRAMES } from "./HowToUseGlideTouch";
import { FPS } from "./theme";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="HowToUseGlideTouch"
    component={HowToUseGlideTouch}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
