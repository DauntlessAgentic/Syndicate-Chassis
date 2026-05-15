import {
  Activity,
  Boxes,
  Brain,
  ClipboardCheck,
  Database,
  GitPullRequestArrow,
  Network,
  RadioTower,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import type { ReactNode } from "react";
import { loadSnapshot } from "../lib/snapshot";
import { StatusPill } from "../components/status-pill";

export default async function Home() {
  const snapshot = await loadSnapshot();
  const healthyCount = snapshot.services.filter((service) => service.status === "healthy").length;
  const configuredCount = snapshot.services.filter((service) => service.status !== "not-configured").length;

  return (
    <main className="page">
      <div className="shell">
        <header className="topbar">
          <div>
            <p className="eyebrow">{snapshot.project.phase}</p>
            <h1>{snapshot.project.name}</h1>
            <p className="summary">{snapshot.project.summary}</p>
          </div>
          <div className="status-strip" aria-label="System status summary">
            <StatusPill label={`${healthyCount} healthy`} status={healthyCount > 0 ? "healthy" : "unknown"} />
            <StatusPill label={`${configuredCount} configured`} status="degraded" />
            <StatusPill label="local-first" status="healthy" />
          </div>
        </header>

        <section className="grid columns-3" aria-label="Core status">
          <Panel title="Services" icon={<Database className="icon" />}>
            <div className="list">
              {snapshot.services.map((service) => (
                <div className="row" key={service.id}>
                  <div className="row-top">
                    <strong>{service.name}</strong>
                    <StatusPill label={service.status} status={service.status} />
                  </div>
                  <p className="detail">{service.detail}</p>
                  {service.url ? <p className="mono muted">{service.url}</p> : null}
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Agents" icon={<RadioTower className="icon" />}>
            <div className="list">
              {snapshot.agents.map((agent) => (
                <div className="row" key={agent.id}>
                  <div className="row-top">
                    <strong>{agent.name}</strong>
                    <span className="tag">{agent.primaryCapability}</span>
                  </div>
                  <p className="detail">{agent.responsibilities.join(" · ")}</p>
                  <p className="mono muted">{agent.workspacePath}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Missions" icon={<Network className="icon" />}>
            <div className="list">
              {snapshot.missions.map((mission) => (
                <div className="row" key={mission.id}>
                  <div className="row-top">
                    <strong>{mission.name}</strong>
                    <span className="tag">{mission.status}</span>
                  </div>
                  <p className="detail">{mission.objective}</p>
                  <div className="tag-row">
                    {mission.defaultCapabilities.map((capability) => (
                      <span className="tag" key={capability}>
                        {capability}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </section>

        <section className="grid columns-2" aria-label="Memory and improvement">
          <Panel title="Memory Proposals" icon={<Brain className="icon" />}>
            <div className="list">
              {snapshot.memoryCandidates.map((candidate) => (
                <div className="row" key={candidate.id}>
                  <div className="row-top">
                    <strong>{candidate.id}</strong>
                    <span className="tag">{candidate.proposedScope}</span>
                  </div>
                  <p className="detail">{candidate.proposedText}</p>
                  <p className="mono muted">confidence {candidate.confidence}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Improvement Queue" icon={<Sparkles className="icon" />}>
            <div className="list">
              {snapshot.improvementProposals.map((proposal) => (
                <div className="row" key={proposal.id}>
                  <div className="row-top">
                    <strong>{proposal.target}</strong>
                    <span className="tag">{proposal.status}</span>
                  </div>
                  <p className="detail">{proposal.rationale}</p>
                  <p className="detail">{proposal.expectedBenefit}</p>
                </div>
              ))}
            </div>
          </Panel>
        </section>

        <section className="grid columns-3" aria-label="Build state">
          <Panel title="Artifacts" icon={<Boxes className="icon" />}>
            <div className="row">
              <div className="row-top">
                <strong>{snapshot.artifacts.length} tracked</strong>
                <Activity className="icon" />
              </div>
              <p className="detail">Smoke mission artifacts appear under artifacts/tmp after worker runs.</p>
            </div>
          </Panel>

          <Panel title="Validation" icon={<ClipboardCheck className="icon" />}>
            <div className="row">
              <strong>scripts/agent/validate.sh</strong>
              <p className="detail">Repo harness, package checks, typecheck, tests, and smoke mission once dependencies are installed.</p>
            </div>
          </Panel>

          <Panel title="Craig Tasks" icon={<GitPullRequestArrow className="icon" />}>
            <div className="list">
              {snapshot.craigTasks.slice(0, 4).map((task) => (
                <div className="row" key={task}>
                  <p className="detail">{task}</p>
                </div>
              ))}
            </div>
          </Panel>
        </section>

        <section className="panel" aria-label="Security posture">
          <div className="panel-header">
            <div className="icon-title">
              <ShieldCheck className="icon" />
              <h2>Security Posture</h2>
            </div>
            <span className="tag">external writes gated</span>
          </div>
          <p className="detail">
            Codex execution is dry-run by default, local service data is gitignored, and memory promotion starts as proposal-only.
          </p>
        </section>
      </div>
    </main>
  );
}

function Panel({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div className="icon-title">
          {icon}
          <h2>{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}
