import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BODY_FONT,
  CrumpledPaperBackdrop,
  DISPLAY_FONT,
  LegalPhotoBackdrop,
  TornGridHeader,
} from "./components";
import {
  CalendarIcon,
  CheckCircleIcon,
  ChildAgeIcon,
  CrossCircleIcon,
  GavelIcon,
  HeartCrackIcon,
  LawBookIcon,
  MegaphoneIcon,
  PeopleGroupIcon,
  ScalesIcon,
  ShieldAlertIcon,
  WarningTriangleIcon,
} from "./icons";
import { sec } from "./schema";

/* ============================================================================
 * 1. HOOK OPENING OVERLAY (0.0s – 8.0s) — Talking Head
 *    Text: "siswi sma negeri 7 malang meninggal setelah diduga dikeroyok oleh
 *    4 orang remaja seusianya"
 *    Style: CONTOH VIDEO KONTEN 00:00 (bold top headline + crimson pill +
 *    white outline legal stickers + editorial photo card of SISWI.JPG)
 * ========================================================================== */
export const HookOpeningOverlay: React.FC<{
  topTitle: string;
  highlightTitle: string;
  accentRed: string;
  accentGold: string;
}> = ({ topTitle, highlightTitle, accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.65 },
  });

  const pillSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.65 },
  });

  const stickerLeft = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  const stickerRight = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  // Editorial inset photo of siswi.jpg appears right as he mentions "siswi sma negeri 7 malang meninggal" (~3.4s)
  const photoIn = spring({
    frame: Math.max(0, frame - sec(3.4)),
    fps,
    config: { damping: 15, stiffness: 170 },
  });
  const photoOut = interpolate(frame, [sec(7.4), sec(8.0)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const photoOpacity = frame >= sec(3.4) ? photoIn * photoOut : 0;

  const exitOpacity = interpolate(frame, [sec(7.5), sec(8.0)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: exitOpacity, pointerEvents: "none" }}>
      {/* Top dark gradient so hook headline pops over bedroom wall */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 540,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.48) 65%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Bold Opening Headline + Crimson Bar (exact CONTOH 0:00 vibe) */}
      <div
        style={{
          position: "absolute",
          top: 150,
          left: 56,
          right: 195,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 78,
            lineHeight: 1.03,
            letterSpacing: 1.8,
            color: "#FFFFFF",
            textTransform: "uppercase",
            textAlign: "center",
            textShadow: "0 6px 24px rgba(0,0,0,0.92)",
            transform: `scale(${0.86 + titleSpring * 0.14})`,
            opacity: titleSpring,
          }}
        >
          {topTitle}
        </div>

        <div
          style={{
            backgroundColor: accentRed,
            color: "#FFFFFF",
            fontFamily: DISPLAY_FONT,
            fontSize: 58,
            lineHeight: 1.08,
            letterSpacing: 1.5,
            padding: "12px 32px",
            borderRadius: 8,
            textTransform: "uppercase",
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,0.65)",
            transform: `scale(${0.82 + pillSpring * 0.18})`,
            opacity: pillSpring,
          }}
        >
          {highlightTitle}
        </div>
      </div>

      {/* White Outline Legal Stickers floating on left & right (CONTOH 0:00 style) */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 56,
          transform: `scale(${stickerLeft}) rotate(-10deg)`,
          opacity:
            stickerLeft *
            0.92 *
            interpolate(frame, [sec(3.1), sec(3.5)], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.7))",
        }}
      >
        <ScalesIcon size={120} color="#FFFFFF" strokeWidth={2.5} />
      </div>

      <div
        style={{
          position: "absolute",
          top: 510,
          right: 68,
          transform: `scale(${stickerRight}) rotate(10deg)`,
          opacity: stickerRight * 0.92,
          filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.7))",
        }}
      >
        <GavelIcon size={118} color={accentGold} strokeWidth={2.5} />
      </div>

      {/* Editorial Inset Photo of SISWI.JPG (appears at 3.4s when mentioning siswi) */}
      {frame >= sec(3.4) ? (
        <div
          style={{
            position: "absolute",
            top: 410,
            left: 56,
            width: 310,
            backgroundColor: "#111111",
            border: `4px solid ${accentRed}`,
            borderRadius: 14,
            overflow: "hidden",
            boxShadow: "0 16px 40px rgba(0,0,0,0.75)",
            transform: `scale(${0.86 + photoIn * 0.14}) rotate(-2.5deg)`,
            opacity: photoOpacity,
          }}
        >
          <Img
            src={staticFile("siswi.jpg")}
            style={{
              width: "100%",
              height: 200,
              objectFit: "cover",
              filter: "contrast(1.12)",
            }}
          />
          <div
            style={{
              padding: "10px 14px",
              backgroundColor: "#111111",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: BODY_FONT,
                fontSize: 20,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: 0.8,
              }}
            >
              KASUS SMAN 7 MALANG
            </span>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: accentRed,
              }}
            />
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 2. COMMENT BUBBLES OVERLAY (8.0s – 15.0s) — Talking Head
 *    Text: "banyak yang bilang di komentar, hukum mati aja, atau paling mereka
 *    cuma dipulangin ke orang tua"
 * ========================================================================== */
