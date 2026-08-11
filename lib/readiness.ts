import { dimensions, type CyberRisk, type DimensionKey } from "@/data/governance";

export type ConfidenceStatus = "Resilient" | "Managed" | "Watch" | "Escalate";

const actions: Record<DimensionKey, string> = {
  assetExposure: "Reduce externally reachable critical assets and confirm service ownership.",
  controlEffectiveness: "Validate preventive and detective controls against the material risk scenario.",
  vulnerabilityRemediation: "Close exploitable critical findings or bring exceptions to risk acceptance council.",
  identityAccess: "Remediate privileged-access gaps and complete executive access attestation.",
  thirdPartyRisk: "Refresh supplier assurance evidence and document compensating controls.",
  resilience: "Run recovery validation and record restoration proof for the critical business service.",
};

export function confidenceStatus(score: number): ConfidenceStatus {
  if (score >= 80) return "Resilient";
  if (score >= 65) return "Managed";
  if (score >= 50) return "Watch";
  return "Escalate";
}

export function calculateConfidence(risk: CyberRisk) {
  const baseScore = Math.round(dimensions.reduce(
    (total, dimension) => total + risk.metrics[dimension.key] * dimension.weight,
    0,
  ));
  let finalScore = baseScore;
  const rules: string[] = [];

  if (risk.evidenceAgeDays > 14) {
    finalScore -= 7;
    rules.push("Control evidence older than 14 days: -7 freshness penalty");
  }
  if (risk.crownJewel && risk.internetExposed && risk.materialFinding) {
    finalScore = Math.min(finalScore, 44);
    rules.push("Internet-exposed crown-jewel asset with material finding: score capped at 44");
  }
  if (risk.overdueCriticals >= 5) {
    finalScore = Math.min(finalScore, 49);
    rules.push("Five or more overdue critical vulnerabilities: score capped at 49");
  }
  if (!risk.owner) {
    finalScore = Math.min(finalScore, 54);
    rules.push("Material cyber risk has no accountable owner: score capped at 54");
  }
  if (risk.privilegedAccessGap) {
    finalScore = Math.min(finalScore, 59);
    rules.push("Privileged-access control gap: score capped at 59");
  }
  if (risk.riskTier === "Critical" && !risk.testedRecovery) {
    finalScore = Math.min(finalScore, 57);
    rules.push("Critical service has no tested recovery proof: score capped at 57");
  }

  finalScore = Math.max(0, Math.round(finalScore));
  const drivers = dimensions.map((dimension) => ({
    key: dimension.key,
    label: dimension.label,
    score: risk.metrics[dimension.key],
    impact: Math.round((80 - risk.metrics[dimension.key]) * dimension.weight * 10) / 10,
  })).toSorted((a, b) => b.impact - a.impact);

  return {
    baseScore,
    finalScore,
    status: confidenceStatus(finalScore),
    confidence: risk.evidenceAgeDays > 14 ? "Low" : risk.evidenceAgeDays > 7 ? "Medium" : "High",
    rules,
    drivers,
    actions: drivers.slice(0, 2).map((driver) => actions[driver.key]),
  };
}

export function averageConfidence(items: CyberRisk[]) {
  if (items.length === 0) return 0;
  return Math.round(items.reduce((sum, item) => sum + calculateConfidence(item).finalScore, 0) / items.length);
}
