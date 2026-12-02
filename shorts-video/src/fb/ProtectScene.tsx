import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "../fonts";

const steps = [
  { icon: "🔐", text: "ເປີດ 2FA (ຢືນຢັນ 2 ຂັ້ນຕອນ)" },
  { icon: "🔑", text: "ລະຫັດຜ່ານຍາວ ແລະ ບໍ່ໃຊ້ຊ້ຳ" },
  { icon: "🚫", text: "ຢ່າ login ຜ່ານລິ້ງແປກໆ" },
];

export const ProtectScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      name="Protect"
      style={{
        backgroundColor: "#0b1020",
        justifyContent: "center",
        alignItems: "center",
        fontFamily,
        padding: "100px 80px",
      }}
    >
      <Interactive.Div
        name="Protect title"
        style={{
          color: "#ffffff",
          fontSize: 88,
          fontWeight: 900,
          lineHeight: 1.35,
          textAlign: "center",
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        ກັນບັນຊີເຈົ້າ
        <br />
        <span style={{ color: "#7ee0a1" }}>ບໍ່ໃຫ້ຖືກແຮັກ</span>
      </Interactive.Div>
      <div style={{ marginTop: 80, width: "100%" }}>
        {steps.map((step, i) => (
          <div
            key={step.text}
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: 32,
              backgroundColor: "#16203a",
              borderRadius: 28,
              padding: "36px 40px",
              color: "#ffffff",
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.4,
              opacity: interpolate(frame, [(0.6 + i * 0.7) * fps, (0.9 + i * 0.7) * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(
                frame,
                [(0.6 + i * 0.7) * fps, (1 + i * 0.7) * fps],
                ["-80px 0px", "0px 0px"],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                },
              ),
            }}
          >
            <span style={{ fontSize: 72, marginRight: 32 }}>{step.icon}</span>
            {step.text}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
