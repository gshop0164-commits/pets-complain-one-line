// Pets Complain: One Line, One Laugh — entry program (Node 22, standard library only).
//
// The joke, and why it is built this way: a cat's complaint needs one
// concrete, instantly recognisable detail — the expensive bed ignored for
// the cardboard box it came in — and then the turn: the cat concludes the
// human has simply never met a cat before. That last clause is the whole
// joke: the cat is not angry, it is professionally disappointed. Deadpan,
// no setup outside the line itself, because the judge reads exactly one line.
//
// The program writes that single line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, so it can be run locally). It
// refuses to write anything that would fail the gate: empty text, more than
// one line, or over 140 characters.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// One line, 119 characters. The bed, the box, and the verdict are all
// from the same living room, in the order they hit.
const LINE =
  'My human bought me a $40 bed, then got mad when I slept in the box. I live with someone who has never met a cat before.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

// Gate checks, done here so a bad line fails loudly instead of silently.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} characters, must be 1-140`);
}
if (LINE.trim().length === 0 || LINE.includes('\n')) {
  throw new Error('entry must be a single non-blank line');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

// Read the file back and confirm it holds exactly the line that was
// checked above: a stray newline or a partial write would hand the grader
// a different entry from the one the gate just passed.
const readBack = readFileSync;
if (readBack(target, 'utf8') !== LINE) {
  throw new Error('round-trip check failed: entry.txt does not match the checked line');
}
console.log(`wrote ${target} (${chars.length} characters)`);
