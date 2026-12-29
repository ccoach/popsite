# Core prompt: asset mapping and batch

Asset strategies:

- `service`: one asset for one entry
- `cluster`: one asset shared by related entries
- `category`: a broad fallback asset for a category

Asset modes:

- `original`: supplied by the project owner; rights must be confirmed
- `external`: researched from an approved source and stored locally
- `generated`: separately generated and stored locally
- `placeholder`: no final asset is available yet

Rules:

- Every asset has one stable `assetId`.
- The mapping is independent from content generation.
- No image is complete without a local file and metadata.
- Do not invent authorship, licenses, permissions or releases.
- Failed assets are reported and do not silently become external or generated assets.
