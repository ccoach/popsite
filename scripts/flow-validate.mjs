import { readFile, access } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const failures = [];
const requiredFiles = ['project.yaml', 'mappings/sitemap.yaml', 'mappings/offers.yaml', 'mappings/assets.yaml'];
for (const file of requiredFiles) {
  try { await access(path.join(root, file)); } catch { failures.push(`missing file: ${file}`); }
}
const project = await readFile(path.join(root, 'project.yaml'), 'utf8');
if (/\btarget:\s*['"]?['"]?\s*$/m.test(project)) failures.push('primary CTA has no target');
if (/\bprimaryTopic:\s*['"]?['"]?\s*$/m.test(project)) failures.push('SEO primaryTopic is empty');
if (!/^\s*language:\s*[a-z]{2}\s*$/m.test(project)) failures.push('project language is missing');
const sitemap = await readFile(path.join(root, 'mappings/sitemap.yaml'), 'utf8');
for (const page of ['home', 'about', 'offers', 'portfolio', 'contact', 'imprint', 'privacy']) {
  if (!sitemap.includes(`id: ${page}`)) failures.push(`sitemap has no ${page} page`);
}
if (failures.length) {
  console.error('Validation failed:');
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}
console.log('Validation passed: project files and required mappings are present.');
