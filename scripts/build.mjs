import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const slidesDir = path.join(root, 'slides');
const outputDir = path.join(root, 'dist');
const slidevBin = path.join(root, 'node_modules/@slidev/cli/bin/slidev.mjs');

// 網站的根路徑。GitHub Pages 為 /<repo>，由部署流程以 BASE_PATH 傳入；本機預設為 /。
const basePath = (process.env.BASE_PATH ?? '').replace(/^\/+|\/+$/g, '');
const siteBase = basePath ? `/${basePath}/` : '/';

const { course, lessons } = JSON.parse(
  fs.readFileSync(path.join(root, 'courses.json'), 'utf8'),
);

const folders = fs
  .readdirSync(slidesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((name) => fs.existsSync(path.join(slidesDir, name, 'slides.md')));

for (const name of folders) {
  if (!lessons.some((lesson) => lesson.id === name)) {
    console.warn(`Skip ${name}: not listed in courses.json`);
  }
}

const published = lessons.filter((lesson) => lesson.enabled === true);
const missing = published.filter((lesson) => !folders.includes(lesson.id));
if (missing.length) {
  const ids = missing.map((lesson) => lesson.id).join(', ');
  throw new Error(`Enabled in courses.json but slides.md not found: ${ids}`);
}

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });

// 入口頁。只輸出已公開的課程，避免未公開的標題與日期外流。
fs.cpSync(path.join(root, 'public'), outputDir, { recursive: true });
fs.cpSync(path.join(root, 'portal'), outputDir, { recursive: true });
fs.writeFileSync(
  path.join(outputDir, 'courses.json'),
  JSON.stringify({ course, lessons: published }, null, 2),
);

for (const { id } of published) {
  console.log(`Building ${id}...`);
  execFileSync(
    process.execPath,
    [
      slidevBin,
      'build',
      path.join(slidesDir, id, 'slides.md'),
      '--base',
      `${siteBase}${id}/`,
      // Slidev 以 slides.md 所在資料夾解析相對路徑，所以這裡必須是絕對路徑。
      '--out',
      path.join(outputDir, id),
      // GitHub Pages 沒有 SPA fallback，用 hash 才能直接開啟或重新整理某一頁。
      '--router-mode',
      'hash',
    ],
    { cwd: root, stdio: 'inherit' },
  );
}

console.log(`Built ${published.length} lesson(s) to dist/ (base: ${siteBase})`);
