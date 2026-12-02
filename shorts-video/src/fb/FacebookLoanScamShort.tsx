import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { SignScene } from "../scenes/SignScene";
import { CtaScene } from "../scenes/CtaScene";
import { FbHookScene } from "./FbHookScene";
import { ChatScene } from "./ChatScene";
import { ProtectScene } from "./ProtectScene";
import { fbSigns } from "./fbSigns";

const T = 12;
export const FB_TOTAL_DURATION = 90 + 210 + fbSigns.length * 120 + 150 + 120 - (fbSigns.length + 3) * T;

export const FacebookLoanScamShort: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Hook" durationInFrames={90}>
      <FbHookScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Chat" durationInFrames={210}>
      <ChatScene />
    </TransitionSeries.Sequence>
    {fbSigns.flatMap((sign) => [
      <TransitionSeries.Transition
        key={`t-${sign.index}`}
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: T })}
      />,
      <TransitionSeries.Sequence key={`s-${sign.index}`} name={`Sign ${sign.index}`} durationInFrames={120}>
        <SignScene {...sign} />
      </TransitionSeries.Sequence>,
    ])}
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Protect" durationInFrames={150}>
      <ProtectScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="CTA" durationInFrames={120}>
      <CtaScene
        title="ຢືມເງິນ?"
        highlight="ໂທກວດກ່ອນ!"
        line1="ແຊຣ໌ໃຫ້ພໍ່ແມ່ ແລະ ໝູ່ເບິ່ງ"
        line2="ກ່ອນເຂົາຈະເສຍເງິນ"
        button="👉 Subscribe ຮູ້ທັນໄພໄຊເບີ"
      />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
