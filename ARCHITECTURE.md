# Architecture

~~~mermaid
flowchart TD
  A[Study limits and catalogue] --> B[Complex response reduction]
  B --> C[Continuous projection]
  B --> D[Endpoint selection]
  C --> E[Polynomial partition]
  D --> E
  E --> F[Stationary points]
  E --> G[Threshold crossings]
  F --> H[Rank and replay]
  G --> H
  H --> I[SVG and JSON export]
  H --> J[CLI result]
  J --> K[Independent comparison]
  A --> K
~~~

The browser and CLI share [audit.js](src/audit.js). The evaluator returns RPM, support multiplier, peak amplitudes in mm, governing channel and dimensionless use. The interval routine returns a peak witness, RPM pairs and total width. The study ranks all designs under each assumption, using first catalogue index on exact ties. A least-bad design may still violate the limits.

[Input](examples/study.json) accepts spread 0–0.4, forceN 1–500, primaryMM 0.1–20 and strokeMM 0.1–50. CLI failures write a JSON error to stderr and exit nonzero. Catalogue IDs are zero based in tuning-major order. The UI exposes a narrower range. Its 0.25 RPM plotting grid includes the computed peak. The cursor evaluates the actual model.

[Build](scripts/build.js) embeds the trusted fixture, styles and modules in a static page. Serve dist as the root. No network or secret is required. The portfolio stores a separate synthetic result and benchmark record. Browser exports remain local.
