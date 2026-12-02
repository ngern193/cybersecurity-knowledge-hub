import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "../fonts";

export type CtaSceneProps = {
  title?: string;
  highlight?: string;
  line1?: string;
  line2?: string;
  button?: string;
};

export const CtaScene: React.FC<CtaSceneProps> = ({
  title = "ສົງໄສ?",
  highlight = "ຢ່າກົດ!",
  line1 = "ໂທຫາອົງກອນໂດຍກົງ",
  line2 = "ຫຼື ລາຍງານໃຫ້ຝ່າຍ IT",
  button = "👉 Subscribe ຮູ້ທັນໄພໄຊເບີ",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      name="CTA"
      style={{
        backgroundColor: "#0b1020",
        justifyContent: "center",
        alignItems: "center",
        fontFamily,
        padding: "100px 80px",
      }}
    >
      <Interactive.Div
        name="Shield"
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
        🛡️
      </Interactive.Div>
      <Interactive.Div
        name="CTA title"
        style={{
          marginTop: 40,
          color: "#ffffff",
          fontSize: 100,
          fontWeight: 900,
          lineHeight: 1.35,
          textAlign: "center",
          opacity: interpolate(frame, [0.3 * fps, 0.7 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {title} <span style={{ color: "#ff4d5e" }}>{highlight}</span>
      </Interactive.Div>
      <Interactive.Div
        name="CTA subtitle"
        style={{
          marginTop: 32,
          color: "#9fb3d9",
          fontSize: 56,
          fontWeight: 700,
          lineHeight: 1.45,
          textAlign: "center",
          opacity: interpolate(frame, [0.8 * fps, 1.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {line1}
        <br />
        {line2}
      </Interactive.Div>
      <Interactive.Div
        name="Follow button"
        style={{
          marginTop: 90,
          backgroundColor: "#ff4d5e",
          color: "#ffffff",
          fontSize: 60,
          fontWeight: 900,
          padding: "28px 64px",
          borderRadius: 999,
          opacity: interpolate(frame, [1.5 * fps, 1.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [1.5 * fps, 2 * fps, 2.5 * fps, 3 * fps], [0.8, 1.05, 1, 1.05], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.55, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        {button}
      </Interactive.Div>
    </AbsoluteFill>
  );
};
