import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

const { fontFamily: DISPLAY_FONT } = loadAnton("normal", {
  weights: ["400"],
  subsets: ["latin"],
});
const { fontFamily: BODY_FONT } = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

export { DISPLAY_FONT, BODY_FONT };

/**
 * Top torn-paper dark grid banner directly inspired by CONTOH VIDEO KONTEN
 * (00:03, 00:20, 00:33, 00:53): dark square grid + ragged white torn edge +
 * bold condensed white top line + crimson red highlight pill.
 */
export const TornGridHeader: React.FC<{
  topText: string;
  highlightText?: string;
  accentRed: string;
  accentGold?: string;
  useGoldTop?: boolean;
  compact?: boolean;
}> = ({
  topText,
  highlightText,
  accentRed,
  accentGold = "#FACC15",
  useGoldTop = false,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slide = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.7 },
  });

  const translateY = interpolate(slide, [0, 1], [-220, 0]);
  const textPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 15, stiffness: 210, mass: 0.6 },
  });

  const bannerHeight = compact ? 345 : 410;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: bannerHeight + 48,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      {/* Black Grid Panel */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: bannerHeight,
          backgroundColor: "#0A0A0A",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.16) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1.5px, transparent 1.5px)",
          backgroundSize: "52px 52px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          alignItems: "center",
          paddingTop: 110,
          paddingBottom: 28,
          paddingLeft: 56,
          paddingRight: 180, // leave room for top-right LexTeen circular badge
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            transform: `scale(${0.92 + textPop * 0.08})`,
            opacity: textPop,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            width: "100%",
          }}
        >
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: compact ? 64 : 74,
              lineHeight: 1.04,
              letterSpacing: 1.5,
              color: useGoldTop ? accentGold : "#FFFFFF",
              textTransform: "uppercase",
              textAlign: "center",
              textShadow: "0 4px 16px rgba(0,0,0,0.85)",
            }}
          >
            {topText}
          </div>

          {highlightText ? (
            <div
              style={{
                backgroundColor: accentRed,
                color: "#FFFFFF",
                fontFamily: DISPLAY_FONT,
                fontSize: compact ? 50 : 58,
                lineHeight: 1.08,
                letterSpacing: 1.4,
                textTransform: "uppercase",
                padding: "10px 30px",
                borderRadius: 6,
                textAlign: "center",
                boxShadow: "0 8px 24px rgba(0,0,0,0.55)",
              }}
            >
              {highlightText}
            </div>
          ) : null}
        </div>
      </div>

      {/* Ragged Torn Paper Edge SVG (exact CONTOH VIDEO KONTEN look) */}
      <svg
        width="1080"
        height="48"
        viewBox="0 0 1080 48"
        preserveAspectRatio="none"
        style={{ display: "block", marginTop: -2 }}
      >
        {/* White paper strip slightly protruding below dark grid */}
        <path
          d="M0,0 L1080,0 L1080,26 L1045,35 L1008,22 L970,38 L924,25 L886,39 L845,24 L795,41 L748,26 L702,38 L655,22 L610,40 L562,25 L515,37 L468,23 L418,41 L370,26 L325,38 L275,21 L226,39 L176,24 L132,37 L84,23 L42,36 L0,22 Z"
          fill="#F5F5F5"
        />
        {/* Dark torn top overlapping to show jagged white paper rim */}
        <path
          d="M0,0 L1080,0 L1080,14 L1045,23 L1008,10 L970,25 L924,13 L886,26 L845,11 L795,28 L748,14 L702,25 L655,10 L610,27 L562,13 L515,24 L468,11 L418,28 L370,13 L325,25 L275,9 L226,26 L176,12 L132,24 L84,11 L42,23 L0,10 Z"
          fill="#0A0A0A"
        />
      </svg>
    </div>
  );
};

/**
 * Top-right circular brand logo badge matching STALK INGIN HUKUM badge placement
 * in CONTOH VIDEO KONTEN.
 */
