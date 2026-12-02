import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "../fonts";

export const FbHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      name="FB Hook"
      style={{
        backgroundColor: "#0b1020",
        justifyContent: "center",
        alignItems: "center",
        fontFamily,
        padding: "100px 80px",
      }}
    >
      <Interactive.Div
        name="Money icon"
        style={{
          fontSize: 240,
          scale: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        💬💸
      </Interactive.Div>
      <Interactive.Div
        name="Hook line 1"
        style={{
          marginTop: 40,
          color: "#ffffff",
          fontSize: 96,
          fontWeight: 900,
          lineHeight: 1.35,
          textAlign: "center",
          opacity: interpolate(frame, [0.3 * fps, 0.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.3 * fps, 0.8 * fps], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        ໝູ່ທັກມາຢືມເງິນ...
      </Interactive.Div>
      <Interactive.Div
        name="Hook line 2"
        style={{
          marginTop: 24,
          color: "#ff4d5e",
          fontSize: 96,
          fontWeight: 900,
          lineHeight: 1.35,
          textAlign: "center",
          opacity: interpolate(frame, [1.3 * fps, 1.6 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [1.3 * fps, 1.7 * fps], [1.4, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
            output: "perceptual-scale",
          }),
        }}
      >
        ແຕ່ມັນບໍ່ແມ່ນໝູ່ເຈົ້າ!
      </Interactive.Div>
    </AbsoluteFill>
  );
};
