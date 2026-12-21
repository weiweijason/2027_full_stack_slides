import { fileURLToPath } from 'node:url';

// 所有課程共用根目錄的 public/。
// Slidev 只會讀取 slides.md 同層的 vite.config，所以各課程資料夾的 vite.config.mjs 都轉接到這裡。
export default {
  publicDir: fileURLToPath(new URL('./public', import.meta.url)),
};
