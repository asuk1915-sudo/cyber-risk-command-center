"use client";

import { useMemo, useState } from "react";
import {
  cyberRisks,
  decisions,
  dimensions,
  trend,
  workflowStages,
  type CyberRisk,
  type RiskTier,
} from "@/data/governance";
import { averageConfidence, calculateConfidence, confidenceStatus } from "@/lib/readiness";

const navigation = [
  ["01", "Executive posture", "overview"],
  ["02", "Risk portfolio", "portfolio"],
  ["03", "Control lifecycle", "lifecycle"],
  ["04", "Evidence & exceptions", "evidence"],
  ["05", "Trend", "trend"],
  ["06", "Cyber brief", "brief"],
] as const;

const portfolios = ["All", "Payments", "Cloud", "Identity", "Third Party", "Operations"] as const;
const tiers: RiskTier[] = ["Critical", "High", "Moderate", "Low"];

function statusClass(status: string) {
  return `status status-${status.toLowerCase().replaceAll(" ", "-")}`;
}

function ScoreGauge({ score }: { score: number }) {
  return (
    <div className="score-gauge" style={{ "--score": score } as React.CSSProperties} aria-label={`Cyber confidence score ${score} out of 100`}>
      <div><strong>{score}</strong><span>/100</span></div>
    </div>
  );
}

function ControlBars({ item }: { item: CyberRisk }) {
  return (
    <div className="control-bars">
      {dimensions.map((dimension) => (
        <div className="control-row" key={dimension.key}>
          <span>{dimension.label}</span>
          <i><em style={{ width: `${item.metrics[dimension.key]}%` }} /></i>
          <b>{item.metrics[dimension.key]}</b>
        </div>
      ))}
    </div>
  );
}

