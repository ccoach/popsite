# Popsite add-ons

Add-ons extend the core without changing the engine. A CTA add-on should provide:

```text
addon-name/
├── schema.ts
├── component.astro
├── prompt.md
├── README.md
└── tests/
```

Initial examples will include generic contact, phone, booking and external-link CTAs. Provider-specific adapters such as Doctolib, Cal.com or Calendly belong here.
