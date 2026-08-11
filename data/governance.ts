export type DimensionKey =
  | "assetExposure"
  | "controlEffectiveness"
  | "vulnerabilityRemediation"
  | "identityAccess"
  | "thirdPartyRisk"
  | "resilience";

export type RiskTier = "Low" | "Moderate" | "High" | "Critical";
export type LifecycleStage = "Identify" | "Protect" | "Detect" | "Respond" | "Recover";

export const dimensions: Array<{
  key: DimensionKey;
  label: string;
  weight: number;
  description: string;
}> = [
  { key: "assetExposure", label: "Asset exposure", weight: 0.18, description: "Critical asset inventory, internet exposure, data classification, and exploitable attack surface." },
  { key: "controlEffectiveness", label: "Control effectiveness", weight: 0.2, description: "Preventive and detective control evidence mapped to the risks that matter most." },
  { key: "vulnerabilityRemediation", label: "Remediation velocity", weight: 0.18, description: "Age, exploitability, business criticality, patch SLAs, and exception discipline." },
  { key: "identityAccess", label: "Identity & access", weight: 0.16, description: "Privileged access, MFA coverage, service-account hygiene, and joiner/mover/leaver controls." },
  { key: "thirdPartyRisk", label: "Third-party risk", weight: 0.14, description: "Supplier criticality, external connectivity, assurance evidence, and contractual risk acceptance." },
  { key: "resilience", label: "Resilience", weight: 0.14, description: "Incident readiness, recovery testing, backup integrity, crisis communications, and operational continuity." },
];

export type CyberRisk = {
  id: string;
  name: string;
  portfolio: "Payments" | "Cloud" | "Identity" | "Third Party" | "Operations";
  owner: string;
  system: string;
  stage: LifecycleStage;
  riskTier: RiskTier;
  metrics: Record<DimensionKey, number>;
  evidenceAgeDays: number;
  crownJewel: boolean;
  internetExposed: boolean;
  materialFinding: boolean;
  overdueCriticals: number;
  privilegedAccessGap: boolean;
  testedRecovery: boolean;
  policyExceptions: number;
  nextGate: string;
  target: string;
};

export const cyberRisks: CyberRisk[] = [
  { id: "CYB-101", name: "Payment API edge exposure", portfolio: "Payments", owner: "Maya Chen", system: "External API gateway", stage: "Protect", riskTier: "Critical", metrics: { assetExposure: 49, controlEffectiveness: 58, vulnerabilityRemediation: 44, identityAccess: 71, thirdPartyRisk: 64, resilience: 62 }, evidenceAgeDays: 5, crownJewel: true, internetExposed: true, materialFinding: true, overdueCriticals: 7, privilegedAccessGap: false, testedRecovery: true, policyExceptions: 2, nextGate: "Risk acceptance council", target: "Today" },
  { id: "CYB-114", name: "Privileged access modernization", portfolio: "Identity", owner: "Diego Alvarez", system: "Enterprise PAM migration", stage: "Respond", riskTier: "High", metrics: { assetExposure: 74, controlEffectiveness: 63, vulnerabilityRemediation: 70, identityAccess: 48, thirdPartyRisk: 76, resilience: 65 }, evidenceAgeDays: 9, crownJewel: true, internetExposed: false, materialFinding: true, overdueCriticals: 1, privilegedAccessGap: true, testedRecovery: true, policyExceptions: 1, nextGate: "Executive access review", target: "Aug 16" },
  { id: "CYB-122", name: "Cloud landing-zone guardrails", portfolio: "Cloud", owner: "Priya Nair", system: "Multi-account cloud baseline", stage: "Detect", riskTier: "High", metrics: { assetExposure: 66, controlEffectiveness: 72, vulnerabilityRemediation: 69, identityAccess: 75, thirdPartyRisk: 70, resilience: 64 }, evidenceAgeDays: 4, crownJewel: false, internetExposed: true, materialFinding: false, overdueCriticals: 0, privilegedAccessGap: false, testedRecovery: false, policyExceptions: 0, nextGate: "Detection coverage attestation", target: "Aug 21" },
  { id: "CYB-130", name: "Critical vendor access review", portfolio: "Third Party", owner: "Sofia Patel", system: "Managed operations supplier", stage: "Identify", riskTier: "High", metrics: { assetExposure: 59, controlEffectiveness: 54, vulnerabilityRemediation: 57, identityAccess: 61, thirdPartyRisk: 42, resilience: 51 }, evidenceAgeDays: 18, crownJewel: true, internetExposed: false, materialFinding: true, overdueCriticals: 2, privilegedAccessGap: false, testedRecovery: false, policyExceptions: 3, nextGate: "Supplier assurance decision", target: "Aug 18" },
  { id: "CYB-139", name: "Ransomware recovery validation", portfolio: "Operations", owner: "Ava Brooks", system: "Tier-0 recovery runbook", stage: "Recover", riskTier: "Critical", metrics: { assetExposure: 68, controlEffectiveness: 62, vulnerabilityRemediation: 65, identityAccess: 70, thirdPartyRisk: 63, resilience: 46 }, evidenceAgeDays: 6, crownJewel: true, internetExposed: false, materialFinding: false, overdueCriticals: 0, privilegedAccessGap: false, testedRecovery: false, policyExceptions: 1, nextGate: "Tabletop and restore test", target: "Aug 20" },
  { id: "CYB-146", name: "Endpoint detection coverage", portfolio: "Operations", owner: "Noah Kim", system: "Workload and endpoint fleet", stage: "Detect", riskTier: "Moderate", metrics: { assetExposure: 77, controlEffectiveness: 79, vulnerabilityRemediation: 74, identityAccess: 81, thirdPartyRisk: 72, resilience: 76 }, evidenceAgeDays: 2, crownJewel: false, internetExposed: false, materialFinding: false, overdueCriticals: 0, privilegedAccessGap: false, testedRecovery: true, policyExceptions: 0, nextGate: "Monthly coverage review", target: "Sep 02" },
  { id: "CYB-153", name: "Customer data lake encryption", portfolio: "Cloud", owner: "Marcus Reed", system: "Analytics data platform", stage: "Protect", riskTier: "High", metrics: { assetExposure: 63, controlEffectiveness: 68, vulnerabilityRemediation: 72, identityAccess: 67, thirdPartyRisk: 71, resilience: 69 }, evidenceAgeDays: 7, crownJewel: true, internetExposed: false, materialFinding: false, overdueCriticals: 0, privilegedAccessGap: false, testedRecovery: true, policyExceptions: 1, nextGate: "KMS rotation evidence", target: "Aug 24" },
  { id: "CYB-161", name: "Legacy file-transfer retirement", portfolio: "Payments", owner: "", system: "B2B transfer estate", stage: "Identify", riskTier: "High", metrics: { assetExposure: 45, controlEffectiveness: 52, vulnerabilityRemediation: 39, identityAccess: 58, thirdPartyRisk: 55, resilience: 49 }, evidenceAgeDays: 12, crownJewel: true, internetExposed: true, materialFinding: true, overdueCriticals: 5, privilegedAccessGap: true, testedRecovery: false, policyExceptions: 2, nextGate: "Assign accountable owner", target: "Today" },
];