export const CommentBubblesOverlay: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Relative to 8.0s start:
  // "hukum mati aja" starts around ~10.8s (local 2.8s)
  // "dipulangin ke orang tua" starts around ~13.0s (local 5.0s)
  const bubble1 = spring({
    frame: Math.max(0, frame - sec(2.4)),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.6 },
  });

  const bubble2 = spring({
    frame: Math.max(0, frame - sec(4.4)),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.6 },
  });

  const fadeOut = interpolate(frame, [sec(6.5), sec(7.0)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut, pointerEvents: "none" }}>
      <TornGridHeader
        topText="KOMENTAR NETIZEN"
        highlightText="MANA YANG BENAR?"
        accentRed={accentRed}
        accentGold={accentGold}
        compact
      />

      {/* Comment Bubble 1: "Hukum mati aja!" */}
      {frame >= sec(2.4) ? (
        <div
          style={{
            position: "absolute",
            top: 410,
            left: 56,
            backgroundColor: "rgba(17, 17, 19, 0.92)",
            border: `3px solid ${accentRed}`,
            borderRadius: 20,
            padding: "18px 26px",
            maxWidth: 460,
            boxShadow: "0 14px 36px rgba(0,0,0,0.65)",
            transform: `scale(${0.8 + bubble1 * 0.2}) rotate(-2deg)`,
            opacity: bubble1,
          }}
        >
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 20,
              fontWeight: 700,
              color: accentGold,
              marginBottom: 6,
            }}
          >
            @netizen • komentar
          </div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 44,
              color: "#FFFFFF",
              letterSpacing: 1,
              lineHeight: 1.1,
            }}
          >
            &ldquo;HUKUM MATI AJA!&rdquo;
          </div>
        </div>
      ) : null}

      {/* Comment Bubble 2: "Cuma dipulangin ke orang tua" */}
      {frame >= sec(4.4) ? (
        <div
          style={{
            position: "absolute",
            top: 1140,
            right: 64,
            backgroundColor: "rgba(17, 17, 19, 0.92)",
            border: "3px solid rgba(255,255,255,0.45)",
            borderRadius: 20,
            padding: "18px 26px",
            maxWidth: 520,
            boxShadow: "0 14px 36px rgba(0,0,0,0.65)",
            transform: `scale(${0.8 + bubble2 * 0.2}) rotate(1.5deg)`,
            opacity: bubble2,
          }}
        >
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 20,
              fontWeight: 700,
              color: "#94A3B8",
              marginBottom: 6,
            }}
          >
            @netizen • komentar
          </div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 40,
              color: "#FFFFFF",
              letterSpacing: 1,
              lineHeight: 1.12,
            }}
          >
            &ldquo;PALING DIPULANGIN KE ORANG TUA&rdquo;
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 3. DUA-DUANYA KELIRU HEADER (15.0s – 24.9s) — Talking Head
 *    Text: "dua-duanya keliru, hari ini aku mau ngejelasin bagaimana hukum di
 *    Indonesia memproses pelaku kriminal yang ada di bawah umur..."
 * ========================================================================== */
export const IntroPremiseOverlay: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgePop = spring({
    frame: Math.max(0, frame - sec(4.0)),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <TornGridHeader
        topText="DUA-DUANYA KELIRU!"
        highlightText="HUKUM PELAKU DI BAWAH UMUR"
        accentRed={accentRed}
        accentGold={accentGold}
        useGoldTop
        compact
      />

      {frame >= sec(4.0) ? (
        <div
          style={{
            position: "absolute",
            top: 1210,
            left: 56,
            display: "flex",
            alignItems: "center",
            gap: 14,
            backgroundColor: "rgba(10, 10, 14, 0.86)",
            borderLeft: `6px solid ${accentGold}`,
            borderRadius: "0 14px 14px 0",
            padding: "14px 24px",
            transform: `translateX(${interpolate(badgePop, [0, 1], [-80, 0])}px)`,
            opacity: badgePop,
          }}
        >
          <LawBookIcon size={44} color={accentGold} />
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 28,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: 0.4,
            }}
          >
            PROSES HUKUM DI INDONESIA
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 4. B-ROLL SLIDE 1A: KRONOLOGI POLRESTA MALANG (24.9s – 37.0s)
 *    Asset: public/foto-kompolnas.jpg
 *    Text: "Menurut keterangan Kapolresta Malang Kota Kombes Pol Danang Setiyo
 *    Pambudi Sukarno saat konferensi pers di Polresta Malang Kota..."
 * ========================================================================== */
export const KronologiPolrestaSlide: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const kenBurns = interpolate(frame, [0, durationInFrames], [1.02, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardPop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 15, stiffness: 170 },
  });

  const tagPop = spring({
    frame: Math.max(0, frame - sec(4.2)),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D0D10" }}>
      <CrumpledPaperBackdrop tint="rgba(8, 10, 16, 0.48)" />

      <TornGridHeader
        topText="KRONOLOGI KASUS"
        highlightText="POLRESTA MALANG KOTA"
        accentRed={accentRed}
        accentGold={accentGold}
        compact
      />

      {/* Editorial Press Conference Photo Frame (FOTO KOMPOLNAS.JPG) */}
      <div
        style={{
          position: "absolute",
          top: 430,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          transform: `scale(${0.92 + cardPop * 0.08})`,
          opacity: cardPop,
        }}
      >
        <div
          style={{
            width: "100%",
            height: 580,
            borderRadius: 20,
            overflow: "hidden",
            border: "5px solid rgba(255,255,255,0.92)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.75)",
            position: "relative",
          }}
        >
          <Img
            src={staticFile("foto-kompolnas.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${kenBurns})`,
            }}
          />
          {/* Live / Press tag */}
          <div
            style={{
              position: "absolute",
              top: 22,
              left: 22,
              backgroundColor: accentRed,
              color: "#FFFFFF",
              fontFamily: BODY_FONT,
              fontSize: 22,
              fontWeight: 800,
              padding: "8px 18px",
              borderRadius: 8,
              letterSpacing: 1,
            }}
          >
            KONFERENSI PERS
          </div>
        </div>

        {/* Official Statement Banner */}
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(15, 17, 24, 0.92)",
            borderLeft: `8px solid ${accentGold}`,
            borderRadius: 14,
            padding: "24px 28px",
            boxSizing: "border-box",
            transform: `translateY(${interpolate(tagPop, [0, 1], [30, 0])}px)`,
            opacity: tagPop,
          }}
        >
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 24,
              fontWeight: 700,
              color: accentGold,
              letterSpacing: 1.2,
              marginBottom: 8,
            }}
          >
            KAPOLRESTA MALANG KOTA
          </div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 48,
              color: "#FFFFFF",
              letterSpacing: 1.2,
              lineHeight: 1.12,
            }}
          >
            KOMBES POL DANANG SETIYO PAMBUDI SUKARNO
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 5. B-ROLL SLIDE 1B: KORBAN SISWI SN (37.0s – 45.8s)
 *    Asset: public/siswi.jpg
 *    Text: "siswi berinisial SN dijemput dari rumahnya Rabu malam, lalu dia
 *    diduga dikeroyok 4 remaja putri. Nyawanya tidak tertolong."
 * ========================================================================== */
