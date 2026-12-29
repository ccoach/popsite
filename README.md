# Popsite

Popsite is an open-source, prompt-driven workflow for creating fast, maintainable websites for small businesses.

> From a clear brief to a complete web presence.

Popsite is a template and a method. A website created from Popsite becomes its own project and can live in its own GitHub repository.

## Start here

There are three ways to work with Popsite:

| Mode | Purpose | Typical changes |
| --- | --- | --- |
| **Initial** | Create and shape a new website project | brief, brand, sitemap, content, SEO, design, CTAs |
| **Editorial** | Update an existing website without changing its system | copy, images, offers, FAQs, team, address, SEO fields |
| **System** | Change how websites are built | components, profiles, add-ons, schemas, deployments |

If you are creating a website for the first time, use **Initial mode** below.

## The Popsite model

```text
popsite repository
    │
    │ create from template or npm run create
    ▼
independent website repository
    │
    ├── project.yaml       project decisions and settings
    ├── profile/           local snapshot of the selected profile
    ├── prompts/           durable prompts and generated prompts
    ├── content/           editorial content
    ├── assets/            project images and other assets
    ├── app/               Astro site
    └── deployment/        provider-specific deployment files
```

The Popsite repository is the factory. The generated repository is the actual website. Work on the website in the generated repository, not in Popsite.

## Initial mode: create a website project

### Option A: GitHub template

1. Open the Popsite repository on GitHub.
2. Select **Use this template**.
3. Select **Create a new repository**.
4. Choose a new repository name, for example `my-consultant-site`.
5. Clone the new repository locally.
6. Continue with [Prepare the local project](#prepare-the-local-project).

The new repository starts independently from the template. It does not become a fork and does not receive later Popsite changes automatically.

### Option B: create locally from a Popsite checkout

From the local Popsite repository:

```bash
npm run create -- --name my-consultant-site --profile consultant --target ../my-consultant-site
```

Available example profiles:

```text
generic-business
consultant
```

The command copies the Astro app, schemas, prompts, add-ons and a local snapshot of the selected profile. It also creates the folders for content, assets and deployment.

Before generating content, open `project.yaml`. It is the project brief: describe the business, audience, positioning, main offers, desired action and SEO topic in your own words. Start with the fields marked `REQUIRED`; the comments in the file explain what belongs in each field. See [docs/project-file.md](docs/project-file.md) for a filled example.

### Prepare the local project

Move into the generated project:

```bash
cd ../my-consultant-site
cd app
npm install
npm run dev
```

Open the local address shown by Astro in the terminal. The current prototype contains a minimal Popsite landing page. The guided question flow and content generation are the next development steps.

## Initial mode: guided project setup

The intended initial flow is:

```text
1. Select or compose a profile
2. Describe the business
3. Define the audience
4. Define positioning and tone
5. Define offers or services
6. Review the sitemap
7. Define SEO direction
8. Map images and other assets
9. Select CTA types and providers
10. Select a design direction
11. Generate and review prompts
12. Generate content
13. Build and preview the Astro site
14. Configure deployment
```

The executable lifecycle is:

```bash
npm run flow
```

It runs `brief → context → prompts → batch → validate → build` and stops at the first failed phase. Individual phases can be run with `npm run flow -- brief`, `npm run flow -- batch --type content`, `npm run flow -- validate` or `npm run flow -- build`.

The result of each step should remain available in the project. The project is not just the generated website; it is also the editable record of the decisions that produced it.

## Editorial mode: maintain content

Editorial changes affect website content, not the factory system.

Examples:

```text
- change a headline
- add a new offer
- replace an image
- update an address
- edit an FAQ
- update team information
- change an SEO title
- update the primary CTA label
```

In the current prototype, these changes are made in the generated project files. Decap CMS is planned as an optional later layer for users who should edit content through a browser without touching the repository.

## System mode: change the website system

System changes affect how websites are generated or deployed.

Examples:

```text
- add a reusable page component
- change the design token system
- add a new profile
- add a CTA adapter
- change the content schema
- add a deployment adapter
- improve accessibility or SEO defaults
```

System work belongs in the Popsite repository first. It can later be copied into new projects or deliberately synchronized into existing ones.

## Profiles

Profiles are versioned starting points for the initial flow. They contain reusable structure, questions, recommended pages, content collections and CTA suggestions. They do not contain a finished client's private content.

Current profiles:

```text
profiles/generic-business/
profiles/consultant/
```

When a project is created, the selected profile is copied locally:

```text
my-consultant-site/profile/profile.yaml
```

This local snapshot can be adapted without changing the public Popsite profile.

## CTAs and add-ons

The core supports generic CTA types such as:

```text
contact
phone
booking
download
external
```

Provider-specific integrations belong in add-ons, for example `cta-doctolib`, `cta-cal-com`, `cta-calendly` and `cta-contact-form`.

Doctolib is therefore a medical booking add-on, not a medical assumption in the core.

## Deployment

The generated project should produce a normal static `dist/` directory. This keeps hosting independent from Popsite.

Planned deployment paths include Netlify preview, GitHub Pages, Cloudflare Pages, Hetzner via GitHub Actions, IONOS via GitHub Actions or static upload, and generic static hosting.

The first deployment target should be a preview deployment. Production deployment should be configured separately in the generated project.

## Development in this repository

This repository is currently on an early `wip` branch. Do not treat it as a finished CLI yet.

From the repository root, test the project generator:

```bash
npm run create -- --name test-site --profile generic-business --target ../test-site
```

## Repository structure

```text
popsite/
├── app/                 # Astro application and reusable UI
├── profiles/            # Versioned starting points for the initial flow
├── addons/              # Optional CTA and integration adapters
├── prompts/             # Prompt templates and generation workflow
├── schemas/             # Project, brand, content and deployment schemas
├── deployment/          # Provider-specific deployment examples
├── examples/            # Small, neutral example projects
└── docs/                # Architecture and contributor documentation
```

## Principles

- static by default
- portable output
- configuration before code changes
- content and system changes are separate
- accessible and privacy-conscious by default
- no mandatory SaaS platform
- European deployment and GDPR considerations are first-class concerns

## License

Popsite is released under the Apache License 2.0. See [LICENSE](LICENSE).

Brand names, logos, customer content and example assets are separate from the code license unless explicitly stated otherwise.
