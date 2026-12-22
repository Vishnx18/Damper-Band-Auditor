# Damper Band Auditor

**Day 005 · Computational mechanics · Robust vibration screening**

[Open live study](https://damper-band-auditor.vercel.app/) · [Tested source](https://github.com/Vishnx18/Damper-Band-Auditor/commit/1511b0c20ee6e918baac08260a416fad8b49afa5) · [Chromium checks](https://github.com/Vishnx18/Damper-Band-Auditor/actions/runs/51150940835) · [Offline app](dist/index.html) · [Prior work](NOVELTY.md)

A machine support may be 25% stiffer or softer than nominal. Is checking both extremes enough to select a tuned mass damper? For this simulated catalogue, endpoints accept 29 cartridges. A continuous stiffness audit accepts just three.

The program finds the support stiffness that maximizes motion at each speed, isolates intervals where either displacement or absorber travel exceeds a limit, then ranks 36 cartridges by worst utilization. It returns the speed, stiffness, limiting channel and amplitude so a false pass can be replayed.

## Try it

At 540 RPM, the endpoint winner #20 exceeds the illustrated 2 mm primary limit. Change **Cartridge** to **Continuous winner**. Compare the two curves, then reduce stiffness uncertainty to zero. The curves coincide. Export the results to inspect every choice. All calculations run locally. This simulation cannot qualify hardware or set machine operating speeds.

![Computed envelope and missed speed interval in Chromium](assets/study.png)

## Reproduce

Use Node 24. The app has zero runtime packages. Run Python checks in a fresh Python 3.12 virtual environment.

```sh
npm ci --offline --ignore-scripts --no-audit
npm run build
npm test
node src/cli.js examples/study.json > result.json
node benchmarks/run.js
python -m pip install -r tests/requirements.txt playwright==1.62.0
OPENBLAS_NUM_THREADS=1 python tests/reference.py
python -m playwright install chromium
python tests/browser.py
```

## Ownership and evidence

Vishnu Karthick Pandian C · B.Tech Mechanical Engineering · Amrita Vishwa Vidyapeetham, Coimbatore. Owner-defined mission. AI-generated design, implementation, tests, experiments and documentation. Personal replication remains unconfirmed. The visual style and tooling follow [Day 004](https://github.com/Vishnx18/Truss-Load-Designer/tree/172139757f2dfc92e5669034ccaec426b7e8e2fc). The coupled vibration solver is standalone.

[Validation](VALIDATION.md) · [Benchmarks](BENCHMARKS.md)

[Report](docs/Report.md) · [Theory](THEORY.md) · [Architecture](ARCHITECTURE.md) · [Learning plan](LEARN.md) · [Interview](INTERVIEW.md) · [Changes](CHANGELOG.md)
