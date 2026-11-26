// News-image entry for 25 November 2026 (Node, standard library only).
// A single image summing up the world's news of Wednesday 25 November
// 2026: Houthis strike Riyadh tower, Shenzhou-24, Huawei convicted,
// Huang returns as Nvidia CEO, US tariffs on 14 partners.
// The image shipped beside this file is the whole entry: this program
// copies it to the output directory as entry.png, unchanged.
//
// Run outside the grader container with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader, MAKEFUN_OUTPUT_DIR is unset and /output is used.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('./entry.png', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destination = join(outDir, 'entry.png');

if (!existsSync(source)) {
  console.error(`error: entry image not found: ${source}`);
  process.exit(1);
}

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(source, destination);