export const SiswiTimelineSlide: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const photoScale = interpolate(frame, [0, durationInFrames], [1.0, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const step1 = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 15, stiffness: 190 },
  });
  const step2 = spring({
    frame: Math.max(0, frame - sec(2.4)),
    fps,
    config: { damping: 15, stiffness: 190 },
  });
  const step3 = spring({
    frame: Math.max(0, frame - sec(4.8)),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0A0A", overflow: "hidden" }}>
      {/* Dramatic Monochrome Portrait of SISWI.JPG */}
      <Img
        src={staticFile("siswi.jpg")}
        style={{
          width: "100%",
          height: "62%",
          objectFit: "cover",
          objectPosition: "center 20%",
          transform: `scale(${photoScale})`,
          filter: "grayscale(100%) contrast(1.15) brightness(0.75)",
        }}
      />

      {/* Atmospheric gradient transitioning into dark editorial lower card area */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.18) 32%, rgba(10,10,12,0.96) 56%, rgba(10,10,12,1) 100%)",
        }}
      />

      {/* Top Editorial Label */}
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 56,
          backgroundColor: accentRed,
          color: "#FFFFFF",
          fontFamily: DISPLAY_FONT,
          fontSize: 40,
          letterSpacing: 1.5,
          padding: "8px 24px",
          borderRadius: 6,
        }}
      >
        KRONOLOGI KEJADIAN
      </div>

      {/* Staggered Timeline Cards synced to speech */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(255,255,255,0.08)",
            borderLeft: `8px solid ${accentGold}`,
            borderRadius: 14,
            padding: "20px 26px",
            transform: `translateY(${interpolate(step1, [0, 1], [28, 0])}px)`,
            opacity: step1,
          }}
        >
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 22,
              fontWeight: 800,
              color: accentGold,
              letterSpacing: 1,
            }}
          >
            01 • RABU MALAM
          </div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 48,
              color: "#FFFFFF",
              letterSpacing: 1,
              marginTop: 4,
            }}
          >
            SISWI INISIAL SN DIJEMPUT DARI RUMAH
          </div>
        </div>

        {frame >= sec(2.4) ? (
          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.08)",
              borderLeft: `8px solid ${accentRed}`,
              borderRadius: 14,
              padding: "20px 26px",
              transform: `translateY(${interpolate(step2, [0, 1], [28, 0])}px)`,
              opacity: step2,
            }}
          >
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 22,
                fontWeight: 800,
                color: "#F87171",
                letterSpacing: 1,
              }}
            >
              02 • DUGAAN PENGEROYOKAN
            </div>
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 48,
                color: "#FFFFFF",
                letterSpacing: 1,
                marginTop: 4,
              }}
            >
              DIDUGA DIKEROYOK 4 REMAJA PUTRI
            </div>
          </div>
        ) : null}

        {frame >= sec(4.8) ? (
          <div
            style={{
              backgroundColor: accentRed,
              borderRadius: 14,
              padding: "20px 28px",
              textAlign: "center",
              boxShadow: "0 12px 32px rgba(185, 28, 28, 0.55)",
              transform: `scale(${0.9 + step3 * 0.1})`,
              opacity: step3,
            }}
          >
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 54,
                color: "#FFFFFF",
                letterSpacing: 1.5,
              }}
            >
              NYAWANYA TIDAK TERTOLONG
            </div>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 6. B-ROLL SLIDE 1C: MOTIF & PENETAPAN 27 NOVEMBER (45.8s – 51.0s)
 *    Text: "Motifnya salah satu pelaku sakit hati dan pada 27 November..."
 *    Style: CONTOH VIDEO KONTEN 00:09 crumpled paper + white/red stacked text
 * ========================================================================== */
export const MotifSlide: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const rightPop = spring({
    frame: Math.max(0, frame - sec(2.6)),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  return (
    <AbsoluteFill>
      <CrumpledPaperBackdrop />

      <div
        style={{
          position: "absolute",
          top: 380,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 72,
            color: "#FFFFFF",
            letterSpacing: 2,
            textShadow: "0 6px 20px rgba(0,0,0,0.8)",
          }}
        >
          MOTIF &amp; PERKEMBANGAN
        </div>
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 84,
            color: accentRed,
            letterSpacing: 2,
            textShadow: "0 4px 16px rgba(0,0,0,0.7)",
          }}
        >
          SAKIT HATI
        </div>

        {/* Two crisp icon cards (CONTOH 00:11 icon-column aesthetic) */}
        <div
          style={{
            display: "flex",
            gap: 44,
            marginTop: 54,
            width: "100%",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.45)",
              border: `3px solid ${accentRed}`,
              borderRadius: 22,
              padding: "36px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              transform: `scale(${0.85 + leftPop * 0.15})`,
              opacity: leftPop,
            }}
          >
            <HeartCrackIcon size={108} color="#F87171" />
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 42,
                color: "#FFFFFF",
                textAlign: "center",
                letterSpacing: 1,
              }}
            >
              MOTIF PELAKU
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 26,
                fontWeight: 700,
                color: "#E2E8F0",
                textAlign: "center",
              }}
            >
              Salah satu pelaku sakit hati
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.45)",
              border: `3px solid ${accentGold}`,
              borderRadius: 22,
              padding: "36px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              transform: `scale(${0.85 + rightPop * 0.15})`,
              opacity: frame >= sec(2.6) ? rightPop : 0.12,
            }}
          >
            <CalendarIcon size={108} color={accentGold} />
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 42,
                color: accentGold,
                textAlign: "center",
                letterSpacing: 1,
              }}
            >
              27 NOVEMBER
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 26,
                fontWeight: 700,
                color: "#E2E8F0",
                textAlign: "center",
              }}
            >
              Penetapan status oleh polisi
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 7. B-ROLL SLIDE 1D: STATUS ABH (51.0s – 60.5s)
 *    Asset: public/foto-kompolnas.jpg (dark grayscale tint)
 *    Text: "Polresta Malang Kota menetapkan 4 remaja putri berusia 16 dan 17
 *    tahun sebagai Anak yang Berhadapan dengan Hukum atau ABH."
 * ========================================================================== */
