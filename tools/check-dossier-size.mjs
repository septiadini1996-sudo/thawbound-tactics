// Check dossier text size against the 163840 byte cap.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

execFileSync('node', ['main.ts'], {
  cwd: new URL('..', import.meta.url).pathname,
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: '/tmp/thawbound-out' },
  stdio: 'inherit',
});
const dossier = JSON.parse(readFileSync('/tmp/thawbound-out/dossier.json', 'utf8'));
const textBytes = Buffer.byteLength(dossier.text, 'utf8');
console.log(`dossier text ${textBytes} bytes, cap 163840, margin ${163840 - textBytes}`);
if (textBytes > 163840) process.exitCode = 1;
