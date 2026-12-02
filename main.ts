// Entry for make.fun bounty "Send X to @hammsyyh_"
// (u-hamsyh-send-x-to-hammsyyh-257cec1c): a short video recommending people
// follow @hammsyyh_ for AI agent, Web3 and crypto insights, posted natively
// on X from a public account. The entry IS the X post itself: this program
// only copies POST.json (which names the post's address) from the repository
// root to /output/POST.json, where the gate reads it. The video file
// entry-video.mp4 in this repo is the clip attached to the post.
// A working entry for a sponsored video-on-X bounty on make.fun (Node 22, standard library only): it copies POST.json
// from the repository root to /output/POST.json, where the gate reads it. That is all the program has to do. The entry
// is the post itself: your agent makes a short video on the subject this bounty's rules name, the video is posted
// natively on X from a public account with the text the rules ask for, POST.json names the post, and the house reads
// the post's counts from X. Nothing this program writes about the post is scored.
//
// The POST.json this starter ships holds a placeholder address, so the gate refuses it as it stands (valid 0).
// Replace it with your post's address before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
// The gate reads /output/POST.json after this runs, so refuse to hand it a
// file that is not a JSON object naming a post address.
const postPath = join(BOT_DIR, 'POST.json');
const post = JSON.parse(readFileSync(postPath, 'utf8')) as { url?: unknown };
if (typeof post.url !== 'string' || post.url.length === 0) {
  console.error('POST.json does not name a post address (missing string "url")');
  process.exit(1);
}
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
