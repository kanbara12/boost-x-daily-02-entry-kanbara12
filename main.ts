// Boost-X Daily entry for make.fun (Node 22, standard library only).
//
// The entry itself is the four X posts listed in POSTS.json. This program
// only carries that list into the grader output directory, byte for byte,
// and exits 0 when it succeeds. Nothing it writes is scored: the house
// reads POSTS.json from the repository and the posts from X directly.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
const targetPath = join(OUTPUT_DIR, 'POSTS.json');

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  console.error(`POSTS.json could not be read from ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must hold a "posts" list of 1 to 4 addresses.');
  process.exit(1);
}

for (const item of posts) {
  if (
    typeof item !== 'string' ||
    !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/([A-Za-z0-9_]+\/status\/\d+|i\/web\/status\/\d+)\/?([?#].*)?$/.test(item)
  ) {
    console.error('POSTS.json holds an entry that is not an X post URL in /status/<id> form.');
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  writeFileSync(targetPath, raw);
} catch (err) {
  console.error(`POSTS.json could not be written to ${targetPath}: ${(err as Error).message}`);
  process.exit(1);
}
