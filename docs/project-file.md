# The project file

`project.yaml` is the project brief and the central configuration for one generated website. It is not a technical file that has to be perfect before starting. It is a structured way to record the decisions that the initial flow will turn into prompts.

## Fill these first

1. `organization.name`
2. `organization.type`
3. `organization.description`
4. `brand.positioning`
5. `brand.tone`
6. `audience.primary`
7. `offers.items`
8. `ctas.primary`
9. `seo.primaryTopic`

The remaining fields can stay empty until the guided flow asks for them.

## Example

```yaml
organization:
  name: Example Studio
  type: it-consultant
  description: Independent IT architecture consulting for European SMEs.

brand:
  tone: [precise, calm, experienced]
  positioning: Senior architecture expertise without enterprise jargon.
  tagline: Klarheit für komplexe Systeme.

audience:
  primary: Owners and technology leads of small and medium-sized businesses.

offers:
  items:
    - name: Architecture review
      description: Independent review of an existing system landscape.

ctas:
  primary:
    type: contact
    label: Gespräch vereinbaren
    target: hello@example.com
```

The file stays with the website project. It can be changed later when the business changes its positioning, offers, visual direction or conversion goal.
