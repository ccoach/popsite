import { cp, mkdir, readdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

function parseArgs(argv) {
  const args = {};
  const positional = [];
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (!value.startsWith('--')) {
      positional.push(value);
      continue;
    }
    const key = value.slice(2);
    args[key] = argv[index + 1]?.startsWith('--') ? true : argv[++index];
  }
  if (!args.name && positional[0]) args.name = positional[0];
  if (!args.profile && positional[1]) args.profile = positional[1];
  if (!args.target && positional[2]) args.target = positional[2];
  if (positional.includes('--force') || positional[3] === 'force') args.force = true;
  return args;
}

function usage() {
  console.log(`Usage:
  npm run create -- --name my-website --profile generic-business --target ../my-website

Options:
  --name       Project name used in project.yaml and README
  --profile    Core profile to copy locally (default: generic-business)
  --target     Destination folder (default: ../<name>)
  --force      Allow an existing non-empty destination folder`);
}

const args = parseArgs(process.argv.slice(2));
if (args.help || !args.name) {
  usage();
  process.exit(args.help ? 0 : 1);
}

const name = String(args.name);
const profile = String(args.profile || 'generic-business');
const target = path.resolve(root, String(args.target || `../${name}`));
const profileSource = path.join(root, 'profiles', profile);

if (!existsSync(profileSource)) {
  throw new Error(`Unknown profile: ${profile}. Expected a folder in profiles/.`);
}

if (existsSync(target)) {
  const entries = await readdir(target);
  if (entries.length > 0 && !args.force) {
    throw new Error(`Target exists and is not empty: ${target}. Use another target or --force.`);
  }
}

await mkdir(target, { recursive: true });
for (const directory of ['app', 'addons', 'prompts', 'schemas', 'mappings']) {
  await cp(path.join(root, directory), path.join(target, directory), { recursive: true });
}
await mkdir(path.join(target, 'scripts'), { recursive: true });
for (const file of ['flow.mjs', 'flow-dispatch.mjs', 'flow-batch.mjs', 'flow-validate.mjs', 'flow-build.mjs']) {
  await cp(path.join(root, 'scripts', file), path.join(target, 'scripts', file));
}
await cp(profileSource, path.join(target, 'profile'), { recursive: true });

const project = `# Popsite project brief
#
# Fill in the sections marked REQUIRED before running the guided flow.
# Leave optional fields empty if they do not apply. Text can be written in
# your own words; it will later be turned into focused prompts.

project:
  # REQUIRED: technical project name, lowercase and without spaces.
  # Example: my-consultant-site
  name: ${JSON.stringify(name)}

  # PROFILE: copied from Popsite. Change only if you intentionally choose
  # another starting point.
  profile: ${profile}
  profileVersion: 0.1.0
  mode: initial

  # REQUIRED: primary language and country of the website.
  locale: de-DE
  country: DE

  # The initial version supports one project language. All generated page
  # names, prompts and content use this locale.
  language: de

organization:
  # REQUIRED: the public name visitors should see.
  # Example: Example Studio
  name: ''

  # REQUIRED: what kind of organization is this?
  # Example: it-consultant, architecture-studio, law-office, local-business
  type: ''

  # OPTIONAL: legal name, if different from the public brand name.
  legalName: ''

  # REQUIRED: one or two plain-language sentences about the business.
  # Example: Independent IT architecture consulting for European SMEs.
  description: ''

brand:
  # REQUIRED: the impression the website should create.
  # Example: precise, calm, experienced, approachable
  tone: []

  # REQUIRED: how should the business be positioned?
  # Example: Senior architecture expertise without enterprise jargon.
  positioning: ''

  # OPTIONAL: working claim or tagline.
  tagline: ''

location:
  # REQUIRED for local businesses; otherwise leave city empty.
  city: ''
  region: ''
  country: DE
  # OPTIONAL: true if the website should actively target local searches.
  localSeo: true

audience:
  # REQUIRED: who should contact or hire this business?
  primary: ''
  # OPTIONAL: further audiences or decision-makers.
  secondary: []

offers:
  # REQUIRED: list the main services, products or areas of work.
  # Example:
  # - name: IT architecture review
  #   description: Independent review of an existing system landscape.
  items: []

assets:
  # OPTIONAL: describe available images, logo files or visual references.
  # Actual files belong in the assets/ folder.
  imageDirection: ''
  hasLogo: false

ctas:
  # REQUIRED: the main action a visitor should take.
  # Default: normal email contact. Supported types: contact, phone, booking, external.
  primary:
    type: contact
    channel: email
    label: 'Gespräch vereinbaren'
    # Replace this example address with the real destination email address.
    target: 'kontakt@example.com'
  # OPTIONAL: add a secondary action when needed.
  secondary: null

seo:
  # REQUIRED: the main search phrase or audience description.
  primaryTopic: ''
  # OPTIONAL: locations or additional search phrases.
  topics: []

deployment:
  # PREVIEW: where to review the generated website first.
  preview: netlify
  # PRODUCTION: final hosting target. This does not deploy anything yet.
  production: static
  # METHOD: how a later GitHub Action should publish the built dist/ folder.
  method: github-actions
`;