export const LexTeenBadge: React.FC<{ accentGold: string }> = ({
  accentGold,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  const gentleFloat = Math.sin(frame / 28) * 3;

  return (
    <div
      style={{
        position: "absolute",
        top: 118,
        right: 42,
        width: 146,
        height: 146,
        borderRadius: "50%",
        backgroundColor: "#FFFFFF",
        border: `5px solid ${accentGold}`,
        boxShadow: "0 10px 28px rgba(0,0,0,0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        transform: `scale(${0.8 + appear * 0.2}) translateY(${gentleFloat}px)`,
        opacity: appear,
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      <Img
        src={staticFile("lexteen-logo.png")}
        style={{
          width: "96%",
          height: "96%",
          objectFit: "contain",
        }}
      />
    </div>
  );
};

/**
 * Full-bleed dark crumpled paper texture with subtle Ken Burns drift
 */
export const CrumpledPaperBackdrop: React.FC<{
  tint?: string;
}> = ({ tint = "rgba(10, 10, 12, 0.25)" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const scale = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#222", overflow: "hidden" }}>
      <Img
        src={staticFile("bg-crumpled-paper.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
        }}
      />
      <AbsoluteFill style={{ backgroundColor: tint }} />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 42%, transparent 30%, rgba(0,0,0,0.62) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Full-bleed dramatic grayscale B-roll (gavel or courtroom) with Ken Burns zoom
 * and dark vignette, matching CONTOH VIDEO KONTEN legal citation slides.
 */
export const LegalPhotoBackdrop: React.FC<{
  imageFile: string;
  dimOpacity?: number;
}> = ({ imageFile, dimOpacity = 0.42 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const scale = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0B0D", overflow: "hidden" }}>
      <Img
        src={staticFile(imageFile)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
        }}
      />
      <AbsoluteFill style={{ backgroundColor: `rgba(0,0,0,${dimOpacity})` }} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.22) 45%, rgba(0,0,0,0.82) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Preserves the EXACT burned-in white subtitles from DRAFT 3.mov over our
 * full-screen B-roll slides! Because DRAFT 3.mov has pure black (#000) behind
 * the white text on B-roll sections, mixBlendMode="screen" makes the black
 * 100% transparent while keeping the original text razor-sharp and synced!
 */
export const BurnedSubtitlePreserver: React.FC<{
  startFromFrame: number;
}> = ({ startFromFrame }) => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
      {/* Soft dark gradient scrim along lower third so white subtitles pop */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 540,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.68) 42%, rgba(0,0,0,0.92) 100%)",
        }}
      />

      {/* Screen-blended subtitle crop of draft-3.mp4 */}
      <AbsoluteFill
        style={{
          clipPath: "inset(71% 0% 5% 0%)",
          mixBlendMode: "screen",
          filter: "contrast(1.45) brightness(1.12)",
        }}
      >
        <OffthreadVideo
          src={staticFile("draft-3.mp4")}
          startFrom={startFromFrame}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Clean white animated outro card inspired by CONTOH VIDEO KONTEN (01:11),
 * showcasing the official LexTeen circular logo without cropping.
 */
export const LexTeenOutroCard: React.FC<{
  brandHandle: string;
  accentGold: string;
}> = ({ brandHandle, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.7 },
  });

  const textFade = interpolate(frame, [14, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textY = interpolate(frame, [14, 30], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
        zIndex: 60,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 36,
        }}
      >
        <div
          style={{
            width: 520,
            height: 520,
            borderRadius: "50%",
            border: `8px solid ${accentGold}`,
            boxShadow: "0 24px 64px rgba(15, 23, 42, 0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FFFFFF",
            transform: `scale(${0.65 + logoPop * 0.35})`,
            opacity: logoPop,
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile("lexteen-logo.png")}
            style={{ width: "95%", height: "95%", objectFit: "contain" }}
          />
        </div>

        <div
          style={{
            opacity: textFade,
            transform: `translateY(${textY}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 140,
              height: 6,
              borderRadius: 3,
              backgroundColor: accentGold,
            }}
          />
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 44,
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: 1,
            }}
          >
            {brandHandle}
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 30,
              fontWeight: 600,
              color: "#475569",
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            Learn Your Rights • Understand The Law • Shape The Future
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
