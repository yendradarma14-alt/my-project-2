import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  BurnedSubtitlePreserver,
  LexTeenBadge,
  LexTeenOutroCard,
} from "./components";
import {
  AbhStatusSlide,
  AyatTigaOverlay,
  ClosingQuotesOverlay,
  CommentBubblesOverlay,
  HookOpeningOverlay,
  HukumanAnakSlide,
  IntroPremiseOverlay,
  KenapaAbhSlide,
  KronologiPolrestaSlide,
  MotifSlide,
  PasalJeratOverlay,
  PresenterTagOverlay,
  ResolveChecklistSlide,
  ResolveIntroSlide,
  SalahPahamOverlay,
  SiswiTimelineSlide,
  SyaratPenahananOverlay,
  UuSppaSlide,
} from "./scenes";
import { CUTS, LexTeenProps, sec } from "./schema";

export const LexTeenKasusMalang: React.FC<LexTeenProps> = ({
  accentRed,
  accentGold,
  brandName,
  brandHandle,
  presenterName,
  hookTopTitle,
  hookHighlightTitle,
  showTopRightBadge,
}) => {
  const frame = useCurrentFrame();

  // Subtle dynamic punch-in / micro-zoom on talking-head segments (keeps tempo engaging
  // like CONTOH VIDEO KONTEN without shifting the burned-in subtitle out of safe zone)
  const getTalkingHeadScale = (f: number): number => {
    if (f < sec(8.0)) {
      return interpolate(f, [0, sec(8.0)], [1.0, 1.045], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (f < sec(15.0)) {
      return interpolate(f, [sec(8.0), sec(15.0)], [1.03, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (f < CUTS.broll1Start) {
      return interpolate(f, [sec(15.0), CUTS.broll1Start], [1.0, 1.05], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (f >= CUTS.broll1End && f < sec(94.0)) {
      return interpolate(f, [CUTS.broll1End, sec(94.0)], [1.0, 1.045], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (f >= sec(94.0) && f < sec(103.5)) {
      return interpolate(f, [sec(94.0), sec(103.5)], [1.045, 1.01], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (f >= sec(103.5) && f < CUTS.broll2Start) {
      return interpolate(f, [sec(103.5), CUTS.broll2Start], [1.0, 1.05], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (f >= CUTS.broll2End && f < CUTS.broll3Start) {
      return interpolate(f, [CUTS.broll2End, CUTS.broll3Start], [1.0, 1.045], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (f >= CUTS.broll3End && f < CUTS.outroStart) {
      return interpolate(f, [CUTS.broll3End, CUTS.outroStart], [1.0, 1.04], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    return 1.0;
  };

  const talkingScale = getTalkingHeadScale(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Single continuous master audio track from DRAFT 3 (zero glitch / zero echo) */}
      <Audio src={staticFile("draft-3.mp4")} />

      {/* =====================================================================
          BASE LAYER: Original Talking Head video (cropped seamlessly to 9:16
          via objectFit: "cover", eliminating the 16:9 side black pillarboxes)
         ===================================================================== */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <OffthreadVideo
          src={staticFile("draft-3.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${talkingScale})`,
            transformOrigin: "50% 42%",
          }}
        />
      </AbsoluteFill>

      {/* =====================================================================
          TALKING HEAD SEGMENT 1 OVERLAYS (0.0s – 24.9s)
         ===================================================================== */}
      <Sequence from={0} durationInFrames={sec(8.0)}>
        <HookOpeningOverlay
          topTitle={hookTopTitle}
          highlightTitle={hookHighlightTitle}
          accentRed={accentRed}
          accentGold={accentGold}
        />
      </Sequence>

      <Sequence from={sec(8.0)} durationInFrames={sec(7.0)}>
        <CommentBubblesOverlay accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence
        from={sec(15.0)}
        durationInFrames={CUTS.broll1Start - sec(15.0)}
      >
        <IntroPremiseOverlay accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      {/* =====================================================================
          FULL-SCREEN B-ROLL BLOCK 1 (24.9s – 80.3s)
          Replaces black screen with synchronized editorial slides & real photos
          while preserving original burned-in subtitles via screen blend!
         ===================================================================== */}
      <Sequence
        from={CUTS.broll1Start}
        durationInFrames={sec(37.0) - CUTS.broll1Start}
      >
        <KronologiPolrestaSlide accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence from={sec(37.0)} durationInFrames={sec(45.8) - sec(37.0)}>
        <SiswiTimelineSlide accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence from={sec(45.8)} durationInFrames={sec(51.0) - sec(45.8)}>
        <MotifSlide accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence from={sec(51.0)} durationInFrames={sec(60.5) - sec(51.0)}>
        <AbhStatusSlide accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence from={sec(60.5)} durationInFrames={sec(71.0) - sec(60.5)}>
        <KenapaAbhSlide accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence from={sec(71.0)} durationInFrames={CUTS.broll1End - sec(71.0)}>
        <UuSppaSlide accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      {/* Original burned-in subtitles preserved crisply over B-Roll Block 1 */}
      <Sequence
        from={CUTS.broll1Start}
        durationInFrames={CUTS.broll1End - CUTS.broll1Start}
      >
        <BurnedSubtitlePreserver startFromFrame={CUTS.broll1Start} />
      </Sequence>

      {/* =====================================================================
          TALKING HEAD SEGMENT 2 OVERLAYS (80.3s – 115.4s)
         ===================================================================== */}
      <Sequence
        from={CUTS.broll1End}
        durationInFrames={sec(94.0) - CUTS.broll1End}
      >
        <PasalJeratOverlay accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence from={sec(94.0)} durationInFrames={sec(103.5) - sec(94.0)}>
        <AyatTigaOverlay accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence
        from={sec(103.5)}
        durationInFrames={CUTS.broll2Start - sec(103.5)}
      >
        <SalahPahamOverlay accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      {/* =====================================================================
          FULL-SCREEN B-ROLL BLOCK 2 (115.4s – 125.9s)
          "hukuman penjara maksimalnya sekitar 7 setengah tahun & diputuskan hakim"
         ===================================================================== */}
      <Sequence
        from={CUTS.broll2Start}
        durationInFrames={CUTS.broll2End - CUTS.broll2Start}
      >
        <HukumanAnakSlide accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence
        from={CUTS.broll2Start}
        durationInFrames={CUTS.broll2End - CUTS.broll2Start}
      >
        <BurnedSubtitlePreserver startFromFrame={CUTS.broll2Start} />
      </Sequence>

      {/* =====================================================================
          TALKING HEAD SEGMENT 3 OVERLAYS (125.9s – 138.5s)
          "syarat penahanan anak menurut UU SPPA: min 14 tahun & ancaman >= 7 tahun"
         ===================================================================== */}
      <Sequence
        from={CUTS.broll2End}
        durationInFrames={CUTS.broll3Start - CUTS.broll2End}
      >
        <SyaratPenahananOverlay accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      {/* =====================================================================
          FULL-SCREEN B-ROLL BLOCK 3 (138.5s – 158.4s)
          Metode RESOLVE intro + 7-step synchronized animated checklist
         ===================================================================== */}
      <Sequence
        from={CUTS.broll3Start}
        durationInFrames={sec(149.2) - CUTS.broll3Start}
      >
        <ResolveIntroSlide accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence
        from={sec(149.2)}
        durationInFrames={CUTS.broll3End - sec(149.2)}
      >
        <ResolveChecklistSlide accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence
        from={CUTS.broll3Start}
        durationInFrames={CUTS.broll3End - CUTS.broll3Start}
      >
        <BurnedSubtitlePreserver startFromFrame={CUTS.broll3Start} />
      </Sequence>

      {/* =====================================================================
          TALKING HEAD SEGMENT 4 OVERLAYS (158.4s – 174.6s)
          Closing quotes + Antareja • LexTeen presenter tag
         ===================================================================== */}
      <Sequence
        from={CUTS.broll3End}
        durationInFrames={sec(168.0) - CUTS.broll3End}
      >
        <ClosingQuotesOverlay accentRed={accentRed} accentGold={accentGold} />
      </Sequence>

      <Sequence
        from={sec(168.0)}
        durationInFrames={CUTS.outroStart - sec(168.0)}
      >
        <PresenterTagOverlay
          presenterName={presenterName}
          brandName={brandName}
          accentGold={accentGold}
        />
      </Sequence>

      {/* =====================================================================
          TOP-RIGHT BRAND WATERMARK BADGE (0.0s – 174.6s)
         ===================================================================== */}
      {showTopRightBadge ? (
        <Sequence from={0} durationInFrames={CUTS.outroStart}>
          <LexTeenBadge accentGold={accentGold} />
        </Sequence>
      ) : null}

      {/* =====================================================================
          CLEAN WHITE ANIMATED OUTRO CARD (174.6s – 179.53s)
         ===================================================================== */}
      <Sequence
        from={CUTS.outroStart}
        durationInFrames={CUTS.outroEnd - CUTS.outroStart}
      >
        <LexTeenOutroCard brandHandle={brandHandle} accentGold={accentGold} />
      </Sequence>
    </AbsoluteFill>
  );
};
