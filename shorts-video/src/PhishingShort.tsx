import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { HookScene } from "./scenes/HookScene";
import { SignScene } from "./scenes/SignScene";
import { CtaScene } from "./scenes/CtaScene";
import { signs } from "./signs";

export const HOOK_DURATION = 90;
export const SIGN_DURATION = 120;
export const CTA_DURATION = 120;
export const TRANSITION_DURATION = 12;
export const TOTAL_DURATION =
  HOOK_DURATION +
  signs.length * SIGN_DURATION +
  CTA_DURATION -
  (signs.length + 1) * TRANSITION_DURATION;

export const PhishingShort: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Hook" durationInFrames={90}>
      <HookScene />
    </TransitionSeries.Sequence>
    {signs.flatMap((sign) => [
      <TransitionSeries.Transition
        key={`t-${sign.index}`}
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />,
      <TransitionSeries.Sequence
        key={`s-${sign.index}`}
        name={`Sign ${sign.index}`}
        durationInFrames={SIGN_DURATION}
      >
        <SignScene {...sign} />
      </TransitionSeries.Sequence>,
    ])}
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
    />
    <TransitionSeries.Sequence name="CTA" durationInFrames={120}>
      <CtaScene />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
