# Pola Editing Video Konten di Remotion

Kumpulan pola praktis untuk memotong klip, menambahkan caption animasi, B-roll, dan audio mixing di Remotion v4.

## 1. Memotong & Menyusun Klip (`<Series>` + `startFrom` / `endAt`)

Gunakan `<OffthreadVideo>` untuk performa render yang lebih stabil pada klip video besar, dan `startFrom` / `endAt` (dalam satuan **frame** sesuai FPS komposisi) untuk memotong klip.

```tsx
import { AbsoluteFill, OffthreadVideo, Series, staticFile } from "remotion";

export const EditedClips: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Series>
        {/* Klip 1: ambil detik ke-2 s/d ke-7 pada 30fps (frame 60 s/d 210) */}
        <Series.Sequence durationInFrames={150}>
          <OffthreadVideo
            src={staticFile("clip-1.mp4")}
            startFrom={60}
            endAt={210}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Series.Sequence>

        {/* Klip 2: mulai detik ke-0 s/d ke-5 */}
        <Series.Sequence durationInFrames={150}>
          <OffthreadVideo
            src={staticFile("clip-2.mp4")}
            startFrom={0}
            endAt={150}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
```

## 2. Micro-Zoom / Dynamic Punch-In

Tambahkan pergerakan halus agar klip *talking head* atau gambar statis tidak terasa kaku:

```tsx
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const frame = useCurrentFrame();
const { durationInFrames } = useVideoConfig();

const scale = interpolate(frame, [0, durationInFrames], [1, 1.08], {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
});
// Terapkan: style={{ transform: `scale(${scale})` }}
```

## 3. Caption Dinamis Berbasis Timeline (Data-Driven)

Simpan data caption sebagai array `{ startSec, endSec, text, highlight? }` agar mudah diedit tanpa mengubah logika komponen:

```tsx
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type CaptionItem = {
  startSec: number;
  endSec: number;
  text: string;
};

export const DynamicCaptions: React.FC<{ items: CaptionItem[] }> = ({ items }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const active = items.find(
    (item) => currentSec >= item.startSec && currentSec < item.endSec,
  );
  if (!active) return null;

  const localFrame = Math.max(0, frame - Math.round(active.startSec * fps));
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.6 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 420,
        paddingLeft: 64,
        paddingRight: 160,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          transform: `scale(${0.88 + pop * 0.12})`,
          backgroundColor: "rgba(0, 0, 0, 0.78)",
          color: "#FFFFFF",
          padding: "14px 28px",
          borderRadius: 18,
          fontSize: 54,
          fontWeight: 800,
          textAlign: "center",
          lineHeight: 1.2,
          fontFamily: "sans-serif",
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
```

## 4. Musik Latar dengan Fade-In, Fade-Out & Audio Ducking

Pastikan musik latar tidak menenggelamkan suara narasi/voiceover (biasanya volume `0.12` – `0.2` saat ada suara bicara):

```tsx
import { Audio, interpolate, staticFile, useVideoConfig } from "remotion";

export const BackgroundMusic: React.FC<{ src: string; baseVolume?: number }> = ({
  src,
  baseVolume = 0.15,
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <Audio
      src={staticFile(src)}
      loop
      volume={(f) => {
        const fadeIn = interpolate(f, [0, fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const fadeOut = interpolate(
          f,
          [durationInFrames - fps * 1.5, durationInFrames],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        return baseVolume * fadeIn * fadeOut;
      }}
    />
  );
};
```

## 5. B-Roll Overlay / Picture-in-Picture

Gunakan `<Sequence from={...} durationInFrames={...}>` untuk menampilkan B-roll atau kartu visual tepat pada detik yang diinginkan sambil audio utama tetap berjalan di track bawahnya (`muted` pada video B-roll).

## 6. Paket Resmi Remotion Tambahan (Install Sesuai Kebutuhan)

Selalu gunakan `npx remotion add` agar versi tetap cocok dengan versi `remotion` di `package.json`:

- Transisi antar scene (`fade`, `slide`, `wipe`): `npx remotion add @remotion/transitions`
- Font Google siap render: `npx remotion add @remotion/google-fonts`
- Caption TikTok-style & sinkronisasi subtitle: `npx remotion add @remotion/captions`
- Animasi Lottie: `npx remotion add @remotion/lottie`
