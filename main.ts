// Proud Little Baker — make.fun one-image bounty entry point (Node 22).
//
// The whole deliverable is a single picture, so this program does one
// small job: copy the entry image sitting next to this file into the
// output directory the grader reads, under the name it expects.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this file's own location, not the caller's cwd,
// so the copy works no matter where node is launched from.
const here = dirname(fileURLToPath(import.meta.url));

// Inside the grader the output directory is /output; locally,
// MAKEFUN_OUTPUT_DIR points the same copy at a scratch folder instead.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(here, "entry.jpg");
const target = join(outDir, "entry.png");

// The output directory may not exist yet on a local run.
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

console.log(`entry image copied: ${source} -> ${target}`);
