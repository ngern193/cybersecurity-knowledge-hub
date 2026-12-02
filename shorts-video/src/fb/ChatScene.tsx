import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "../fonts";

type Message = { from: "them" | "me"; text: string; at: number };

const messages: Message[] = [
  { from: "them", text: "ສະບາຍດີ ຫວ່າງບໍ່? 😊", at: 0.4 },
  { from: "me", text: "ຫວ່າງ ມີຫຍັງບໍ່?", at: 1.4 },
  { from: "them", text: "ຂໍຢືມເງິນ 2 ລ້ານກີບກ່ອນ ດ່ວນໆ 🙏", at: 2.4 },
  { from: "them", text: "ໂອນເຂົ້າບັນຊີນີ້ເດີ້ ບັນຊີເຮົາມີບັນຫາ", at: 3.4 },
  { from: "them", text: "ໂທບໍ່ສະດວກ ພິມເອົາເດີ້ ມື້ອື່ນສົ່ງຄືນ", at: 4.4 },
];

const Bubble: React.FC<{ message: Message }> = ({ message }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = message.at * fps;
  const mine = message.from === "me";

  return (
    <div
      style={{
        alignSelf: mine ? "flex-end" : "flex-start",
        maxWidth: "82%",
        marginTop: 24,
        padding: "24px 32px",
        borderRadius: 40,
        backgroundColor: mine ? "#3b82f6" : "#e5e7eb",
        color: mine ? "#ffffff" : "#111827",
        fontSize: 48,
        fontWeight: 700,
        lineHeight: 1.45,
        opacity: interpolate(frame, [start, start + 0.25 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(frame, [start, start + 0.35 * fps], ["0px 40px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {message.text}
    </div>
  );
};

export const ChatScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      name="Chat"
      style={{
        backgroundColor: "#0b1020",
        justifyContent: "center",
        alignItems: "center",
        fontFamily,
        padding: "100px 70px",
      }}
    >
      <Interactive.Div
        name="Phone"
        style={{
          width: "100%",
          backgroundColor: "#ffffff",
          borderRadius: 48,
          overflow: "hidden",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
          opacity: interpolate(frame, [0, 0.3 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "32px 40px",
            borderBottom: "2px solid #e5e7eb",
          }}
        >
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              backgroundColor: "#f59e0b",
              color: "#ffffff",
              fontSize: 52,
              fontWeight: 900,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            ສ
          </div>
          <div style={{ marginLeft: 28 }}>
            <div style={{ color: "#111827", fontSize: 50, fontWeight: 900 }}>ສົມໃຈ (ໝູ່ສະໜິດ)</div>
            <div style={{ color: "#10b981", fontSize: 36, fontWeight: 700 }}>● ອອນລາຍ</div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "16px 36px 48px",
            minHeight: 900,
          }}
        >
          {messages.map((m) => (
            <Bubble key={m.text} message={m} />
          ))}
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Hacked stamp"
        style={{
          position: "absolute",
          top: 1380,
          backgroundColor: "#ff4d5e",
          color: "#ffffff",
          fontSize: 72,
          fontWeight: 900,
          padding: "24px 56px",
          borderRadius: 24,
          boxShadow: "0 20px 60px rgba(255,77,94,0.5)",
          opacity: interpolate(frame, [5.6 * fps, 5.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [5.6 * fps, 6 * fps], [2, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
          rotate: "-4deg",
        }}
      >
        ⚠️ ບັນຊີນີ້ຖືກແຮັກ!
      </Interactive.Div>
    </AbsoluteFill>
  );
};
