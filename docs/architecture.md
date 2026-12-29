# Architecture

Popsite has two operating modes.

The initial production pipeline is deliberately separate from both modes:

```text
project.yaml
  -> context
  -> sitemap mapping
  -> offer/content mapping
  -> structure prompt
  -> page master prompt
  -> batch generation
  -> asset batch
  -> quality gate
  -> Astro collections
  -> build and deployment
```

The prompts are durable project artifacts. They can be reviewed, changed and run again without losing the original decisions.

## Initial launch

The guided launcher collects a brief and writes a local project profile. The profile is a snapshot of the selected core profile and can be changed without modifying the upstream core.

## Ongoing maintenance

Editorial changes update project data and content. System changes update the factory itself, a profile, an add-on or a deployment adapter.

The static output remains the stable boundary: any host that can serve the generated `dist/` directory can be used.