export function GovernanceConsole() {
  const [portfolio, setPortfolio] = useState<(typeof portfolios)[number]>("All");
  const [selectedId, setSelectedId] = useState("CYB-101");
  const [copied, setCopied] = useState(false);

  const scopedRisks = useMemo(
    () => portfolio === "All" ? cyberRisks : cyberRisks.filter((item) => item.portfolio === portfolio),
    [portfolio],
  );
  const selected = scopedRisks.find((item) => item.id === selectedId) ?? scopedRisks[0] ?? cyberRisks[0];
  const selectedResult = calculateConfidence(selected);
  const portfolioScore = averageConfidence(scopedRisks);
  const escalationCount = scopedRisks.filter((item) => calculateConfidence(item).status === "Escalate").length;
  const materialFindings = scopedRisks.filter((item) => item.materialFinding).length;
  const openExceptions = scopedRisks.reduce((sum, item) => sum + item.policyExceptions, 0);
  const crownJewels = scopedRisks.filter((item) => item.crownJewel).length;
  const overdueCriticals = scopedRisks.reduce((sum, item) => sum + item.overdueCriticals, 0);
  const scopeName = portfolio === "All" ? "enterprise cyber portfolio" : `${portfolio} cyber portfolio`;
  const criticalDecision = portfolio === "All" ? decisions[0] : decisions.find((decision) =>
    portfolio === "Payments" ? decision.id === "DEC-501" : portfolio === "Third Party" ? decision.id === "DEC-519" : true,
  ) ?? decisions[0];
  const riskiest = scopedRisks.toSorted((a, b) => calculateConfidence(a).finalScore - calculateConfidence(b).finalScore)[0];

  const brief = `${scopeName} is operating at ${portfolioScore}/100 cyber confidence (${confidenceStatus(portfolioScore)}). ${escalationCount} risk item${escalationCount === 1 ? " requires" : "s require"} executive escalation, ${materialFindings} material findings are active, ${openExceptions} exceptions remain open, and ${overdueCriticals} critical vulnerabilities are overdue. The immediate leadership action is to ${criticalDecision.title.toLowerCase()}. The lowest-confidence item is ${riskiest.name} at ${calculateConfidence(riskiest).finalScore}/100. Evidence is entirely synthetic and this brief is generated locally without an API key.`;

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="app-shell">
      <aside className="rail">
        <a className="brand" href="#overview" aria-label="Cyber Risk Command Center home">
          <span>CR</span><strong>Cyber Risk<br />Command Center</strong>
        </a>
        <p className="rail-label">Operating system / 05</p>
        <nav aria-label="Cyber command sections">
          {navigation.map(([number, label, id]) => <a href={`#${id}`} key={id}><span>{number}</span>{label}</a>)}
        </nav>
        <div className="rail-footer"><span>Public reference</span><small>Synthetic data · no API keys</small></div>
      </aside>

      <main>
        <header className="topbar">
          <div><span className="signal-dot" /> Risk evidence refreshed <b>Aug 11 · 09:30 UTC</b></div>
          <label>Portfolio scope
            <select value={portfolio} onChange={(event) => setPortfolio(event.target.value as (typeof portfolios)[number])} aria-label="Portfolio scope">
              {portfolios.map((item) => <option value={item} key={item}>{item === "All" ? "All cyber portfolios" : item}</option>)}
            </select>
          </label>
        </header>

        <section className="hero" id="overview">
          <div className="hero-copy">
            <p className="section-kicker">Enterprise cyber risk intelligence</p>
            <h1>See material risk.<br /><em>Drive accountable closure.</em></h1>
            <p>Connect crown-jewel exposure, control evidence, vulnerability aging, identity gaps, supplier risk, and recovery proof into one executive operating cadence.</p>
          </div>
          <div className="hero-score">
            <div className="score-heading"><span>Cyber confidence</span><b className={statusClass(confidenceStatus(portfolioScore))}>{confidenceStatus(portfolioScore)}</b></div>
            <ScoreGauge score={portfolioScore} />
            <small>Evidence confidence 74% · {scopedRisks.length} risk items in scope</small>
          </div>
          <div className="hero-posture">
            <span>Executive posture</span>
            <h2>{escalationCount > 0 ? "Escalate material risk. Fund the closure path." : "Sustain control evidence before risk returns."}</h2>
            <p>{escalationCount} escalations · {materialFindings} material findings · {decisions.length} decisions</p>
          </div>
        </section>

        <section className="summary-strip" aria-label="Cyber risk summary">
          <article><span>Risk items</span><strong>{scopedRisks.length}</strong><small>{crownJewels} crown-jewel services</small></article>
          <article><span>Critical / high risk</span><strong>{scopedRisks.filter((item) => item.riskTier === "High" || item.riskTier === "Critical").length}</strong><small>executive visibility required</small></article>
          <article><span>Open exceptions</span><strong>{openExceptions}</strong><small>risk acceptance clock running</small></article>
          <article><span>Overdue criticals</span><strong>{overdueCriticals}</strong><small>remediation SLA breach</small></article>
        </section>

        <section className="section-block" id="portfolio">
          <div className="section-heading">
            <div><p className="section-kicker">01 / Cyber risk portfolio</p><h2>Board-level risk without spreadsheet fog.</h2></div>
            <p>Risk tier, business criticality, control evidence, and closure accountability are visible together. Select a risk item to inspect its active rules and recommended executive action.</p>
          </div>
          <div className="risk-strip" aria-label="Cyber risks by tier">
            {tiers.map((tier) => <article key={tier}><span>{tier}</span><strong>{scopedRisks.filter((item) => item.riskTier === tier).length}</strong><i /></article>)}
          </div>
          <div className="portfolio-layout">
            <div className="case-table">
              <div className="case-header"><span>Risk item</span><span>Stage</span><span>Tier</span><span>Confidence</span><span>Exceptions</span></div>
              {scopedRisks.toSorted((a, b) => calculateConfidence(a).finalScore - calculateConfidence(b).finalScore).map((item) => {
                const result = calculateConfidence(item);
                return (
                  <button type="button" className={selected.id === item.id ? "case-row selected" : "case-row"} onClick={() => setSelectedId(item.id)} key={item.id}>
                    <span><b>{item.name}</b><small>{item.id} · {item.portfolio}</small></span>
                    <span>{item.stage}</span>
                    <span className={`tier tier-${item.riskTier.toLowerCase()}`}>{item.riskTier}</span>
                    <span><strong>{result.finalScore}</strong><small className={statusClass(result.status)}>{result.status}</small></span>
                    <span>{item.policyExceptions}</span>
                  </button>
                );
              })}
            </div>
            <aside className="case-detail">
              <div className="detail-title"><div><span>Selected risk</span><h3>{selected.name}</h3><p>{selected.system}</p></div><strong>{selectedResult.finalScore}</strong></div>
              <ControlBars item={selected} />
              <div className="fact-grid"><div><span>Crown jewel</span><b>{selected.crownJewel ? "Yes" : "No"}</b></div><div><span>Internet exposed</span><b>{selected.internetExposed ? "Yes" : "No"}</b></div><div><span>Owner</span><b>{selected.owner || "Unassigned"}</b></div><div><span>Evidence age</span><b>{selected.evidenceAgeDays} days</b></div></div>
              {selectedResult.rules.length > 0 ? <div className="rules"><span>Rules activated</span>{selectedResult.rules.map((rule) => <p key={rule}>{rule}</p>)}</div> : <div className="rules clear"><span>Rules activated</span><p>No hard cyber-risk rule is active.</p></div>}
              <div className="recommended"><span>Recommended action</span><strong>{selectedResult.actions[0]}</strong><small>Next gate: {selected.nextGate} · {selected.target}</small></div>
            </aside>
          </div>
          <details className="methodology">
            <summary>How cyber confidence is calculated <span>+</span></summary>
            <div className="methodology-grid">{dimensions.map((dimension) => <article key={dimension.key}><b>{Math.round(dimension.weight * 100)}%</b><h3>{dimension.label}</h3><p>{dimension.description}</p></article>)}</div>
            <p className="rule-note"><b>Hard rules:</b> internet-exposed crown-jewel material finding caps confidence at 44 · five or more overdue criticals caps at 49 · missing accountable owner caps at 54 · privileged-access gap caps at 59 · critical service without recovery proof caps at 57.</p>
          </details>
        </section>

        <section className="section-block dark-section" id="lifecycle">
          <div className="section-heading">
            <div><p className="section-kicker">02 / Control lifecycle</p><h2>Cyber governance follows the risk scenario.</h2></div>
            <p>Every material risk is mapped to evidence, a control owner, a decision forum, and a closure milestone. The operating model is built for repeated executive review.</p>
          </div>
          <div className="lifecycle-flow">
            {workflowStages.map((item, index) => {
              const count = scopedRisks.filter((risk) => risk.stage === item.stage).length;
              return <article key={item.stage}><span>0{index + 1}</span><div><small>{count} risk item{count === 1 ? "" : "s"}</small><h3>{item.stage}</h3><p>{item.control}</p></div><footer><b>{item.owner}</b><i>{index === 4 ? "Sustain" : "Gate →"}</i></footer></article>;
            })}
          </div>
          <div className="gate-callout"><span>Control principle</span><strong>Materiality first. Evidence always. Exceptions expire.</strong><p>The command center separates routine security activity from decisions that need executive intervention.</p></div>
        </section>

        <section className="section-block" id="evidence">
          <div className="section-heading">
            <div><p className="section-kicker">03 / Evidence & exceptions</p><h2>Make risk acceptance visible and time-bound.</h2></div>
            <p>Exceptions are treated as leadership decisions: owner, reason, expiry, compensating control, and residual-risk impact.</p>
          </div>
          <div className="evidence-layout">
            <div className="evidence-matrix">
              {dimensions.map((dimension) => {
                const score = Math.round(scopedRisks.reduce((sum, item) => sum + item.metrics[dimension.key], 0) / scopedRisks.length);
                return <article key={dimension.key}><div><span>{dimension.label}</span><b>{score}%</b></div><i><em style={{ width: `${score}%` }} /></i><p>{score >= 75 ? "Evidence operating within tolerance" : score >= 60 ? "Targeted closure required" : "Material assurance gap"}</p></article>;
              })}
            </div>
            <aside className="exception-panel">
              <span>Exception posture</span><strong>{openExceptions}</strong><p>open risk exceptions</p>
              <dl><div><dt>Expiring in 14 days</dt><dd>3</dd></div><div><dt>Missing compensating control</dt><dd>2</dd></div><div><dt>Executive acceptance required</dt><dd>4</dd></div></dl>
              <div className="exception-rule"><b>No silent acceptance</b><small>Every accepted risk changes the confidence score and appears in the executive brief.</small></div>
            </aside>
          </div>
        </section>

        <section className="section-block trend-section" id="trend">
          <div className="section-heading">
            <div><p className="section-kicker">04 / Exposure trend</p><h2>Remediation is improving, but exposure remains material.</h2></div>
            <p>Remediation velocity has improved over six weeks, yet newly confirmed edge exposure keeps cyber confidence in watch posture.</p>
          </div>
          <div className="trend-layout">
            <div className="trend-chart" role="img" aria-label="Six-week cyber confidence, exposure, and remediation trend">
              {trend.map((point) => <div className="week" key={point.label}><div className="columns"><i style={{ height: `${point.confidence}%` }} title={`Confidence ${point.confidence}`} /><i style={{ height: `${point.remediation}%` }} title={`Remediation ${point.remediation}`} /><i style={{ height: `${point.exposure}%` }} title={`Exposure ${point.exposure}`} /></div><span>{point.label}</span></div>)}
            </div>
            <aside className="trend-summary"><span>6-week remediation change</span><strong>+15</strong><p>closure velocity points</p><hr /><dl><div><dt>Confidence</dt><dd>62</dd></div><div><dt>Remediation</dt><dd>64</dd></div><div><dt>Exposure</dt><dd>67</dd></div></dl><div className="legend"><span><i />Confidence</span><span><i />Remediation</span><span><i />Exposure</span></div></aside>
          </div>
        </section>

        <section className="section-block brief-section" id="brief">
          <div className="section-heading">
            <div><p className="section-kicker">05 / Executive cyber brief</p><h2>Turn cyber telemetry into leadership decisions.</h2></div>
            <p>The local brief converts the visible synthetic evidence into a concise board/CISO narrative. No model call or API key is required.</p>
          </div>
          <div className="decision-layout">
            <div className="decision-queue">{decisions.map((decision, index) => <article key={decision.id}><span>0{index + 1}</span><div><small>{decision.id} · {decision.urgency}</small><h3>{decision.title}</h3><p>{decision.evidence}</p></div><aside><b>{decision.impact}</b><small>{decision.owner}</small></aside></article>)}</div>
            <aside className="ai-brief">
              <div><span>Cyber risk brief</span><small>No API key · deterministic demo</small></div>
              <p className="brief-meta">TO: CISO / TECHNOLOGY RISK COMMITTEE<br />SCOPE: {scopeName.toUpperCase()}<br />WINDOW: NEXT 30 DAYS</p>
              <h3>Material risk and decision brief</h3><p>{brief}</p>
              <ol><li><b>Escalate</b>{criticalDecision.title}.</li><li><b>Close</b>{riskiest.name} control gaps before its next gate.</li><li><b>Sustain</b>Only risks with current evidence, named ownership, and tested resilience move to managed posture.</li></ol>
              <button type="button" onClick={copyBrief}>{copied ? "Brief copied" : "Copy executive brief"}</button>
            </aside>
          </div>
        </section>

        <footer className="site-footer"><div><strong>Cyber Risk Command Center</strong><span>Engineering Intelligence Lab / 05</span></div><p>Public reference implementation · All organizations, people, systems, vendors, and data are fictional.</p><a href="#overview">Back to top ↑</a></footer>
      </main>
    </div>
  );
}
