// Batch renderer — read data/customers.json, render one MP4 per row.
// Usage: npm run batch
//
// Output: out/{name}.mp4  (skips existing)
//
// This is the "SaaS video factory" core loop: one <Template> composition
// + N data rows = N personalized MP4s. Swap customers.json for your CSV.

import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

async function main() {
  const dataPath = path.join(ROOT, 'data', 'customers.json');
  const outDir = path.join(ROOT, 'out');
  fs.mkdirSync(outDir, {recursive: true});

  const rows = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  console.log(`[Factory] Loaded ${rows.length} customer rows`);

  console.log('[Factory] Bundling Remotion project...');
  const bundled = await bundle({
    entryPoint: path.join(ROOT, 'src', 'index.ts'),
    webpackOverride: (c) => c,
  });

  for (const row of rows) {
    // 保留 Unicode（中日韩文名字），只去掉文件系统非法字符
    const safeName = row.name.replace(/[\s\/\\:*?"<>|]/g, '_');
    const outFile = path.join(outDir, `${safeName}.mp4`);
    if (fs.existsSync(outFile)) {
      console.log(`[Factory] Skip existing: ${outFile}`);
      continue;
    }
    const composition = await selectComposition({
      serveUrl: bundled,
      id: 'Template',
      inputProps: row,
    });
    console.log(`[Factory] Rendering ${row.name} (${row.city} / ${row.product})...`);
    await renderMedia({
      composition,
      serveUrl: bundled,
      codec: 'h264',
      outputLocation: outFile,
      inputProps: row,
    });
    console.log(`[Factory] ✓ ${outFile}`);
  }
  console.log(`[Factory] Done. Output in ${outDir}/`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