export const AbhStatusSlide: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.04, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const statPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  const abhPop = spring({
    frame: Math.max(0, frame - sec(4.2)),
    fps,
    config: { damping: 12, stiffness: 210 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D0D10", overflow: "hidden" }}>
      <Img
        src={staticFile("foto-kompolnas.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
          filter: "grayscale(85%) brightness(0.32) contrast(1.15)",
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.88) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 340,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            transform: `scale(${0.88 + statPop * 0.12})`,
            opacity: statPop,
          }}
        >
          <PeopleGroupIcon size={116} color="#FFFFFF" />
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 82,
              color: "#FFFFFF",
              textAlign: "center",
              lineHeight: 1.05,
              letterSpacing: 1.5,
              textShadow: "0 8px 24px rgba(0,0,0,0.9)",
            }}
          >
            4 REMAJA PUTRI
          </div>
          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.14)",
              border: `2px solid ${accentGold}`,
              borderRadius: 999,
              padding: "10px 34px",
              fontFamily: BODY_FONT,
              fontSize: 34,
              fontWeight: 800,
              color: accentGold,
            }}
          >
            USIA 16 &amp; 17 TAHUN
          </div>
        </div>

        {/* Giant ABH Stamp synced to "Anak yang Berhadapan dengan Hukum atau ABH" */}
        {frame >= sec(4.2) ? (
          <div
            style={{
              marginTop: 26,
              width: "100%",
              backgroundColor: "rgba(12, 12, 16, 0.9)",
              border: `5px solid ${accentRed}`,
              borderRadius: 24,
              padding: "32px 30px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              boxShadow: "0 20px 50px rgba(0,0,0,0.8)",
              transform: `scale(${0.8 + abhPop * 0.2})`,
              opacity: abhPop,
            }}
          >
            <div
              style={{
                backgroundColor: accentRed,
                color: "#FFFFFF",
                fontFamily: BODY_FONT,
                fontSize: 22,
                fontWeight: 800,
                padding: "6px 20px",
                borderRadius: 6,
                letterSpacing: 1.5,
              }}
            >
              DITETAPKAN SEBAGAI
            </div>
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 132,
                color: accentGold,
                lineHeight: 0.98,
                letterSpacing: 4,
              }}
            >
              ABH
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 32,
                fontWeight: 800,
                color: "#FFFFFF",
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              Anak yang Berhadapan dengan Hukum
            </div>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 8. B-ROLL SLIDE 1E: KENAPA ISTILAHNYA ABH? (60.5s – 71.0s)
 *    Text: "Kenapa istilahnya ABH? Bukan tersangka biasa? Karena di mata hukum,
 *    semua orang yang di bawah 18 tahun masih dihitung anak."
 *    Style: CONTOH VIDEO KONTEN 00:09–00:13 crumpled paper + icon columns
 * ========================================================================== */
export const KenapaAbhSlide: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  const col1 = spring({
    frame: Math.max(0, frame - sec(2.2)),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const col2 = spring({
    frame: Math.max(0, frame - sec(5.2)),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  return (
    <AbsoluteFill>
      <CrumpledPaperBackdrop />

      <div
        style={{
          position: "absolute",
          top: 320,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            transform: `scale(${0.88 + headerPop * 0.12})`,
            opacity: headerPop,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 78,
              color: "#FFFFFF",
              letterSpacing: 1.8,
              lineHeight: 1.04,
            }}
          >
            KENAPA ISTILAHNYA
          </div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 96,
              color: accentGold,
              letterSpacing: 2.5,
              lineHeight: 1.04,
            }}
          >
            ABH?
          </div>
        </div>

        {/* Comparison columns */}
        <div
          style={{
            display: "flex",
            gap: 28,
            width: "100%",
            marginTop: 44,
          }}
        >
          {/* Left: Bukan Tersangka Biasa */}
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.48)",
              border: `3px solid ${accentRed}`,
              borderRadius: 22,
              padding: "34px 22px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              transform: `scale(${0.86 + col1 * 0.14})`,
              opacity: frame >= sec(2.2) ? col1 : 0.15,
            }}
          >
            <CrossCircleIcon size={64} color="#EF4444" />
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 44,
                color: "#FCA5A5",
                textAlign: "center",
                lineHeight: 1.1,
              }}
            >
              BUKAN TERSANGKA BIASA
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 25,
                fontWeight: 600,
                color: "#CBD5E1",
                textAlign: "center",
              }}
            >
              Tidak memakai istilah pidana orang dewasa
            </div>
          </div>

          {/* Right: Di Bawah 18 Tahun = Anak */}
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.58)",
              border: `4px solid ${accentGold}`,
              borderRadius: 22,
              padding: "34px 22px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              transform: `scale(${0.86 + col2 * 0.14})`,
              opacity: frame >= sec(5.2) ? col2 : 0.15,
            }}
          >
            <ChildAgeIcon size={84} color={accentGold} />
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 46,
                color: accentGold,
                textAlign: "center",
                lineHeight: 1.1,
              }}
            >
              DI BAWAH 18 TAHUN
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 26,
                fontWeight: 800,
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              Di mata hukum masih dihitung ANAK
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 9. B-ROLL SLIDE 1F: UU NO. 11 TAHUN 2012 / UU SPPA (71.0s – 80.3s)
 *    Asset: public/bg-gavel.jpg
 *    Text: "Proses hukumnya pun berbeda yaitu memakai Undang-Undang Nomor 11
 *    Tahun 2012 tentang Sistem Peradilan Pidana Anak atau UU SPPA."
 *    Style: EXACT CONTOH VIDEO KONTEN 00:15 / 00:31 / 01:06 (grayscale gavel +
 *    gold bold legal citation + white subtitle!)
 * ========================================================================== */
