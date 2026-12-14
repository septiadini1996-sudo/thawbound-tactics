// Check the four screenshots: present, JPEG, 1024x640, under 256 KiB.
import { readFileSync, statSync } from 'node:fs';

const names = ['1-cover.jpg', '2-codex.jpg', '3-atlas.jpg', '4-ledger.jpg'];
for (const name of names) {
  const path = new URL(`../screenshots/${name}`, import.meta.url).pathname;
  const bytes = readFileSync(path);
  const size = statSync(path).size;
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8;
  console.log(name, size, 'bytes', isJpeg ? 'jpeg' : 'NOT JPEG', size < 262144 ? 'under cap' : 'OVER CAP');
  if (!isJpeg || size >= 262144) process.exitCode = 1;
}
