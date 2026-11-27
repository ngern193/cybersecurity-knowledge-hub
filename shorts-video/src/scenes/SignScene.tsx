import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "../fonts";

export type SignSceneProps = {
  index: number;
  title: string;
  label: string;
  example: string;
  tip: string;
};

export const SignScene: React.FC<SignSceneProps> = ({
  index,
  title,
  label,
  example,
  tip,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      name="Sign"
      style={{
        backgroundColor: "#0b1020",
        fontFamily,
        padding: "100px 80px",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Interactive.Div
        name="Number badge"
        style={{
          width: 200,
          height: 200,
          borderRadius: 100,
          backgroundColor: "#ff4d5e",
          color: "#ffffff",
          fontSize: 120,
          fontWeight: 900,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          scale: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
            output: "perceptual-scale",
          }),
        }}
      >
        {index}
      </Interactive.Div>
      <Interactive.Div
        name="Sign title"
        style={{
          marginTop: 56,
          color: "#ffffff",
          fontSize: 92,
          fontWeight: 900,
          lineHeight: 1.35,
          textAlign: "center",
          opacity: interpolate(frame, [0.2 * fps, 0.6 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.2 * fps, 0.6 * fps], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {title}
      </Interactive.Div>
      <Interactive.Div
        name="Email card"
        style={{
          marginTop: 80,
          width: "100%",
          backgroundColor: "#ffffff",
          borderRadius: 32,
          padding: "48px 52px",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
          opacity: interpolate(frame, [0.6 * fps, 1 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.6 * fps, 1 * fps], ["0px 80px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ color: "#6b7280", fontSize: 44, fontWeight: 700 }}>{label}</div>
        <div
          style={{
            marginTop: 20,
            color: "#111827",
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.4,
            wordBreak: "break-word",
            backgroundColor: `rgba(255, 77, 94, ${interpolate(frame, [1.4 * fps, 1.8 * fps], [0, 0.18], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
            borderBottom: `8px solid rgba(255, 77, 94, ${interpolate(frame, [1.4 * fps, 1.8 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
            borderRadius: 12,
            padding: "8px 12px",
          }}
        >
          {example}
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Tip"
        style={{
          marginTop: 72,
          color: "#7ee0a1",
          fontSize: 56,
          fontWeight: 700,
          lineHeight: 1.45,
          textAlign: "center",
          opacity: interpolate(frame, [2 * fps, 2.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        ✅ {tip}
      </Interactive.Div>
    </AbsoluteFill>
  );
};
