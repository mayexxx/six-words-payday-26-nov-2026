import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = fileURLToPath(new URL('.', import.meta.url));
const text = 'First paycheck arrived; immediately bought RAM.';
if (text !== text.trim() || text.split(/\s+/u).length !== 6 || [...text].length > 60 || /[\r\n]/u.test(text)) {
  throw new Error('Entry does not meet the text gate');
}
const expected = Buffer.from(`${text}\n`, 'utf8');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputPath = resolve(scriptDir, outputDir, 'entry.txt');
await mkdir(resolve(scriptDir, outputDir), { recursive: true });
await writeFile(outputPath, expected);
if (!expected.equals(await readFile(outputPath))) {
  throw new Error('Entry verification failed');
}
