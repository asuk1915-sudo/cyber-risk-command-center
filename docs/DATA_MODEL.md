# Data Model

V1 uses versioned synthetic TypeScript data.

## CyberRisk

Each risk record includes:

- `id`, `name`, `portfolio`, `owner`, and `system`
- `stage`: identify, protect, detect, respond, or recover
- `riskTier`: low, moderate, high, or critical
- dimension metrics for Cyber Confidence
- materiality signals: crown-jewel flag, internet exposure, material finding, overdue criticals, privileged-access gap, and recovery proof
- policy exceptions, next gate, and target date

## Derived fields

The application derives base confidence, final confidence, status, active rules, top drivers, recommended actions, portfolio averages, and executive brief text.

No private data, external API, or persistence is required for V1.
