import { z } from "zod";
import { zColor } from "@remotion/zod-types";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_FRAMES = 5386; // 179.53s @ 30fps (matches draft-3.mp4)

export const sec = (seconds: number) => Math.round(seconds * FPS);

export const lexTeenSchema = z.object({
  accentRed: zColor(),
  accentGold: zColor(),
  brandName: z.string(),
  brandHandle: z.string(),
  presenterName: z.string(),
  hookTopTitle: z.string(),
  hookHighlightTitle: z.string(),
  showTopRightBadge: z.boolean(),
});

export type LexTeenProps = z.infer<typeof lexTeenSchema>;

export const defaultLexTeenProps: LexTeenProps = {
  accentRed: "#B91C1C",
  accentGold: "#FACC15",
  brandName: "LEXTEEN",
  brandHandle: "#lexteen",
  presenterName: "ANTAREJA",
  hookTopTitle: "SISWI SMAN 7 MALANG",
  hookHighlightTitle: "DIKEROYOK 4 REMAJA",
  showTopRightBadge: true,
};

/**
 * Exact cut boundaries measured from DRAFT 3.mov (in seconds)
 * Talking Head segments:
 *   0.0  .. 24.9
 *   80.3 .. 115.4
 *   125.9 .. 138.5
 *   158.4 .. 174.6
 * Black-Screen (B-Roll target) segments:
 *   24.9 .. 80.3   (Kronologi, Polresta Malang, SN, Motif, ABH, UU SPPA)
 *   115.4 .. 125.9 (Hukuman maks 7,5 tahun & putusan hakim)
 *   138.5 .. 158.4 (Metode RESOLVE)
 * Outro Logo segment:
 *   174.6 .. 179.53
 */
export const CUTS = {
  broll1Start: sec(24.9),
  broll1End: sec(80.3),
  broll2Start: sec(115.4),
  broll2End: sec(125.9),
  broll3Start: sec(138.5),
  broll3End: sec(158.4),
  outroStart: sec(174.6),
  outroEnd: TOTAL_DURATION_FRAMES,
} as const;
