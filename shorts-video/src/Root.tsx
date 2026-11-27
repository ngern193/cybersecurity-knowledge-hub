import { Composition, Folder } from "remotion";
import { PhishingShort, TOTAL_DURATION } from "./PhishingShort";
import { HookScene } from "./scenes/HookScene";
import { SignScene } from "./scenes/SignScene";
import { CtaScene } from "./scenes/CtaScene";
import { signs } from "./signs";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="PhishingShort-Scenes">
        <Composition id="Hook" component={HookScene} width={1080} height={1920} fps={30} durationInFrames={90} />
        <Composition
          id="Sign"
          component={SignScene}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={120}
          defaultProps={signs[0]}
        />
        <Composition id="CTA" component={CtaScene} width={1080} height={1920} fps={30} durationInFrames={120} />
      </Folder>
      <Composition
        id="PhishingShort"
        component={PhishingShort}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={TOTAL_DURATION}
      />
    </>
  );
};
