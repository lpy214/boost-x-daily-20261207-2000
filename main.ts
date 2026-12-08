// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261207-2000). It runs on Node 22 with the standard library
// only, takes no network and reads no secrets.
//
// What it does: copy POSTS.json from the repository root into the output
// directory, then exit 0. The posts themselves are the entry: up to 4 posts
// of your own on X, each quoting or directly replying to a different one of
// make.fun's newest posts on x.com/makefunai, all from one public account,
// with make.fun or @makefunai and your play code in each one's own words.
// The house reads POSTS.json from the repository and the posts' reposts,
// quotes and likes from X, so nothing this program writes is scored.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Inside the grader these are /bot and /output; the environment variables
// let the same file run from a checkout on your own machine.
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
  // Read the copy back and fail loudly if it is not byte-for-byte the
  // source: a truncated or stale hand-in would otherwise look like a
  // successful run.
  const source = readFileSync(join(botDir, 'POSTS.json'));
  const handedIn = readFileSync(join(outputDir, 'POSTS.json'));
  if (!source.equals(handedIn)) {
    throw new Error('handed-in POSTS.json does not match the source byte for byte');
  }
} catch (error) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
