# Cyber Risk Command Center

An explainable enterprise command center for cyber risk posture, control evidence, remediation accountability, and executive decision-making.

[Open the live reference implementation](https://cyber-risk-command-center.uthamkumar.info)

![Cyber Risk Command Center social preview](public/og.png)

## Leadership positioning

This project is designed for senior and principal technology program, engineering delivery, cyber risk, security governance, and transformation leaders. It demonstrates how cyber telemetry can be translated into executive operating decisions without exposing private company data.

This is a public reference implementation based on enterprise cyber operating-model patterns. All organizations, systems, vendors, people, findings, risks, metrics, and dates are fictional and synthetic.

## V1 capabilities

- Executive cyber risk posture
- Cyber risk portfolio with material-risk drilldown
- Explainable Cyber Confidence methodology
- Control lifecycle across identify, protect, detect, respond, and recover
- Control evidence and exception intelligence
- Crown-jewel, exposure, identity, remediation, supplier, and resilience signals
- Six-week exposure and remediation trend
- No-key deterministic executive cyber brief

## Explainable confidence

The weighted base score combines asset exposure, control effectiveness, remediation velocity, identity and access, third-party risk, and resilience. Hard governance rules then apply conservative caps or penalties when evidence shows a non-negotiable risk condition. The interface exposes the base logic, activated rules, top drivers, evidence confidence, and recommended action.

See [the full methodology](docs/METHODOLOGY.md).

## Architecture

The V1 application is intentionally self-contained: Next.js and React, versioned synthetic TypeScript data, deterministic scoring, and a local brief generator. It needs no backend, database, API key, or private data. The same source can deploy to Vercel and sit under the future `engineering-intelligence-lab` umbrella.

See [the architecture](docs/ARCHITECTURE.md) and [data model](docs/DATA_MODEL.md).

## Documentation

- [Product charter](docs/PRODUCT_CHARTER.md)
- [Methodology](docs/METHODOLOGY.md)
- [Data model](docs/DATA_MODEL.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)

## Versioning

The project follows semantic versioning. V1 begins at `v0.1.0`; milestones are recorded in the roadmap and changelog so the repository can evolve independently under the future `engineering-intelligence-lab` umbrella.

## Local development

Requires Node.js 22 and pnpm 10.

```bash
pnpm install
pnpm dev
```

Run the full quality gate with:

```bash
pnpm check
```

## License

MIT. See [LICENSE](LICENSE).
