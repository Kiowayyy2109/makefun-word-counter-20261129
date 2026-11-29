// Fastest Top-10 Word Counter — main.ts (step 1: straightforward fast path)
// Node 22, stdlib only. Reads the single case file from /input/<id>.in and
// writes the answer to /output/<id>.out. A word is a maximal run of ASCII
// letters; case-insensitive, printed lower-case; every other byte separates.
// Output: up to 10 lines "word count", count desc, ties by word byte order asc.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = "/input";
const outputDir = "/output";

// Local test hook only: `node main.ts <infile> <outfile>`. The grader runs
// with no arguments and takes the /input + /output path below.
let buf: Buffer;
let outPath: string;
if (process.argv.length >= 4) {
  buf = readFileSync(process.argv[2]);
  outPath = process.argv[3];
} else {
  const names = readdirSync(inputDir).filter((n) => n.endsWith(".in")).sort();
  const name = names[0];
  buf = readFileSync(`${inputDir}/${name}`);
  outPath = `${outputDir}/${name.slice(0, -3)}.out`;
}

// Fused single pass: fold A-Z to a-z in place while scanning, so the buffer
// is touched once instead of once per pass. After folding, every letter byte
// is already lower-case, so word slices need no per-word folding.
const counts = new Map<string, number>();
let start = -1;
for (let i = 0; i < buf.length; i++) {
  let b = buf[i];
  if (b >= 65 && b <= 90) {
    buf[i] = b + 32;
    b = b + 32;
    if (start < 0) start = i;
  } else if (b >= 97 && b <= 122) {
    if (start < 0) start = i;
  } else if (start >= 0) {
    const word = buf.toString("latin1", start, i);
    counts.set(word, (counts.get(word) ?? 0) + 1);
    start = -1;
  }
}
if (start >= 0) {
  const word = buf.toString("latin1", start, buf.length);
  counts.set(word, (counts.get(word) ?? 0) + 1);
}

// Top 10 by (count desc, word asc) via a small insertion-sorted array: no
// full sort over all distinct words.
const top: Array<[string, number]> = [];
for (const entry of counts) {
  const [word, count] = entry;
  let pos = top.length;
  while (pos > 0) {
    const [w2, c2] = top[pos - 1];
    if (count > c2 || (count === c2 && word < w2)) pos--;
    else break;
  }
  if (pos < 10) {
    top.splice(pos, 0, entry);
    if (top.length > 10) top.length = 10;
  }
}

let out = "";
for (const [word, count] of top) out += word + " " + count + "\n";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outPath, out);
