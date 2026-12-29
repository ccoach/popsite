# Initial flow

The first prototype creates an independent project from the Popsite template:

```bash
npm run create -- --name my-consultant-site --profile consultant --target ../my-consultant-site
```

The command copies the Astro app, schemas, prompts, add-ons and a local snapshot of the selected profile. It also creates the project directories for content, assets, prompts and deployment.

The generated project is intentionally independent. Later work will add the guided questions and prompt generation without turning the project into a dependency on the Popsite repository.
