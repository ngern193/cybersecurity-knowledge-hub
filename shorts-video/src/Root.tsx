import { Composition, Folder } from "remotion";
import { PhishingShort, TOTAL_DURATION } from "./PhishingShort";
import { HookScene } from "./scenes/HookScene";
import { SignScene } from "./scenes/SignScene";
import { CtaScene } from "./scenes/CtaScene";
import { signs } from "./signs";
import { FacebookLoanScamShort, FB_TOTAL_DURATION } from "./fb/FacebookLoanScamShort";
import { FbHookScene } from "./fb/FbHookScene";
import { ChatScene } from "./fb/ChatScene";
import { ProtectScene } from "./fb/ProtectScene";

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
      <Folder name="FacebookLoanScam-Scenes">
        <Composition id="FbHook" component={FbHookScene} width={1080} height={1920} fps={30} durationInFrames={90} />
        <Composition id="FbChat" component={ChatScene} width={1080} height={1920} fps={30} durationInFrames={210} />
        <Composition id="FbProtect" component={ProtectScene} width={1080} height={1920} fps={30} durationInFrames={150} />
      </Folder>
      <Composition
        id="FacebookLoanScamShort"
        component={FacebookLoanScamShort}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={FB_TOTAL_DURATION}
      />
    </>
  );
};
