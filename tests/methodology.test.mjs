import assert from "node:assert/strict";
import test from "node:test";

const weights = { assetExposure: .18, controlEffectiveness: .2, vulnerabilityRemediation: .18, identityAccess: .16, thirdPartyRisk: .14, resilience: .14 };

function calculate(metrics, rules = {}) {
  let score = Math.round(Object.entries(weights).reduce((sum, [key, weight]) => sum + metrics[key] * weight, 0));
  if (rules.evidenceAgeDays > 14) score -= 7;
  if (rules.internetCrownJewelFinding) score = Math.min(score, 44);
  if (rules.overdueCriticals) score = Math.min(score, 49);
  if (rules.missingOwner) score = Math.min(score, 54);
  if (rules.privilegedAccessGap) score = Math.min(score, 59);
  if (rules.criticalWithoutRecovery) score = Math.min(score, 57);
  return score;
}

test("weights sum to one", () => {
  const total = Object.values(weights).reduce((sum, weight) => sum + weight, 0);
  assert.ok(Math.abs(total - 1) < Number.EPSILON * 2);
});

test("internet-exposed crown-jewel finding cannot be hidden by strong dimensions", () => {
  const metrics = { assetExposure: 95, controlEffectiveness: 92, vulnerabilityRemediation: 90, identityAccess: 94, thirdPartyRisk: 91, resilience: 88 };
  assert.equal(calculate(metrics, { internetCrownJewelFinding: true }), 44);
});

test("multiple governance rules apply conservatively", () => {
  const metrics = { assetExposure: 84, controlEffectiveness: 82, vulnerabilityRemediation: 80, identityAccess: 83, thirdPartyRisk: 81, resilience: 79 };
  assert.equal(calculate(metrics, { evidenceAgeDays: 20, missingOwner: true, overdueCriticals: true }), 49);
});
