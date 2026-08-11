# Cyber Confidence Methodology

Cyber Confidence is an explainable score for leadership review, not a replacement for formal risk assessment.

## Dimensions

| Dimension | Weight | Meaning |
| --- | ---: | --- |
| Asset exposure | 18% | Critical assets, attack surface, internet exposure, and data criticality |
| Control effectiveness | 20% | Preventive and detective controls mapped to material risks |
| Remediation velocity | 18% | Vulnerability age, exploitability, SLA adherence, and exception discipline |
| Identity & access | 16% | Privileged access, MFA, service accounts, and access attestations |
| Third-party risk | 14% | Supplier criticality, external connectivity, and assurance evidence |
| Resilience | 14% | Incident readiness, recovery testing, backup integrity, and continuity |

## Hard rules

- Internet-exposed crown-jewel asset with material finding: cap at 44
- Five or more overdue critical vulnerabilities: cap at 49
- Missing accountable owner: cap at 54
- Privileged-access control gap: cap at 59
- Critical service without recovery proof: cap at 57
- Evidence older than 14 days: minus 7 freshness penalty

## Status bands

| Score | Status |
| ---: | --- |
| 80-100 | Resilient |
| 65-79 | Managed |
| 50-64 | Watch |
| 0-49 | Escalate |

## Decision principle

The model makes risk transparent by showing the weighted base score, conservative rules, top drivers, evidence confidence, and recommended action.
