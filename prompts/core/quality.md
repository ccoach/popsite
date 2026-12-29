# Core prompt: quality gate

Check every generated project before build:

- required project data is present;
- sitemap paths are unique;
- mapped entries have stable slugs;
- content matches its selected structure;
- links reference confirmed project entries;
- asset paths match local files or explicit placeholders;
- alt text describes the visible image;
- no private data or secrets were generated;
- metadata is present and not keyword-stuffed;
- CTA target and label are consistent;
- legal pages are present as configured;
- the Astro content schema validates;
- the static build succeeds.

Report failures with the file, field and reason. Do not repair missing facts by guessing.
