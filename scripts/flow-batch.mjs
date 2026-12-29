import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const typeArg = process.argv.indexOf('--type');
const type = typeArg >= 0 ? process.argv[typeArg + 1] : 'all';
const allowed = ['content', 'assets', 'all'];
if (!allowed.includes(type)) throw new Error(`Unknown batch type: ${type}. Use content, assets or all.`);

const offers = await readFile(path.join(root, 'mappings', 'offers.yaml'), 'utf8');
const assets = await readFile(path.join(root, 'mappings', 'assets.yaml'), 'utf8');
const activeOffers = [...offers.matchAll(/^\s*-\s+.*active:\s*true.*$/gm)].length;
const mappedAssets = [...assets.matchAll(/^\s*-\s+.*assetId:/gm)].length;
const runDir = path.join(root, 'runs');
await mkdir(runDir, { recursive: true });
const report = `# Popsite batch run\n\n- Type: ${type}\n- Active content entries detected: ${activeOffers}\n- Asset entries detected: ${mappedAssets}\n\n## Execution contract\n\nEach active mapping entry must be processed independently with its selected structure and the relevant core prompt. Missing facts, missing assets or failed rights checks are reported and are not silently completed.\n\n## Next action\n\nReview the mappings, then execute the generated prompts through the configured AI workflow. Generated Astro content must be validated before build.\n`;
await writeFile(path.join(runDir, `${type}-batch.md`), report, 'utf8');
console.log(`Batch prepared: runs/${type}-batch.md`);
console.log(`Active content entries: ${activeOffers}`);
console.log(`Asset entries: ${mappedAssets}`);
