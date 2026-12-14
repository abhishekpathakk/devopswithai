import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Lock,
  Play,
  QrCode,
  Server,
  Terminal,
  Unlock,
} from 'lucide-react';
import { K8S_LAB_SCENARIOS, runSimulatedKubectl } from '../../data/studentPortalData';

const QUICK_COMMANDS = [
  'kubectl get nodes',
  'kubectl get pods',
  'kubectl describe pod checkout-api',
  'kubectl logs checkout-api',
  'kubectl top pods',
  'help',
  'clear',
];

const UPI_ID = 'abhishekpathak1111@upi';
const UPI_PAY_URI =
  'upi://pay?pa=abhishekpathak1111@upi&pn=Abhishek%20Pathak&am=2000&cu=INR&tn=DevOpsWithAI%20K8s%20Lab';

export default function PortalK8sLab({
  currentUser,
  progress,
  onRunCommand,
}) {
  const [commandInput, setCommandInput] = useState('');
  const [upiCopied, setUpiCopied] = useState(false);
  const terminalOutputRef = useRef(null);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setUpiCopied(true);
      setTimeout(() => setUpiCopied(false), 2000);
    } catch {
      setUpiCopied(false);
    }
  };

  const k8sLab = progress?.k8sLab || {
    activated: false,
    activatedAt: null,
    receiptId: null,
    amountUsd: 20,
    completedLabIds: [],
    commandHistory: [],
  };

  const isActivated = Boolean(k8sLab.activated);

  const clusterSnapshot = useMemo(
    () =>
      runSimulatedKubectl('', {
        completedLabIds: k8sLab.completedLabIds || [],
      }).nextState,
    [k8sLab.completedLabIds],
  );

  const completedLabSet = useMemo(
    () => new Set(k8sLab.completedLabIds || []),
    [k8sLab.completedLabIds],
  );

  useEffect(() => {
    if (terminalOutputRef.current) {
      terminalOutputRef.current.scrollTop = terminalOutputRef.current.scrollHeight;
    }
  }, [k8sLab.commandHistory]);


  const executeTerminalCommand = (cmdString) => {
    const trimmed = String(cmdString || '').trim();
    if (!trimmed) return;
    onRunCommand(trimmed);
    setCommandInput('');
  };

  const handleTerminalSubmit = (event) => {
    event.preventDefault();
    executeTerminalCommand(commandInput);
  };

  return (
    <section
      className="portal-section"
      aria-labelledby="k8s-lab-heading"
      data-testid="k8s-lab-section"
      data-k8s-state={isActivated ? 'activated' : 'locked'}
    >
      <div className="portal-section-head">
        <div>
          <div className="portal-eyebrow">
            <span>Kubernetes practice lab</span>
            <span className="portal-eyebrow-sep" aria-hidden="true">·</span>
            <span className="portal-eyebrow-muted">Beta</span>
          </div>
          <h2 id="k8s-lab-heading">Kubernetes practice lab (beta)</h2>
          <p className="portal-section-sub">
            Practise debugging a broken cluster with real kubectl commands. In this beta, the cluster is simulated in your browser: it understands the commands each mission needs and gives realistic output. Real cloud clusters for each student are coming later.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {isActivated ? (
            <>
              <span className="portal-mono-tag portal-mono-tag--emerald">
                <Unlock size={12} />
                Lab active
              </span>
              <span
                style={{
                  fontFamily: 'var(--sp-font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--sp-muted)',
                }}
              >
                Labs Solved: {completedLabSet.size} / {K8S_LAB_SCENARIOS.length}
                {k8sLab.receiptId ? ` · Receipt: ${k8sLab.receiptId}` : ''}
              </span>
            </>
          ) : (
            <span className="portal-mono-tag portal-mono-tag--amber">
              <Lock size={12} />
              Locked · ₹2,000 to activate
            </span>
          )}
        </div>
      </div>

      {!isActivated ? (
        <div className="portal-k8s-locked-blueprint">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="portal-eyebrow">
              <span>What you get</span>
              <span className="portal-eyebrow-sep" aria-hidden="true">·</span>
              <span className="portal-eyebrow-muted">Beta</span>
            </div>
            <h3 style={{ fontSize: '1.35rem' }}>
              Three incident missions on a simulated three-node cluster
            </h3>
            <p style={{ color: 'var(--sp-text)' }}>
              Pay ₹2,000 to unlock the beta practice lab and work through the missions with{' '}
              <code style={{ fontFamily: 'var(--sp-font-mono)', color: 'var(--sp-sky)' }}>kubectl</code>{' '}
              commands. The lab runs in your browser, so there is nothing to install.
            </p>

            <div className="portal-k8s-spec-grid">
              <div className="portal-k8s-node-cell">
                <div className="portal-label" style={{ marginBottom: '0.2rem' }}>Control plane</div>
                <div style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.82rem', color: 'var(--sp-white)' }}>
                  1× control-plane-01 (v1.31.2)
                </div>
              </div>
              <div className="portal-k8s-node-cell">
                <div className="portal-label" style={{ marginBottom: '0.2rem' }}>Worker nodes</div>
                <div style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.82rem', color: 'var(--sp-white)' }}>
                  2× worker-spot (01 &amp; 02)
                </div>
              </div>
              <div className="portal-k8s-node-cell">
                <div className="portal-label" style={{ marginBottom: '0.2rem' }}>Incident missions</div>
                <div style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.82rem', color: 'var(--sp-white)' }}>
                  CrashLoop, Scale, OOMKilled
                </div>
              </div>
            </div>
          </div>

          <div className="portal-k8s-offer-box">
            <div>
              <div className="portal-label">Lab pass · pay by UPI</div>
              <div className="portal-k8s-price-line">
                <span className="portal-k8s-price">₹2,000</span>
                <span style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.8rem', color: 'var(--sp-muted)' }}>
                  one-time, by UPI
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--sp-muted)', marginTop: '0.5rem' }}>
                Scan the QR code with any UPI app (GPay, PhonePe, Paytm) or tap Pay via UPI App.
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.85rem',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--sp-border)',
              }}
            >
              <div
                style={{
                  background: '#ffffff',
                  padding: '0.6rem',
                  borderRadius: '10px',
                  lineHeight: 0,
                }}
              >
                <img
                  src="/assets/upi-qr.webp"
                  alt="UPI QR code for abhishekpathak1111@upi"
                  width="156"
                  height="159"
                  loading="lazy"
                  style={{ display: 'block', width: '156px', height: 'auto', borderRadius: '6px' }}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                }}
              >
                <code
                  style={{
                    fontFamily: 'var(--sp-font-mono)',
                    fontSize: '0.82rem',
                    color: 'var(--sp-white)',
                    padding: '0.25rem 0.55rem',
                    borderRadius: '6px',
                    background: 'rgba(255,255,255,0.06)',
                  }}
                >
                  {UPI_ID}
                </code>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="portal-btn portal-btn--ghost"
                  style={{ padding: '0.3rem 0.6rem', fontSize: '0.76rem' }}
                  aria-label="Copy UPI ID"
                >
                  {upiCopied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{upiCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <a
                href={UPI_PAY_URI}
                className="portal-btn portal-btn--primary"
                data-testid="k8s-activate-btn"
                style={{ textDecoration: 'none', justifyContent: 'center' }}
              >
                <QrCode size={17} />
                <span>Pay ₹2,000 via UPI app</span>
                <ExternalLink size={14} />
              </a>
              <div
                id="k8s-payment-pending"
                role="status"
                style={{ fontSize: '0.78rem', color: 'var(--sp-muted)', textAlign: 'center' }}
              >
                After payment, email your UTR to{' '}
                <a
                  href={`mailto:mr.abhishekpathak@gmail.com?subject=${encodeURIComponent('K8s Lab UPI Activation')}&body=${encodeURIComponent(`Hi Abhishek,\n\nI completed the ₹2,000 UPI payment to ${UPI_ID}.\nAccount email: ${currentUser?.email || ''}\nUTR / Transaction ID: `)}`}
                  style={{ color: '#ece9e2', textDecoration: 'underline' }}
                >
                  mr.abhishekpathak@gmail.com
                </a>{' '}
                to activate.
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div>
          {/* Activated Status Banner */}
          <div className="portal-k8s-status-banner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Server size={20} color="#34d399" />
              <div>
                <div style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.75rem', color: '#34d399', fontWeight: 700 }}>
                  Lab active
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--sp-text)' }}>
                  Context: <strong>{clusterSnapshot.clusterName}</strong> ({clusterSnapshot.clusterVersion}) · Student: {currentUser?.email}
                </div>
              </div>
            </div>

            <div style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.76rem', color: 'var(--sp-text)' }}>
              Sandbox access is active
            </div>
          </div>

          {/* 3-Node Topology Strip */}
          <div className="portal-k8s-nodes-strip">
            {clusterSnapshot.nodes.map((node) => (
              <div key={node.name} className="portal-k8s-node-cell">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <strong style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.82rem', color: 'var(--sp-white)' }}>
                    {node.name}
                  </strong>
                  <span className="portal-status-inline portal-status-inline--emerald" style={{ fontSize: '0.7rem' }}>
                    <span className="portal-status-dot" aria-hidden="true" />
                    {node.status}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--sp-font-mono)',
                    fontSize: '0.73rem',
                    color: 'var(--sp-muted)',
                    marginTop: '0.4rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <span>role: {node.roles}</span>
                  <span>CPU {node.cpu} · MEM {node.memory}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Workbench: Left Missions + Pod Table, Right Interactive Terminal */}
          <div className="portal-k8s-workbench">
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>
                Cluster Troubleshooting Missions
              </h3>

              <div className="portal-k8s-missions">
                {K8S_LAB_SCENARIOS.map((lab) => {
                  const solved = completedLabSet.has(lab.id);

                  return (
                    <div
                      key={lab.id}
                      className={`portal-k8s-mission-card ${solved ? 'is-solved' : ''}`}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                        <span className="portal-meta-inline">
                          <span className="portal-meta-primary">{lab.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>{lab.namespace}</span>
                        </span>
                        {solved ? (
                          <span className="portal-status-inline portal-status-inline--emerald" style={{ fontSize: '0.7rem' }}>
                            <span className="portal-status-dot" aria-hidden="true" />
                            SOLVED
                          </span>
                        ) : (
                          <span className="portal-status-inline portal-status-inline--rose" style={{ fontSize: '0.7rem' }}>
                            <span className="portal-status-dot" aria-hidden="true" />
                            Incident active
                          </span>
                        )}
                      </div>

                      <div style={{ fontFamily: 'var(--sp-font-display)', fontWeight: 600, color: 'var(--sp-white)', fontSize: '0.96rem' }}>
                        {lab.title}
                      </div>
                      <p style={{ fontSize: '0.84rem', color: 'var(--sp-muted)', marginTop: '0.2rem' }}>
                        {lab.symptom}
                      </p>

                      <div className="portal-pill-row" style={{ marginTop: '0.65rem' }}>
                        {lab.suggestedCommands.map((cmd) => (
                          <button
                            key={cmd}
                            type="button"
                            className="portal-link-chip"
                            onClick={() => executeTerminalCommand(cmd)}
                            title={`Run ${cmd}`}
                          >
                            $ {cmd}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.65rem' }}>
                Live Cluster Pod Telemetry
              </h3>
              <div className="portal-table-scroll">
                <table className="portal-ledger-table" style={{ minWidth: '520px' }}>
                  <thead>
                    <tr>
                      <th>Pod</th>
                      <th>NS</th>
                      <th>Ready</th>
                      <th>Status</th>
                      <th>CPU / Mem</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clusterSnapshot.pods.map((pod) => {
                      const healthy = pod.status === 'Running';
                      return (
                        <tr key={pod.name}>
                          <td style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.78rem', color: 'var(--sp-white)' }}>
                            {pod.name}
                          </td>
                          <td style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.76rem', color: 'var(--sp-muted)' }}>
                            {pod.namespace}
                          </td>
                          <td style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.78rem' }}>{pod.ready}</td>
                          <td>
                            <span
                              className={`portal-status-inline ${
                                healthy ? 'portal-status-inline--emerald' : 'portal-status-inline--rose'
                              }`}
                              style={{ fontSize: '0.74rem' }}
                            >
                              <span className="portal-status-dot" aria-hidden="true" />
                              {pod.status}
                            </span>
                          </td>
                          <td style={{ fontFamily: 'var(--sp-font-mono)', fontSize: '0.76rem', color: 'var(--sp-muted)' }}>
                            {pod.cpu} / {pod.memory}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Interactive kubectl Terminal */}
            <div className="portal-k8s-terminal">
              <div className="portal-k8s-terminal-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Terminal size={14} />
                  kubectl-sandbox — {clusterSnapshot.clusterName}
                </span>
                <span>{k8sLab.commandHistory?.length || 0} / 50 logs</span>
              </div>

              <div
                style={{
                  padding: '0.65rem 0.85rem',
                  borderBottom: '1px solid var(--sp-border)',
                  background: 'var(--sp-bg)',
                }}
              >
                <div className="portal-pill-row">
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      className="portal-link-chip"
                      onClick={() => executeTerminalCommand(cmd)}
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </div>

              <div
                ref={terminalOutputRef}
                className="portal-k8s-terminal-output"
                data-testid="k8s-terminal-output"
                aria-live="polite"
              >
                {(!k8sLab.commandHistory || k8sLab.commandHistory.length === 0) ? (
                  <div style={{ color: 'rgba(236, 233, 226, 0.62)' }}>
                    {`# Connected to ${clusterSnapshot.clusterName} (${clusterSnapshot.clusterVersion})\n# Click a quick command chip or type \`kubectl get pods\` below to begin diagnostics.`}
                  </div>
                ) : (
                  k8sLab.commandHistory.map((entry, idx) => (
                    <div key={`${entry.ts}-${idx}`} className="portal-k8s-cmd-entry">
                      <div className="portal-k8s-cmd-prompt">$ {entry.cmd}</div>
                      <pre style={{ margin: 0, fontFamily: 'inherit', whiteSpace: 'pre-wrap' }}>
                        {entry.output}
                      </pre>
                    </div>
                  ))
                )}
              </div>

              <form className="portal-k8s-terminal-form" onSubmit={handleTerminalSubmit}>
                <input
                  type="text"
                  data-testid="k8s-terminal-input"
                  aria-label="Enter kubectl command"
                  className="portal-input"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  placeholder="kubectl get pods"
                />
                <button
                  type="submit"
                  className="portal-btn portal-btn--primary portal-btn--sm"
                  data-testid="k8s-terminal-run-btn"
                >
                  <Play size={14} />
                  <span>Run</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}


    </section>
  );
}
