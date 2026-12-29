# Core prompt: sitemap

Create a sitemap from the approved project context and selected profile.

Rules:

- Use only confirmed business areas and offers.
- Keep required core pages separate from profile-specific additions.
- Do not create pages only to increase SEO coverage.
- Mark every page as `required`, `optional` or `generated-from-mapping`.
- Preserve stable slugs once a project is in production.

Write `mappings/sitemap.yaml` with page IDs, paths, page types, source context and status.