await mkdir(path.join(target, 'content'), { recursive: true });
await mkdir(path.join(target, 'assets'), { recursive: true });
await mkdir(path.join(target, 'deployment'), { recursive: true });
await mkdir(path.join(target, 'prompts', 'generated'), { recursive: true });
await writeFile(path.join(target, 'project.yaml'), project, 'utf8');
await writeFile(path.join(target, 'content', '.gitkeep'), '', 'utf8');
await writeFile(path.join(target, 'assets', '.gitkeep'), '', 'utf8');
await writeFile(path.join(target, 'deployment', '.gitkeep'), '', 'utf8');
await writeFile(
  path.join(target, 'package.json'),
  JSON.stringify({
    name,
    private: true,
    type: 'module',
    scripts: { flow: 'node scripts/flow-dispatch.mjs' },
  }, null, 2) + '\n',
  'utf8',
);
await writeFile(
  path.join(target, 'README.md'),
  `# ${name}

Dieses Projekt wurde aus Popsite erzeugt. Popsite ist die Factory; dieses Repository ist die eigenständige Website.

Profil-Snapshot: \`${profile}\`

## Jetzt anfangen: Initialmodus

Arbeite die Schritte in dieser Reihenfolge ab. Du musst nicht raten, was „Initial brief ausfüllen“ bedeutet: In Schritt 1 werden die konkreten Felder genannt.

### 1. Projektbrief ausfüllen

Öffne im Projektverzeichnis:

\`project.yaml\`

Fülle zuerst nur diese Abschnitte aus:

| Abschnitt | Was du einträgst | Beispiel |
| --- | --- | --- |
| \`organization.name\` | Öffentlicher Name des Unternehmens | Example Studio |
| \`organization.type\` | Art des Unternehmens | it-consultant |
| \`organization.description\` | Ein bis zwei Sätze über das Angebot | IT-Architekturberatung für KMU |
| \`brand.positioning\` | Warum soll man dieses Unternehmen wählen? | Senior-Expertise ohne Konzernsprache |
| \`brand.tone\` | Drei bis fünf gewünschte Eigenschaften | präzise, ruhig, erfahren |
| \`audience.primary\` | Wer soll die Website kontaktieren? | Geschäftsführungen mittelständischer Unternehmen |
| \`offers.items\` | Die wichtigsten Leistungen | Name und kurze Beschreibung jeder Leistung |
| \`ctas.primary.target\` | E-Mail, Telefonnummer oder URL der Hauptaktion | hello@example.com |
| \`seo.primaryTopic\` | Hauptthema, nach dem Kunden suchen | IT-Architekturberatung Berlin |

Die Kommentare in \`project.yaml\` erklären jedes Feld. Nicht benötigte optionale Felder dürfen leer bleiben.

### 2. Brief prüfen

Kontrolliere, ob die Datei diese Fragen beantwortet:

- Wer bietet etwas an?
- Was wird angeboten?
- Für wen ist es gedacht?
- Warum ist dieses Angebot besonders?
- Welche Handlung soll ein Besucher ausführen?
- Unter welchem Thema soll die Website gefunden werden?

Wenn eine Antwort fehlt, ergänze sie in \`project.yaml\`. Noch keine Website-Dateien bearbeiten.

### 3. Initial Flow ausführen

Wenn die Pflichtfelder ausgefüllt sind, starte im Projektverzeichnis:

\`\`\`bash
npm run flow
\`\`\`

Der Flow prüft den Brief und erzeugt die ersten Ergebnisse unter \`context/\`, \`mappings/\` und \`prompts/generated/\`:

\`brand.md\` - Markenpositionierung und Tonalität
\`sitemap.md\` - Seitenstruktur und Navigation
\`offers.md\` - Seiten für Leistungen oder Angebote
\`seo.md\` - Seitentitel, Beschreibungen und Suchintentionen
\`images.md\` - benötigte Bilder und Zuordnung zu Seiten
\`ctas.md\` - Haupt- und Nebenaktionen

Der Flow überschreibt vorhandene, bearbeitete Dateien nicht blind. Prüfe die erzeugten Dateien und führe danach \`npm run flow\` erneut aus.

### 4. Inhalte und Assets ergänzen

Lege die redaktionellen Inhalte unter \`content/\` und die eigenen Dateien unter \`assets/\` ab.

Ordne jedes Bild einer Seite oder Leistung zu. Beispiel:

\`assets/consulting-architecture.webp\` → Angebot „Architecture Review“

Keine vertraulichen Kundendaten, Zugangsdaten oder ungeklärten Bilder in das Repository legen.

### 5. Lokale Website starten

\`\`\`bash
cd app
npm install
npm run dev
\`\`\`

Öffne die von Astro angezeigte lokale Adresse. Prüfe zuerst Navigation, mobile Darstellung und Lesbarkeit.

### 6. Website bauen

\`\`\`bash
npm run build
\`\`\`

Der statische Output liegt danach unter \`app/dist/\`. Ein erfolgreicher Build bedeutet nur, dass die Website technisch gebaut werden kann; Inhalte und Layout müssen trotzdem geprüft werden.

### 7. Preview und Deployment konfigurieren

Lege im Projekt unter \`deployment/\` fest, wohin die Website zunächst als Preview und später produktiv deployt wird. Die Website soll immer als statischer \`dist/\`-Ordner auslieferbar bleiben.

## Der Flow-Lebenszyklus

Alle wichtigen Arbeitsschritte laufen über denselben Einstiegspunkt:

\`\`\`bash
npm run flow
\`\`\`

Ohne Zusatz wird der komplette Lebenszyklus ausgeführt. Er bricht sofort ab, wenn eine Vorbedingung nicht erfüllt ist.

Einzelne Phasen können separat aufgerufen werden:

\`\`\`bash
npm run flow -- brief
npm run flow -- context
npm run flow -- prompts
npm run flow -- batch
npm run flow -- batch --type content
npm run flow -- batch --type assets
npm run flow -- validate
npm run flow -- build
\`\`\`

### Phase 1: brief

Prüft, ob die Pflichtangaben in \`project.yaml\` vorhanden sind. Fehlt eine Angabe, stoppt der Flow und nennt das konkrete Feld.

### Phase 2: context

Erzeugt oder ergänzt die Kontextdateien unter \`context/\`. Dort werden bestätigte Informationen zu Unternehmen, Zielgruppe, Marke, Angeboten und Einschränkungen gesammelt.

### Phase 3: prompts

Kopiert die passenden Core-Prompts nach \`prompts/generated/\`. Diese Projektkopien dürfen angepasst werden, ohne den Popsite-Core zu verändern.

### Phase 4: batch

Bereitet einen konkreten Batch-Lauf vor. Standardmäßig gilt:

\`\`\`bash
npm run flow -- batch --type all
\`\`\`

Alternativ können Content- und Asset-Batches getrennt vorbereitet werden. Der Laufbericht liegt unter \`runs/\`.

### Phase 5: validate

Prüft Projektdateien, Pflichtseiten, CTA-Ziele, Mappings, Slugs, Assets und vorbereitete Inhalte. Ein Projekt gilt erst als bereit, wenn diese Phase erfolgreich endet.

### Phase 6: build

Führt den Astro-Build aus und erzeugt den statischen Output unter \`app/dist/\`.

Die Reihenfolge des vollständigen Flows ist:

\`\`\`text
brief → context → prompts → batch → validate → build
\`\`\`

Wenn eine Phase fehlschlägt, korrigiere die genannte Datei und starte \`npm run flow\` erneut. Bereits vorhandene bearbeitete Dateien werden nicht blind überschrieben.

## Später: Redaktionsmodus

Diese Änderungen betreffen nur Inhalte:

- Texte
- Angebote
- FAQs
- Teamdaten
- Bilder
- Adresse
- SEO-Felder
- CTA-Texte

Sie werden später über Decap CMS oder direkt über die Projektdateien gepflegt.

## Später: Systemmodus

Diese Änderungen betreffen die technische Factory:

- neue Komponenten
- neue Profile
- neue CTA-Add-ons
- neue Schemas
- Design-System und Tokens
- Deployment-Adapter

Systemänderungen gehören zunächst in das zentrale Popsite-Repository, nicht in dieses Website-Projekt.
`,
  'utf8',
);

console.log(`Created ${name} at ${target}`);
console.log(`Profile snapshot: ${profile}`);
console.log('Next: cd into the new project and review project.yaml.');