export const UuSppaSlide: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1 = spring({
    frame: Math.max(0, frame - sec(1.0)),
    fps,
    config: { damping: 14, stiffness: 185 },
  });
  const line2 = spring({
    frame: Math.max(0, frame - sec(3.0)),
    fps,
    config: { damping: 14, stiffness: 185 },
  });
  const badge = spring({
    frame: Math.max(0, frame - sec(5.0)),
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  return (
    <AbsoluteFill>
      <LegalPhotoBackdrop imageFile="bg-gavel.jpg" dimOpacity={0.35} />

      <div
        style={{
          position: "absolute",
          top: 390,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 28,
            fontWeight: 800,
            color: "#E2E8F0",
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          DASAR HUKUM PROSES ANAK
        </div>

        {/* Gold Legal Citation (CONTOH 00:15 exact style) */}
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 94,
            color: accentGold,
            textAlign: "center",
            lineHeight: 1.02,
            letterSpacing: 2,
            textShadow: "0 8px 28px rgba(0,0,0,0.95)",
            transform: `scale(${0.86 + line1 * 0.14})`,
            opacity: frame >= sec(1.0) ? line1 : 0.2,
          }}
        >
          UU NO. 11 TAHUN 2012
        </div>

        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 64,
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.1,
            letterSpacing: 1.5,
            textShadow: "0 6px 24px rgba(0,0,0,0.95)",
            transform: `translateY(${interpolate(line2, [0, 1], [24, 0])}px)`,
            opacity: frame >= sec(3.0) ? line2 : 0,
          }}
        >
          SISTEM PERADILAN PIDANA ANAK
        </div>

        {frame >= sec(5.0) ? (
          <div
            style={{
              marginTop: 12,
              backgroundColor: accentRed,
              color: "#FFFFFF",
              fontFamily: DISPLAY_FONT,
              fontSize: 60,
              letterSpacing: 3,
              padding: "12px 44px",
              borderRadius: 10,
              boxShadow: "0 12px 34px rgba(0,0,0,0.7)",
              transform: `scale(${0.8 + badge * 0.2})`,
              opacity: badge,
            }}
          >
            UU SPPA
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 10. PASAL 80 AYAT 1, 2, 3 JO. PASAL 76C OVERLAY (80.3s – 94.0s) — Talking Head
 *     Text: "Keempatnya dijerat Pasal 80 ayat 1, 2, dan 3 juncto Pasal 76C
 *     Undang-Undang Perlindungan Anak. Pasal ini mengatur tentang kekerasan
 *     terhadap anak."
 * ========================================================================== */
export const PasalJeratOverlay: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillPop = spring({
    frame: Math.max(0, frame - sec(5.5)),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <TornGridHeader
        topText="PASAL 80 AYAT (1), (2), (3)"
        highlightText="JO. PASAL 76C UU PERLINDUNGAN ANAK"
        accentRed={accentRed}
        accentGold={accentGold}
        useGoldTop
        compact
      />

      {frame >= sec(5.5) ? (
        <div
          style={{
            position: "absolute",
            top: 1180,
            left: 56,
            right: 160,
            backgroundColor: "rgba(12, 12, 16, 0.88)",
            borderLeft: `8px solid ${accentGold}`,
            borderRadius: "0 16px 16px 0",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            transform: `translateX(${interpolate(pillPop, [0, 1], [-60, 0])}px)`,
            opacity: pillPop,
          }}
        >
          <GavelIcon size={50} color={accentGold} />
          <div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 20,
                fontWeight: 700,
                color: accentGold,
                letterSpacing: 1,
              }}
            >
              MENGATUR TENTANG
            </div>
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 40,
                color: "#FFFFFF",
                letterSpacing: 1,
              }}
            >
              KEKERASAN TERHADAP ANAK
            </div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 11. PASAL 80 AYAT 3 & ANCAMAN 15 TH / 3 MILIAR (94.0s – 103.5s) — Talking Head
 *     Text: "Ayat 3 khususnya tentang kekerasan yang menyebabkan kematian.
 *     Ancamannya maksimal 15 tahun penjara dan denda sebesar 3 miliar rupiah."
 * ========================================================================== */
export const AyatTigaOverlay: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Relative to 94.0s:
  // "maksimal 15 tahun penjara" at ~98.5s (local 4.5s)
  // "denda sebesar 3 miliar rupiah" at ~101.2s (local 7.2s)
  const card1 = spring({
    frame: Math.max(0, frame - sec(4.2)),
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  const card2 = spring({
    frame: Math.max(0, frame - sec(6.8)),
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <TornGridHeader
        topText="PASAL 80 AYAT (3)"
        highlightText="KEKERASAN SEBABKAN KEMATIAN"
        accentRed={accentRed}
        accentGold={accentGold}
        useGoldTop
        compact
      />

      {/* Two high-contrast stat pills sitting cleanly above burned-in subtitle */}
      <div
        style={{
          position: "absolute",
          top: 1130,
          left: 56,
          right: 120,
          display: "flex",
          gap: 20,
        }}
      >
        {frame >= sec(4.2) ? (
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(12, 12, 16, 0.92)",
              border: `3px solid ${accentGold}`,
              borderRadius: 18,
              padding: "18px 20px",
              textAlign: "center",
              boxShadow: "0 14px 32px rgba(0,0,0,0.7)",
              transform: `scale(${0.82 + card1 * 0.18})`,
              opacity: card1,
            }}
          >
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 20,
                fontWeight: 700,
                color: "#CBD5E1",
              }}
            >
              ANCAMAN MAKSIMAL
            </div>
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 54,
                color: accentGold,
                lineHeight: 1.05,
                marginTop: 4,
              }}
            >
              15 TAHUN
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 22,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              PENJARA
            </div>
          </div>
        ) : null}

        {frame >= sec(6.8) ? (
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(185, 28, 28, 0.94)",
              border: "3px solid rgba(255,255,255,0.65)",
              borderRadius: 18,
              padding: "18px 20px",
              textAlign: "center",
              boxShadow: "0 14px 32px rgba(0,0,0,0.7)",
              transform: `scale(${0.82 + card2 * 0.18})`,
              opacity: card2,
            }}
          >
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 20,
                fontWeight: 700,
                color: "#FEE2E2",
              }}
            >
              DENDA MAKSIMAL
            </div>
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 54,
                color: "#FFFFFF",
                lineHeight: 1.05,
                marginTop: 4,
              }}
            >
              Rp 3 MILIAR
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 22,
                fontWeight: 800,
                color: accentGold,
              }}
            >
              RUPIAH
            </div>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 12. SALAH PAHAM: SETENGAH ANCAMAN DEWASA (103.5s – 115.4s) — Talking Head
 *     Text: "Nah, banyak orang salah paham. Angka 15 tahun itu adalah ancaman
 *     maksimal untuk orang dewasa. Untuk anak, UU SPPA mengatur bahwa ancaman
 *     pidana maksimal anak adalah setengah dari angka itu."
 * ========================================================================== */
