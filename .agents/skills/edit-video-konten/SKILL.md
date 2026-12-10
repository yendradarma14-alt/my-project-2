---
name: edit-video-konten
description: >-
  Workflow end-to-end untuk membuat dan mengedit video konten (TikTok, Instagram Reels,
  YouTube Shorts, YouTube 16:9, promo, edukasi, atau explainer) menggunakan Remotion di
  workspace ini. Aktifkan skill ini ketika user meminta membuat, mengedit, memotong (trim/cut),
  menambahkan subtitle/caption, teks hook/CTA, B-roll, musik latar, transisi, atau merender
  video konten.
---

# Skill: Edit Video Konten (Remotion)

Gunakan prosedur ini untuk merencanakan, menyusun, mengedit, memvalidasi, dan merender video konten secara terstruktur dan akurat per frame di proyek Remotion ini.

## 1. Kumpulkan Brief & Tentukan Format

Pastikan hal berikut jelas (tanyakan jika belum disebutkan dan berpengaruh besar):

- **Platform & Rasio Aspek**: Vertikal `9:16` (`1080x1920` untuk TikTok/Reels/Shorts), Landscape `16:9` (`1920x1080` untuk YouTube), atau Feed `4:5` (`1080x1350`). Lihat detail dan *safe zone* UI di [formats-and-safe-zones.md](./references/formats-and-safe-zones.md).
- **Aset Mentah**: Cek folder `public/` untuk klip video, voiceover, musik latar, logo, atau gambar yang disediakan user.
- **Struktur Konten**: Hook (0–3 detik pertama), poin utama / isi, B-roll / visual pendukung, dan CTA penutup.
- **Gaya Visual**: Palet warna, font, gaya caption (subtitle dinamis per kata/frasa, lower-third, callout).

## 2. Inspeksi Aset Media

Sebelum menentukan durasi frame, periksa metadata setiap file video/audio di `public/` menggunakan skrip helper:

```bash
bash .agents/skills/edit-video-konten/scripts/probe-media.sh public/<nama-file>
```

Catat **resolusi**, **FPS asli**, **durasi (detik & frame pada 30fps)**, dan ada/tidaknya **stream audio**. Jangan menebak durasi klip mentah.

## 3. Susun Timeline & Breakdown Scene

Rancang timeline dengan target `fps = 30` (atau `60` bila diminta animasi super halus):

- Hitung `durationInFrames = Math.round(durasiDetik * fps)`.
- Terapkan ritme konten yang kuat:
  - **0–3 detik**: Hook visual + teks besar di dalam *safe zone*.
  - **Setiap 3–5 detik**: *Pattern interrupt* (zoom halus, ganti angle/B-roll, munculkan teks poin penting, atau transisi).
  - **Akhir video**: CTA jelas + jeda 1–1.5 detik agar terbaca.
- Pastikan tidak ada elemen penting (caption, judul, CTA) yang tertutup tombol UI platform (lihat [formats-and-safe-zones.md](./references/formats-and-safe-zones.md)).

## 4. Implementasi Komposisi di Remotion

Ikuti konvensi workspace ini:

1. Letakkan file komposisi baru di `src/compositions/<NamaKonten>/` (misalnya `index.tsx`, `Captions.tsx`, `HookOverlay.tsx`, `schema.ts`).
2. Daftarkan `<Composition>` baru di `src/Root.tsx` (gunakan `<Folder name="Konten">` agar rapi di sidebar Remotion Studio).
3. Gunakan `staticFile("...")` untuk semua aset dari folder `public/`.
4. Gunakan pola editing yang teruji di [remotion-editing-patterns.md](./references/remotion-editing-patterns.md):
   - Potong/susun klip dengan `<Series>` / `<Sequence>` dan `startFrom` / `endAt`.
   - Buat props dapat dikustomisasi menggunakan `zod` (`schema` + `defaultProps`) agar teks/warna/durasi mudah direvisi.
   - Atur volume musik latar lebih rendah dari voiceover (*ducking*) + fade-in/fade-out halus.
   - Untuk kebutuhan khusus (transisi siap pakai, caption SRT/Whisper, Google Fonts), install paket resmi dengan versi sinkron memakai `npx remotion add <nama-paket>`.

## 5. Validasi Visual & Kualitas Kode

Jangan langsung menganggap hasil sudah benar sebelum dicek:

1. **Lint & Typecheck**:
   ```bash
   npm run lint
   ```
2. **Cek Komposisi Terdaftar**:
   ```bash
   npx remotion compositions
   ```
3. **Render Preview Frame Kunci** (hook, tengah, CTA) untuk memeriksa tata letak, kontras teks, dan *safe zone* tanpa menunggu render penuh:
   ```bash
   npx remotion still <CompositionId> out/preview-hook.png --frame=30
   npx remotion still <CompositionId> out/preview-mid.png --frame=<midFrame>
   npx remotion still <CompositionId> out/preview-cta.png --frame=<endFrame>
   ```
   Buka/inspeksi gambar hasil `still` (dengan `read_file`) untuk memastikan tidak ada teks terpotong, bertumpuk, atau keluar dari *safe zone*.

## 6. Render Video Final & Verifikasi Output

1. Render ke folder `out/` (sudah di-ignore oleh `.gitignore`):
   ```bash
   npx remotion render <CompositionId> out/<nama-output>.mp4
   ```
   Untuk ukuran file optimal media sosial, gunakan `--codec=h264 --crf=18` (atau default Remotion jika sudah sesuai).
2. Verifikasi file hasil render dengan skrip probe:
   ```bash
   bash .agents/skills/edit-video-konten/scripts/probe-media.sh out/<nama-output>.mp4
   ```
3. Laporkan kepada user: path file hasil render, resolusi, durasi, FPS, serta cara mengubah teks/props jika ingin revisi cepat.
