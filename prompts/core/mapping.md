# Core prompt: offer and content mapping

Turn confirmed offers, services, products or practice areas into a controlled mapping for batch generation.

Each active entry contains:

- `category`
- `title`
- `slug`
- `type`
- `structure`
- `active`
- optional `imageAsset`

The mapping is the editorial control file. It can change without changing the master prompt.

Rules:

- Only active entries are generated.
- The slug is the stable output identity.
- The selected structure controls page sections.
- Do not invent offers or related entries.
- An individual failure must not stop the rest of the batch.
