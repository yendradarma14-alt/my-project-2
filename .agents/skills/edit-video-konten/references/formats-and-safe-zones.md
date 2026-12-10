# Format Video Konten & Safe Zones

Panduan dimensi, FPS, ritme editing, dan area aman (*safe zones*) agar teks, caption, dan CTA tidak tertutup tombol UI platform.

## 1. Spesifikasi Dimensi & FPS

| Platform / Format | Rasio | Resolusi (`width x height`) | FPS Rekomendasi | Durasi Ideal |
| :--- | :---: | :---: | :---: | :---: |
| TikTok / IG Reels / YT Shorts | `9:16` | `1080 x 1920` | `30` (atau `60`) | 15–60 detik |
| YouTube / Landscape Video | `16:9` | `1920 x 1080` | `30` | 1–10 menit |
| Instagram Feed Portrait | `4:5` | `1080 x 1350` | `30` | 15–60 detik |
| Square / LinkedIn / Feed | `1:1` | `1080 x 1080` | `30` | 15–60 detik |

## 2. Safe Zones untuk Video Vertikal (`1080 x 1920`)

Platform vertikal menempatkan tombol Like/Comment/Share di sisi kanan, deskripsi/username di bagian bawah, dan tab/header di bagian atas.

Gunakan padding aman berikut untuk seluruh elemen teks penting (judul, caption, CTA):

- **Atas (`paddingTop`)**: minimal `220px`
- **Bawah (`paddingBottom`)**: minimal `380px` (area aman ideal untuk caption: `400px`–`560px` dari bawah)
- **Kiri (`paddingLeft`)**: minimal `64px`
- **Kanan (`paddingRight`)**: minimal `160px` (menghindari ikon interaksi kanan pada Reels/TikTok/Shorts)

```tsx
const VERTICAL_SAFE_ZONE: React.CSSProperties = {
  paddingTop: 220,
  paddingBottom: 380,
  paddingLeft: 64,
  paddingRight: 160,
};
```

## 3. Safe Zones untuk Video Landscape (`1920 x 1080`)

- **Atas & Bawah**: minimal `72px` (`120px` di bawah jika ada subtitle agar tidak tertutup progress bar player)
- **Kiri & Kanan**: minimal `96px`

## 4. Tipografi & Keterbacaan di Layar HP

- **Ukuran font hook/judul (`1080x1920`)**: `68px` – `96px`, tebal (`fontWeight: 800` atau `900`), `lineHeight: 1.1`.
- **Ukuran font caption/subtitle (`1080x1920`)**: `48px` – `64px`, maksimal 2–4 kata per baris (1–2 baris sekaligus).
- **Kontras tinggi**: Gunakan salah satu dari:
  - Teks putih + `textShadow` gelap pekat / outline (`-webkit-text-stroke`)
  - Pill/badge latar gelap semi-transparan (`rgba(0, 0, 0, 0.72)`) dengan sudut membulat (`borderRadius: 16`)
  - Highlight kata aktif dengan warna aksen cerah (kuning `#FACC15`, hijau neon `#4ADE80`, atau warna brand)

## 5. Checklist Ritme Editing Konten

- **Hook (0–3 detik)**: Langsung mulai dengan aksi/kalimat inti + teks hook muncul di frame 0–10. Hindari intro logo panjang di awal.
- **Jump Cut / Trim Jeda**: Potong jeda napas atau diam (`> 0.3s`) pada video *talking head* agar tempo terasa dinamis.
- **Pattern Interrupt (tiap 3–5 detik)**: Tambahkan salah satu dari micro-zoom (`scale: 1.0 -> 1.08`), B-roll overlay, kartu poin/angka, atau perubahan posisi teks.
- **CTA Penutup**: Tampilkan ajakan aksi singkat (Follow / Save / Link di Bio / Subscribe) selama 2–3 detik terakhir.
