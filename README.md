# TikTok Affiliate Olahraga & Outdoor — Storytelling-First Pipeline

Repositori orkestrasi konten **TikTok Affiliate Olahraga & Outdoor** dengan alur **Storytelling-First** (mulai dari cerita/konflik relatable baru masuk ke fakta produk), menggunakan **HyperFrames** (HTML + CSS + GSAP → Headless Chrome + FFmpeg) via GitHub Actions[span_0](start_span)[span_0](end_span).

## Alur Kerja (Gemini → Manusia → GitHub Render)
1. **Gemini (Input & Ekstraksi)**: Ekstrak data riil (harga, spek, ulasan bintang 1–3, izin AI) dari URL TikTok Shop → simpan ke `data/fakta/OLR-XXX.json`.
2. **Manusia (Aset Mentah)**: Generate **4 foto (`3:4`)** (`f1.png`–`f4.png`) dan **2 klip Google Flow (`9:16`)** (`v1_flow.mp4`, `v2_flow.mp4`) bersih tanpa teks/watermark → unggah ke `aset/03-aset-mentah/OLR-XXX/`.
3. **GitHub Actions (Auto-Render)**: Otomatis merender **Post A (4 slide PNG 3:4)** dan **Post B (Video Hybrid MP4 9:16 tepat 25,0 detik)**.

## Pembagian Timeline Video Hybrid (25,0 Detik)
| Segmen | Rentang | Durasi | Aset | Peran |
| :--- | :--- | :--- | :--- | :--- |
| `s1` | `0.0 – 5.5 s` | 5,5 dtk | `v1_flow.mp4` | Hook & Masalah Cerita |
| `s2` | `5.5 – 11.0 s` | 5,5 dtk | `v2_flow.mp4` | Transisi & Aksi Produk |
| `s3` | `11.0 – 14.5 s` | 3,5 dtk | `f1.png` | Konteks Aktivitas |
| `s4` | `14.5 – 18.0 s` | 3,5 dtk | `f4.png` | Bukti Detail Fungsi |
| `s5` | `18.0 – 21.5 s` | 3,5 dtk | `f2.png` | Kelemahan Jujur (Ulasan/Spek) |
| `s6` | `21.5 – 25.0 s` | 3,5 dtk | `f3.png` | Harga Terverifikasi & CTA |

## Struktur Folder
- `.github/workflows/render-hyperframes.yml` — Otomasi render PNG & MP4
- `templates/` — Template HTML/CSS/GSAP (`carousel-3x4.html`, `video-9x16.html`)
- `scripts/render.mjs` — Script render Headless Chrome (Playwright) + FFmpeg
- `data/fakta/` — JSON fakta produk per ID Konten (`OLR-001.json`)
- `data/tracker/` — File `Tracker_Olahraga_Affiliate_v2.xlsx` (Dashboard, RAG, Prompt v2.0)
- `aset/03-aset-mentah/` — Foto & klip mentah dari manusia (bebas teks)
