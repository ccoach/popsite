import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const projectFile = path.join(root, 'project.yaml');

const required = [
  ['organization.name', 'organization', 'name'],
  ['organization.type', 'organization', 'type'],
  ['organization.description', 'organization', 'description'],
  ['brand.positioning', 'brand', 'positioning'],
  ['audience.primary', 'audience', 'primary'],
  ['seo.primaryTopic', 'seo', 'primaryTopic'],
];

function valueLooksEmpty(source, section, field) {
  const sectionStart = source.search(new RegExp(`^${section}:\\s*$`, 'm'));
  if (sectionStart < 0) return true;
  const afterSection = source.slice(sectionStart);
  const sectionBody = afterSection.slice(afterSection.indexOf('\n') + 1);
  const nextSection = sectionBody.search(/^\w[\w-]*:\s*$/m);
  const sectionText = nextSection >= 0 ? sectionBody.slice(0, nextSection) : sectionBody;
  const fieldMatch = sectionText.match(new RegExp(`^  ${field}:\\s*(.*)$`, 'm'));
  if (!fieldMatch) return true;
  const value = fieldMatch[1].trim();
  return !value || /^['"]?['"]?$/.test(value) || value === '[]' || value === 'null';
}

const source = await readFile(projectFile, 'utf8');
const missing = required.filter(([, section, field]) => valueLooksEmpty(source, section, field)).map(([field]) => field);

console.log('Popsite Initial Flow');
console.log('====================');
console.log('');

if (missing.length > 0) {
  console.log('Der Projektbrief ist noch nicht vollständig.');
  console.log('Öffne project.yaml und ergänze diese Felder:');
  for (const field of missing) console.log(`  - ${field}`);
  console.log('');
  console.log('Danach erneut ausführen: npm run flow');
  process.exit(1);
}

const contextDir = path.join(root, 'context');
const generatedDir = path.join(root, 'prompts', 'generated');
await mkdir(contextDir, { recursive: true });
await mkdir(generatedDir, { recursive: true });

const contextFiles = {
  'business.md': '# Business context\n\nGenerated from project.yaml. Review before using it as a source for content generation.\n\n```yaml\n' + source + '\n```\n',
  'audience.md': '# Audience context\n\nReview the audience fields in project.yaml and add approved details here.\n',
  'brand.md': '# Brand context\n\nReview positioning, tone and tagline in project.yaml. Add approved wording here.\n',
  'offers.md': '# Offers context\n\nAdd the confirmed offers before generating pages.\n',
  'constraints.md': '# Project constraints\n\nRecord legal, privacy, accessibility and content constraints here.\n',
};

for (const [file, content] of Object.entries(contextFiles)) {
  const target = path.join(contextDir, file);
  if (!existsSync(target)) await writeFile(target, content, 'utf8');
}

for (const file of ['sitemap.md', 'mapping.md', 'page.md', 'batch.md', 'assets.md', 'quality.md']) {
  const sourcePrompt = path.join(root, 'prompts', 'core', file);
  const targetPrompt = path.join(generatedDir, file);
  if (!existsSync(targetPrompt)) {
    const content = await readFile(sourcePrompt, 'utf8');
    await writeFile(targetPrompt, `<!-- Generated from prompts/core/${file}. Edit this project copy as needed. -->\n\n${content}`, 'utf8');
  }
}

const mappings = {
  'sitemap.yaml': '# Default sitemap for a small business website. Review before publishing.\npages:\n  - id: home\n    path: /\n    type: home\n    status: required\n  - id: about\n    path: /about/\n    type: generic-page\n    status: required\n  - id: offers\n    path: /offers/\n    type: offers-index\n    status: required\n  - id: portfolio\n    path: /portfolio/\n    type: portfolio\n    status: required\n  - id: contact\n    path: /contact/\n    type: contact\n    status: required\n  - id: imprint\n    path: /impressum/\n    type: legal\n    status: required\n  - id: privacy\n    path: /datenschutz/\n    type: legal\n    status: required\n',
  'offers.yaml': '# Add one entry per confirmed offer. Set active: true to generate it.\nitems: []\n',
  'assets.yaml': '# Map image assets independently from page content.\nassets: []\n',
};
const mappingDir = path.join(root, 'mappings');
await mkdir(mappingDir, { recursive: true });
for (const [file, content] of Object.entries(mappings)) {
  const target = path.join(mappingDir, file);
  if (!existsSync(target) || (await readFile(target, 'utf8')).trim() === 'pages: []' || (await readFile(target, 'utf8')).trim() === 'items: []' || (await readFile(target, 'utf8')).trim() === 'assets: []') {
    await writeFile(target, content, 'utf8');
  }
}

console.log('[1/6] Projektbrief geprüft');
console.log('[2/6] Kontextdateien erzeugt: context/');
console.log('[3/6] Mapping-Dateien vorbereitet: mappings/');
console.log('[4/6] Projektprompts erzeugt: prompts/generated/');
console.log('[5/6] Nächster Review: mappings/sitemap.yaml und mappings/offers.yaml');
console.log('[6/6] Danach erneut ausführen: npm run flow');