export const SalahPahamOverlay: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "setengah dari angka itu" hits around ~111.5s (local 8.0s)
  const formulaPop = spring({
    frame: Math.max(0, frame - sec(6.5)),
    fps,
    config: { damping: 13, stiffness: 195 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <TornGridHeader
        topText="BANYAK YANG SALAH PAHAM!"
        highlightText="15 TAHUN = ANCAMAN DEWASA"
        accentRed={accentRed}
        accentGold={accentGold}
        compact
      />

      {frame >= sec(6.5) ? (
        <div
          style={{
            position: "absolute",
            top: 1150,
            left: 56,
            right: 120,
            backgroundColor: "rgba(10, 12, 18, 0.92)",
            border: `4px solid ${accentGold}`,
            borderRadius: 20,
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 16px 38px rgba(0,0,0,0.75)",
            transform: `scale(${0.86 + formulaPop * 0.14})`,
            opacity: formulaPop,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 22,
                fontWeight: 700,
                color: accentGold,
                letterSpacing: 1,
              }}
            >
              ATURAN UU SPPA UNTUK ANAK
            </div>
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 46,
                color: "#FFFFFF",
                letterSpacing: 1,
                marginTop: 4,
              }}
            >
              50% ANCAMAN ORANG DEWASA
            </div>
          </div>
          <div
            style={{
              backgroundColor: accentRed,
              borderRadius: 14,
              padding: "10px 22px",
              fontFamily: DISPLAY_FONT,
              fontSize: 52,
              color: "#FFFFFF",
            }}
          >
            1/2
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 13. B-ROLL SLIDE 2: HUKUMAN MAKS 7,5 TAHUN & PUTUSAN HAKIM (115.4s – 125.9s)
 *     Asset: public/bg-courtroom.jpg (Scales of Justice)
 *     Text: "Jadi dalam kasus ini hukuman penjara maksimalnya sekitar 7 setengah
 *     tahun dan itu pun nanti akan diputuskan oleh hakim."
 * ========================================================================== */
export const HukumanAnakSlide: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mainPop = spring({
    frame: Math.max(0, frame - sec(1.6)),
    fps,
    config: { damping: 13, stiffness: 190 },
  });

  const hakimPop = spring({
    frame: Math.max(0, frame - sec(5.4)),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  return (
    <AbsoluteFill>
      <LegalPhotoBackdrop imageFile="bg-courtroom.jpg" dimOpacity={0.36} />

      <TornGridHeader
        topText="ANCAMAN PIDANA ANAK"
        highlightText="DALAM KASUS INI"
        accentRed={accentRed}
        accentGold={accentGold}
        compact
      />

      <div
        style={{
          position: "absolute",
          top: 470,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Big 7,5 Tahun callout */}
        <div
          style={{
            backgroundColor: "rgba(10, 12, 18, 0.84)",
            border: `5px solid ${accentGold}`,
            borderRadius: 28,
            padding: "36px 46px",
            width: "100%",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 24px 60px rgba(0,0,0,0.8)",
            transform: `scale(${0.84 + mainPop * 0.16})`,
            opacity: frame >= sec(1.6) ? mainPop : 0.18,
          }}
        >
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 28,
              fontWeight: 800,
              color: "#E2E8F0",
              letterSpacing: 2,
            }}
          >
            HUKUMAN PENJARA MAKSIMAL
          </div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 126,
              color: accentGold,
              lineHeight: 1.0,
              letterSpacing: 2,
              textShadow: "0 8px 28px rgba(0,0,0,0.9)",
            }}
          >
            7,5 TAHUN
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 28,
              fontWeight: 700,
              color: "#CBD5E1",
            }}
          >
            (½ dari ancaman maksimal 15 tahun dewasa)
          </div>
        </div>

        {/* Diputuskan oleh hakim */}
        {frame >= sec(5.4) ? (
          <div
            style={{
              backgroundColor: accentRed,
              borderRadius: 18,
              padding: "22px 36px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              boxShadow: "0 14px 36px rgba(0,0,0,0.75)",
              transform: `translateY(${interpolate(hakimPop, [0, 1], [28, 0])}px)`,
              opacity: hakimPop,
            }}
          >
            <GavelIcon size={56} color="#FFFFFF" />
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 52,
                color: "#FFFFFF",
                letterSpacing: 1.5,
              }}
            >
              DIPUTUSKAN OLEH HAKIM
            </div>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 14. SYARAT PENAHANAN ANAK (125.9s – 138.5s) — Talking Head
 *     Text: "Nah menurut UU SPPA, anak dapat ditahan jika usia minimalnya
 *     adalah 14 tahun dan ancaman hukumannya 7 tahun atau lebih. Di kasus ini
 *     kedua syarat itu sudah terpenuhi."
 * ========================================================================== */
export const SyaratPenahananOverlay: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Relative to 125.9s:
  // "usia minimal 14 tahun" at ~131.5s (local 5.6s)
  // "ancaman 7 tahun atau lebih" at ~134.2s (local 8.3s)
  // "kedua syarat terpenuhi" at ~136.4s (local 10.5s)
  const check1 = spring({
    frame: Math.max(0, frame - sec(5.2)),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const check2 = spring({
    frame: Math.max(0, frame - sec(7.8)),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const doneStamp = spring({
    frame: Math.max(0, frame - sec(10.0)),
    fps,
    config: { damping: 12, stiffness: 210 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <TornGridHeader
        topText="SYARAT PENAHANAN ANAK"
        highlightText="MENURUT UU SPPA"
        accentRed={accentRed}
        accentGold={accentGold}
        useGoldTop
        compact
      />

      {/* Checklist floating cleanly in chest zone above burned-in subtitle */}
      <div
        style={{
          position: "absolute",
          top: 1090,
          left: 56,
          right: 120,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {frame >= sec(5.2) ? (
          <div
            style={{
              backgroundColor: "rgba(12, 14, 20, 0.9)",
              borderLeft: `7px solid ${accentGold}`,
              borderRadius: 14,
              padding: "14px 22px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              transform: `translateX(${interpolate(check1, [0, 1], [-50, 0])}px)`,
              opacity: check1,
            }}
          >
            <CheckCircleIcon size={40} color="#4ADE80" />
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 40,
                color: "#FFFFFF",
                letterSpacing: 1,
              }}
            >
              USIA MINIMAL <span style={{ color: accentGold }}>14 TAHUN</span>
            </div>
          </div>
        ) : null}

        {frame >= sec(7.8) ? (
          <div
            style={{
              backgroundColor: "rgba(12, 14, 20, 0.9)",
              borderLeft: `7px solid ${accentGold}`,
              borderRadius: 14,
              padding: "14px 22px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              transform: `translateX(${interpolate(check2, [0, 1], [-50, 0])}px)`,
              opacity: check2,
            }}
          >
            <CheckCircleIcon size={40} color="#4ADE80" />
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 40,
                color: "#FFFFFF",
                letterSpacing: 1,
              }}
            >
              ANCAMAN PIDANA{" "}
              <span style={{ color: accentGold }}>7 TAHUN / LEBIH</span>
            </div>
          </div>
        ) : null}

        {frame >= sec(10.0) ? (
          <div
            style={{
              alignSelf: "flex-start",
              backgroundColor: "#15803D",
              color: "#FFFFFF",
              fontFamily: BODY_FONT,
              fontSize: 24,
              fontWeight: 800,
              padding: "10px 24px",
              borderRadius: 999,
              letterSpacing: 1,
              display: "flex",
              alignItems: "center",
              gap: 10,
              transform: `scale(${0.8 + doneStamp * 0.2})`,
              opacity: doneStamp,
            }}
          >
            <CheckCircleIcon size={26} color="#FFFFFF" />
            <span>KEDUA SYARAT TERPENUHI</span>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 15. B-ROLL SLIDE 3A: INTRO METODE RESOLVE (138.5s – 149.2s)
 *     Text: "Jadi apa yang bisa kita ambil? Gunakan Metode RESOLVE ketika
 *     menghadapi ketegangan, konflik, atau konfrontasi berkelompok."
 *     Style: CONTOH VIDEO KONTEN 00:09–00:13 crumpled paper + 3 staggered icons
 * ========================================================================== */
export const ResolveIntroSlide: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titlePop = spring({
    frame: Math.max(0, frame - sec(1.5)),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  const item1 = spring({
    frame: Math.max(0, frame - sec(5.8)),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const item2 = spring({
    frame: Math.max(0, frame - sec(7.0)),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const item3 = spring({
    frame: Math.max(0, frame - sec(8.2)),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  return (
    <AbsoluteFill>
      <CrumpledPaperBackdrop />

      <div
        style={{
          position: "absolute",
          top: 320,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 30,
            fontWeight: 800,
            color: "#E2E8F0",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          APA YANG BISA KITA AMBIL?
        </div>

        <div
          style={{
            transform: `scale(${0.86 + titlePop * 0.14})`,
            opacity: titlePop,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 74,
              color: "#FFFFFF",
              letterSpacing: 2,
              lineHeight: 1.05,
            }}
          >
            GUNAKAN METODE
          </div>
          <div
            style={{
              backgroundColor: accentRed,
              color: accentGold,
              fontFamily: DISPLAY_FONT,
              fontSize: 112,
              letterSpacing: 8,
              padding: "10px 48px",
              borderRadius: 14,
              boxShadow: "0 16px 40px rgba(0,0,0,0.75)",
            }}
          >
            RESOLVE
          </div>
        </div>

        {/* 3 Icon Columns matching CONTOH 00:11–00:13 */}
        <div
          style={{
            marginTop: 56,
            width: "100%",
            display: "flex",
            gap: 24,
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.48)",
              border: `2px solid ${accentGold}`,
              borderRadius: 20,
              padding: "28px 16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `scale(${0.85 + item1 * 0.15})`,
              opacity: frame >= sec(5.8) ? item1 : 0.1,
            }}
          >
            <WarningTriangleIcon size={80} color={accentGold} />
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 36,
                color: "#FFFFFF",
                textAlign: "center",
                letterSpacing: 1,
              }}
            >
              KETEGANGAN
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.48)",
              border: `2px solid ${accentRed}`,
              borderRadius: 20,
              padding: "28px 16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `scale(${0.85 + item2 * 0.15})`,
              opacity: frame >= sec(7.0) ? item2 : 0.1,
            }}
          >
            <ShieldAlertIcon size={80} color="#F87171" />
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 36,
                color: "#FFFFFF",
                textAlign: "center",
                letterSpacing: 1,
              }}
            >
              KONFLIK
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.48)",
              border: "2px solid #FFFFFF",
              borderRadius: 20,
              padding: "28px 16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `scale(${0.85 + item3 * 0.15})`,
              opacity: frame >= sec(8.2) ? item3 : 0.1,
            }}
          >
            <PeopleGroupIcon size={80} color="#FFFFFF" />
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 32,
                color: "#FFFFFF",
                textAlign: "center",
                letterSpacing: 0.8,
                lineHeight: 1.12,
              }}
            >
              KONFRONTASI BERKELOMPOK
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 16. B-ROLL SLIDE 3B: 7-STEP RESOLVE CHECKLIST (149.2s – 158.4s)
 *     Exact synced timestamps from DRAFT 3.mov frames (sec_150 .. sec_158):
 *     149.4s R — Recognize Danger
 *     150.6s E — Exit Immediately
 *     151.8s S — Stop Peer Pressure
 *     153.2s O — Open Communication
 *     154.6s L — Limit Social Media Feuds
 *     156.2s V — Value Human Life
 *     157.3s E — Evidence & Report
 * ========================================================================== */
const RESOLVE_STEPS = [
  { letter: "R", title: "Recognize Danger", startSec: 0.3 },
  { letter: "E", title: "Exit Immediately", startSec: 1.5 },
  { letter: "S", title: "Stop Peer Pressure", startSec: 2.8 },
  { letter: "O", title: "Open Communication", startSec: 4.1 },
  { letter: "L", title: "Limit Social Media Feuds", startSec: 5.3 },
  { letter: "V", title: "Value Human Life", startSec: 6.5 },
  { letter: "E", title: "Evidence & Report", startSec: 8.1 },
] as const;

export const ResolveChecklistSlide: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Determine which step is currently active
  let activeIdx = -1;
  for (let i = 0; i < RESOLVE_STEPS.length; i++) {
    if (currentSec >= RESOLVE_STEPS[i].startSec) {
      activeIdx = i;
    }
  }

  return (
    <AbsoluteFill>
      <CrumpledPaperBackdrop tint="rgba(10, 10, 14, 0.36)" />

      <div
        style={{
          position: "absolute",
          top: 130,
          left: 56,
          right: 200,
        }}
      >
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 24,
            fontWeight: 800,
            color: accentGold,
            letterSpacing: 2,
          }}
        >
          7 LANGKAH CEGAH KEKERASAN
        </div>
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 78,
            color: "#FFFFFF",
            letterSpacing: 4,
            lineHeight: 1.05,
          }}
        >
          METODE <span style={{ color: accentRed }}>RESOLVE</span>
        </div>
      </div>

      {/* 7-Row Stacked Acronym Checklist sitting cleanly in y = 310 .. 1310 */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {RESOLVE_STEPS.map((item, idx) => {
          const isReached = idx <= activeIdx;
          const isCurrent = idx === activeIdx;
          const localFrame = Math.max(0, frame - sec(item.startSec));
          const pop = isReached
            ? spring({
                frame: localFrame,
                fps,
                config: { damping: 14, stiffness: 220, mass: 0.55 },
              })
            : 0;

          return (
            <div
              key={`${item.letter}-${idx}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                padding: "16px 22px",
                borderRadius: 16,
                backgroundColor: isCurrent
                  ? "rgba(185, 28, 28, 0.94)"
                  : isReached
                    ? "rgba(18, 20, 28, 0.92)"
                    : "rgba(255, 255, 255, 0.06)",
                border: isCurrent
                  ? `3px solid ${accentGold}`
                  : isReached
                    ? "2px solid rgba(255,255,255,0.28)"
                    : "2px solid rgba(255,255,255,0.08)",
                transform: isReached
                  ? `scale(${isCurrent ? 0.96 + pop * 0.06 : 1}) translateX(${interpolate(pop, [0, 1], [-24, 0])}px)`
                  : "scale(0.98)",
                opacity: isReached ? 1 : 0.34,
                boxShadow: isCurrent
                  ? "0 12px 32px rgba(185, 28, 28, 0.55)"
                  : "none",
              }}
            >
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 14,
                  backgroundColor: isCurrent
                    ? accentGold
                    : isReached
                      ? accentRed
                      : "rgba(255,255,255,0.14)",
                  color: isCurrent ? "#111111" : "#FFFFFF",
                  fontFamily: DISPLAY_FONT,
                  fontSize: 52,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.letter}
              </div>

              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: 48,
                  color: isCurrent ? "#FFFFFF" : isReached ? "#F8FAFC" : "#94A3B8",
                  letterSpacing: 1.2,
                  lineHeight: 1.05,
                }}
              >
                {item.title}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 17. CLOSING QUOTES OVERLAY (158.4s – 168.0s) — Talking Head
 *     Text: "violence is not strength. group assault is not loyalty.
 *     the law will protect youth, but it will punish those who takes human life."
 * ========================================================================== */
export const ClosingQuotesOverlay: React.FC<{
  accentRed: string;
  accentGold: string;
}> = ({ accentRed, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const quote2 = frame >= sec(1.8);
  const quote3 = frame >= sec(4.0);

  const topText = quote3
    ? "THE LAW PROTECTS YOUTH"
    : quote2
      ? "GROUP ASSAULT"
      : "VIOLENCE IS NOT";

  const highlightText = quote3
    ? "AND PUNISHES VIOLENCE"
    : quote2
      ? "IS NOT LOYALTY"
      : "STRENGTH";

  const badgePop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 15, stiffness: 190 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <TornGridHeader
        topText={topText}
        highlightText={highlightText}
        accentRed={accentRed}
        accentGold={accentGold}
        useGoldTop={quote3}
        compact
      />

      <div
        style={{
          position: "absolute",
          top: 430,
          left: 56,
          opacity: badgePop * 0.9,
          transform: `scale(${0.85 + badgePop * 0.15})`,
        }}
      >
        <MegaphoneIcon size={76} color={accentGold} />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 18. PRESENTER SIGN-OFF TAG (168.0s – 174.6s) — Talking Head
 *     Text: "I'm Antareja, this is LexTeen. Learn your rights, understand the
 *     law, shape the future."
 * ========================================================================== */
export const PresenterTagOverlay: React.FC<{
  presenterName: string;
  brandName: string;
  accentGold: string;
}> = ({ presenterName, brandName, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 1210,
          left: 56,
          backgroundColor: "rgba(10, 14, 24, 0.9)",
          borderLeft: `8px solid ${accentGold}`,
          borderRadius: "0 16px 16px 0",
          padding: "16px 28px",
          boxShadow: "0 14px 36px rgba(0,0,0,0.65)",
          transform: `translateX(${interpolate(pop, [0, 1], [-80, 0])}px)`,
          opacity: pop,
        }}
      >
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 44,
            color: "#FFFFFF",
            letterSpacing: 1.5,
            lineHeight: 1.05,
          }}
        >
          {presenterName} •{" "}
          <span style={{ color: accentGold }}>{brandName}</span>
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 22,
            fontWeight: 700,
            color: "#CBD5E1",
            marginTop: 4,
          }}
        >
          Learn Your Rights • Understand The Law • Shape The Future
        </div>
      </div>
    </AbsoluteFill>
  );
};
