import { chromium } from 'playwright';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const contentId = process.argv[2];
if (!contentId) {
  console.error('Gunakan: node scripts/render.mjs <ID_KONTEN>');
  process.exit(1);
}

const dataPath = path.resolve(`data/fakta/${contentId}.json`);
const assetDir = path.resolve(`aset/03-aset-mentah/${contentId}`);
const outDir = path.resolve(`dist/${contentId}`);
const tmpDir = path.join(outDir, 'tmp');

fs.mkdirSync(tmpDir, { recursive: true });
const payload = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

const browser = await chromium.launch();

// 1. RENDER POST A: 4 SLIDE CAROUSEL (3:4, 1080x1440)
const carouselPage = await browser.newPage({ viewport: { width: 1080, height: 1440 } });
await carouselPage.goto(`file://${path.resolve('templates/carousel-3x4.html')}`);

for (let i = 0; i < payload.carousel.length; i++) {
  const slide = payload.carousel[i];
  await carouselPage.evaluate((s) => window.renderSlide(s), {
    ...slide,
    index: i + 1,
    imageUrl: `file://${path.join(assetDir, slide.file)}`
  });
  await carouselPage.waitForTimeout(150);
  await carouselPage.screenshot({ path: path.join(outDir, `${contentId}_slide_${i + 1}.png`) });
  console.log(`✅ Rendered slide ${i + 1}/4`);
}

// 2. RENDER POST B: 2 KLIP MP4 (5.5s x 2) + 4 PNG (3.5s x 4) = 25.0 DETIK (9:16)
const videoPage = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const scenes = [
  { id: 's1', type: 'hook',  duration: 5.5, text: payload.story.hook, tag: payload.story.activity, src: 'v1_flow.mp4', isVideo: true },
  { id: 's2', type: 'specs', duration: 5.5, product: payload.product.name, text: payload.story.bridge, bullets: payload.product.specs_short, src: 'v2_flow.mp4', isVideo: true },
  { id: 's3', type: 'hook',  duration: 3.5, text: payload.carousel[0]?.headline || payload.story.hook, tag: 'Konteks Aktivitas', src: 'f1.png', isVideo: false },
  { id: 's4', type: 'specs', duration: 3.5, product: 'Detail Fungsi', text: payload.product.detail_highlight, bullets: [], src: 'f4.png', isVideo: false },
  { id: 's5', type: 'flaw',  duration: 3.5, text: payload.product.honest_flaw, src: 'f2.png', isVideo: false },
  { id: 's6', type: 'price', duration: 3.5, price: payload.product.price_verified, cta: 'Cek detail di keranjang kuning ↓', src: 'f3.png', isVideo: false }
];

const segmentFiles = [];

for (const scene of scenes) {
  await videoPage.goto(`file://${path.resolve('templates/video-9x16.html')}`);
  await videoPage.evaluate((d) => window.renderScene(d), scene);
  await videoPage.waitForTimeout(600);
  const overlayPng = path.join(tmpDir, `${scene.id}_overlay.png`);
  await videoPage.screenshot({ path: overlayPng, omitBackground: true });

  const mediaInput = path.join(assetDir, scene.src);
  const segOut = path.join(tmpDir, `${scene.id}.mp4`);
  const inputFlag = scene.isVideo ? `-i "${mediaInput}"` : `-loop 1 -i "${mediaInput}"`;

  execSync(
    `ffmpeg -y ${inputFlag} -i "${overlayPng}" -t ${scene.duration} ` +
    `-filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1[bg];[bg][1:v]overlay=0:0" ` +
    `-r 30 -c:v libx264 -pix_fmt yuv420p -an "${segOut}"`,
    { stdio: 'inherit' }
  );
  segmentFiles.push(segOut);
}

await browser.close();

// 3. GABUNGKAN MENJADI 1 VIDEO FINAL 25 DETIK
const concatList = path.join(tmpDir, 'concat.txt');
fs.writeFileSync(concatList, segmentFiles.map(f => `file '${f}'`).join('\n'));
const finalVideo = path.join(outDir, `${contentId}_video_25s.mp4`);

execSync(`ffmpeg -y -f concat -safe 0 -i "${concatList}" -c copy "${finalVideo}"`, { stdio: 'inherit' });
console.log(`🎬 Video final 25 detik siap: ${finalVideo}`);
