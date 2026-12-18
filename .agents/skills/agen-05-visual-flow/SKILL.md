---
name: agen-05-visual-flow
description: Menerjemahkan output STORY_ARC, fakta produk, konsep styling, dan storyboard 25 detik menjadi prompt teknis bahasa Inggris siap pakai untuk 4 foto (3:4) dan 2 klip Google Flow (9:16) tanpa teks/watermark.
triggers:
  - buat prompt visual flow
  - generate prompt foto video
  - agen 05 flow
od:
  mode: utility
  category: video-generation
---

# Agen 05 — Generator Prompt Foto & Video (Google Flow)

Jalankan **HANYA SETELAH GERBANG 2 disetujui** (`neuro-qc-k1-k8` lolos).

## 1. Input Wajib dari Agen Sebelumnya
Ambil dan gabungkan data dari output agen lain (jangan mengarang jika kosong; tulis `[BUTUH DATA]`):
- **`creative-director`**: `STORY_ARC`, suasana emosional, dan *anti-pattern* yang dihindari.
- **`agen-01-fakta`**: Nama produk, varian warna, material, spek/detail fungsi (mis. lug outsole 4 mm, ritsleting, strap), serta aktivitas/medan peruntukan seller.
- **`agen-02-stylist`**: `KONSEP_STYLING` (outfit kit generik tanpa merek, palet warna, latar lokasi aman).
- **`storyboard-director`**: Pembagian shot tepat **25,0 detik** (`v1_flow.mp4` 5.5s, `v2_flow.mp4` 5.5s, `f1.png`–`f4.png` masing-masing 3.5s).

## 2. Aturan Keras Visual (Wajib di Semua Prompt)
1. **Reference Image Wajib**: Instruksikan AI untuk mempertahankan warna, bentuk, proporsi, material, dan detail merek produk **100% identik** dengan foto produk asli dari TikTok Shop.
2. **Konsistensi Persona**: Gunakan model fiktif yang sama di semua shot: perempuan Indonesia keturunan Tionghoa (peranakan), awal 20-an, penampilan natural, ekspresi relevan dengan cerita, bukan kemiripan orang nyata.
3. **Bersih Tanpa Teks**: Wajib menyertakan larangan `no added text overlays, no watermark, no extra logos` karena seluruh teks *Rule of 3*, badge harga, dan label *"Visual Ilustrasi AI"* dirender otomatis oleh **HyperFrames** di [GitHub Actions](https://github.com/tresnokopi-droid/tiktok-affiliate-olahraga/actions).
4. **Kepatuhan K1–K8**: Busana olahraga wajar, fungsional, tidak sugestif, adegan realistis dan aman (ilustrasi pemakaian, bukan bukti uji lab).

## 3. Format Output (6 Prompt Siap Salin)
Keluarkan 6 blok prompt bahasa Inggris teknis (lengkap dengan `Negative Prompt` dan `Reference Check`) sesuai nama file yang dibaca oleh [`scripts/render.mjs`](https://github.com/tresnokopi-droid/tiktok-affiliate-olahraga/tree/main/scripts):

### A. 4 Foto Mentah (`3:4`, simpan di `aset/03-aset-mentah/{ID}/`)
1. **`f1.png`** — *Front eye-level, full body (Hook & konteks aktivitas sesuai `STORY_ARC`)*
2. **`f2.png`** — *Three-quarter view in gentle motion (Ilustrasi pemakaian & transisi)*
3. **`f3.png`** — *Back or side-profile view (Detail praktis produk saat dipakai)*
4. **`f4.png`** — *Close-up detail shot (Bukti visual spek/detail fungsi dari Agen 01)*

### B. 2 Klip Video Google Flow (`9:16`, masing-masing ~5,5–6 dtk)
5. **`v1_flow.mp4` (`0.0 – 5.5s`)** — *Hook & masalah cerita (`STORY_ARC` awal); kamera slow push-in, cahaya natural.*
6. **`v2_flow.mp4` (`5.5 – 11.0s`)** — *Transisi & aksi produk dipakai; kamera smooth lateral tracking, fokus pada fungsi produk.*

## 4. Template Prompt Standar (Isi Variabel `{...}` dari Agen Lain)
```text
[POSITIVE PROMPT — {FILE_NAME} | {RATIO}]
Photorealistic {SHOT_TYPE} at {CAMERA_ANGLE}, {RATIO} vertical. Same fictional Indonesian Chinese (peranakan) woman in her early 20s, natural look, wearing {OUTFIT_GEN_2} and {PRODUCT_NAME} in {COLOR} ({MATERIAL_DETAIL}). Scene: {ACTION_FROM_STORY_ARC} in {SETTING_FROM_SELLER_SPEC}. Soft natural daylight, true-to-life texture, shallow depth of field, safe realistic activity context. Use the attached reference photo as the exact product: keep the product's color, shape, materials, proportions, branding marks and every construction detail identical; same fictional model, same outfit and same lighting across all shots. No added text overlays, no watermark.

[NEGATIVE PROMPT]
extra fingers, deformed hands, distorted face, blurry, low resolution, added text overlays, watermark, extra logos not on the product, distorted brand markings, changed product color or shape, different outfit, sexualized pose, revealing clothing, extra limbs, cartoon style, unsafe stunts
