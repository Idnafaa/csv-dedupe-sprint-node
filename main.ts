// Writes entry.txt: the judged main.mjs program (kept under the
// 1000-character gate). The program itself is the entry; this file
// only hands it to the harness.
import { writeFileSync, mkdirSync } from 'node:fs';

const program = `// main.mjs - remove exact duplicate CSV data rows, first occurrence wins.
// Whole-line comparison: quoted fields and embedded commas pass through
// byte-for-byte, no field parsing needed. latin1 keeps every byte exact.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const name = readdirSync('/input').find((n) => n.endsWith('.in'));
const lines = readFileSync('/input/' + name, 'latin1').split('\\n');
if (lines.at(-1) === '') lines.pop(); // ignore a single trailing empty line

const seen = new Set();
const out = lines.length ? [lines[0]] : []; // header once, unchanged
for (let i = 1; i < lines.length; i++) {
  const before = seen.size;
  seen.add(lines[i]); // one hash lookup: size grows only for a new row
  if (seen.size > before) out.push(lines[i]); // first occurrence, in order
}
const body = out.length ? out.join('\\n') + '\\n' : '';
writeFileSync('/output/' + name.replace(/\\.in$/, '.out'), body, 'latin1');
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
