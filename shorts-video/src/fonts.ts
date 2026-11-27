import { loadFont } from "@remotion/google-fonts/NotoSansLao";

export const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "900"],
  subsets: ["lao", "latin"],
});
