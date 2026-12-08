import { mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import { join } from 'node:path';

const line = "SOL bottoms at $55.00 in the next 24 hours: a pre-Fed flush breaks $59 support, then dip-buyers front-run Wednesday's decision and reload at the round number.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? 'output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');

// Read-back validation:
const written = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (written.length === 0 || written !== line) {
  throw new Error('entry.txt does not match the expected line');
}