export const workflowStages: Array<{ stage: LifecycleStage; control: string; owner: string }> = [
  { stage: "Identify", control: "Material asset, business service, data, and third-party dependency mapping", owner: "Cyber risk office" },
  { stage: "Protect", control: "Preventive-control evidence, hardening baseline, access model, and exception path", owner: "Security architecture" },
  { stage: "Detect", control: "Logging, signal coverage, alert quality, and threat-detection ownership", owner: "Security operations" },
  { stage: "Respond", control: "Decision rights, incident playbooks, comms model, legal/regulatory handoffs", owner: "Crisis response lead" },
  { stage: "Recover", control: "Restoration proof, backup integrity, business continuity, and residual risk acceptance", owner: "Resilience owner" },
];

export const decisions = [
  { id: "DEC-501", urgency: "Today", title: "Escalate Payment API edge exposure", owner: "CISO + Payments EVP", evidence: "Critical crown-jewel asset has material finding and 7 overdue critical vulnerabilities", impact: "Reduces material breach likelihood" },
  { id: "DEC-506", urgency: "48 hours", title: "Assign owner for legacy file-transfer retirement", owner: "Payments technology sponsor", evidence: "No accountable owner for exposed legacy estate", impact: "Restores decision rights" },
  { id: "DEC-512", urgency: "This week", title: "Fund ransomware recovery validation", owner: "COO + resilience lead", evidence: "Critical service lacks tested recovery proof", impact: "Improves board-level resilience posture" },
  { id: "DEC-519", urgency: "This week", title: "Close supplier assurance evidence gap", owner: "Third-party risk council", evidence: "Critical vendor has stale evidence and open exceptions", impact: "Reduces outsourced operational risk" },
];

export const trend = [
  { label: "Jul 06", confidence: 54, exposure: 72, remediation: 49 },
  { label: "Jul 13", confidence: 57, exposure: 70, remediation: 51 },
  { label: "Jul 20", confidence: 60, exposure: 68, remediation: 55 },
  { label: "Jul 27", confidence: 61, exposure: 66, remediation: 58 },
  { label: "Aug 03", confidence: 63, exposure: 65, remediation: 61 },
  { label: "Aug 10", confidence: 62, exposure: 67, remediation: 64 },
];
