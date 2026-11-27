import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "../fonts";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      name="Hook"
      style={{
        backgroundColor: "#0b1020",
        justifyContent: "center",
        alignItems: "center",
        fontFamily,
        padding: "100px 80px",
      }}
    >
      <Interactive.Div
        name="Warning icon"
        style={{
          fontSize: 260,
          scale: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [0.5 * fps, 0.6 * fps, 0.7 * fps, 0.8 * fps], ["0deg", "-8deg", "8deg", "0deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        ⚠️
      </Interactive.Div>
      <Interactive.Div
        name="Hook title"
        style={{
          marginTop: 40,
          color: "#ffffff",
          fontSize: 104,
          fontWeight: 900,
          lineHeight: 1.35,
          textAlign: "center",
          opacity: interpolate(frame, [0.4 * fps, 0.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.4 * fps, 0.9 * fps], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        5 ສັນຍານ
        <br />
        ອີເມວ <span style={{ color: "#ff4d5e" }}>Phishing</span>
      </Interactive.Div>
      <Interactive.Div
        name="Hook subtitle"
        style={{
          marginTop: 36,
          color: "#9fb3d9",
          fontSize: 52,
          fontWeight: 700,
          textAlign: "center",
          opacity: interpolate(frame, [1.2 * fps, 1.7 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        ຂໍ້ທີ 3 ຄົນສ່ວນຫຼາຍພາດ!
      </Interactive.Div>
    </AbsoluteFill>
  );
};
