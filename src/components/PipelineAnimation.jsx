import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Activity, Terminal, Rocket } from 'lucide-react';

const STAGES = [
  {
    id: 'build',
    label: 'Build',
    x: 135,
    icon: Terminal,
    summary: 'Structured specs & AI-assisted implementation',
    detail: 'Requirements, domain models, frontend/backend APIs, and database migrations are built with clean module boundaries—reviewed line-by-line by a human engineer.',
    checks: ['Structured technical spec', 'Typed API & clean UI', 'Zero duplicated logic']
  },
  {
    id: 'observe',
    label: 'Observe',
    x: 375,
    icon: Activity,
    summary: 'Structured logs, metrics & trace readiness',
    detail: 'Telemetry, health probes, and error alerting are wired in before launch—so nothing runs blind in production.',
    checks: ['Health & readiness probes', 'Structured JSON logging', 'Latency & error alerts']
  },
  {
    id: 'evaluate',
    label: 'Evaluate',
    x: 625,
    icon: ShieldCheck,
    summary: 'Automated tests, security scans & 7 quality gates',
    detail: 'Unit, integration, and E2E suites plus dependency/IAM vulnerability scans verify that AI-accelerated code is actually production-ready.',
    checks: ['Unit + E2E test suites', 'CVE & secret scanning', 'Architecture & perf review']
  },
  {
    id: 'deploy',
    label: 'Deploy',
    x: 865,
    icon: Rocket,
    summary: 'Versioned IaC & zero-downtime cloud rollout',
    detail: 'Infrastructure as Code provisions repeatable environments and promotes immutable artifacts through CI/CD with one-click rollback readiness.',
    checks: ['AWS CDK / Terraform IaC', 'Blue/green or canary rollout', 'Tested rollback path']
  }
];

const PipelineAnimation = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStage = STAGES[activeIdx];
  const ActiveIcon = activeStage.icon;

  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i) => {
      const delay = 0.25 + i * 0.2;
      return {
        pathLength: 1,
        opacity: 1,
        transition: {
          pathLength: { delay, type: 'spring', duration: 1.2, bounce: 0 },
          opacity: { delay, duration: 0.01 }
        }
      };
    }
  };

  return (
    <div className="pipeline-container" style={{ height: 'auto', minHeight: 'unset', paddingBottom: '1rem' }}>
      {/* Clickable Stage Pills */}
      <div className="pipeline-labels" style={{ top: '10px' }}>
        {STAGES.map((stage, idx) => {
          const isActive = idx === activeIdx;
          return (
            <motion.button
              key={stage.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`pipeline-label pipeline-label-btn ${isActive ? 'active' : ''}`}
              style={{ left: `${(stage.x / 1000) * 100}%`, translate: '-50% 0' }}
              initial={{ opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + idx * 0.08 }}
            >
              {stage.label}
            </motion.button>
          );
        })}
      </div>

      {/* Converging SVG Beams */}
      <div className="pipeline-svg-wrapper" style={{ height: '320px' }}>
        <svg viewBox="0 0 1000 320" preserveAspectRatio="none" className="pipeline-svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.15)" />
              <stop offset="55%" stopColor="rgba(56, 189, 248, 0.75)" />
              <stop offset="100%" stopColor="#ece9e2" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {STAGES.map((stage) => (
            <path
              key={`bg-${stage.id}`}
              d={`M ${stage.x} 60 C ${stage.x} 145, 500 175, 500 225`}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="2"
            />
          ))}
          <path d="M 500 225 L 500 315" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />

          {STAGES.map((stage, i) => {
            const isActive = i === activeIdx;
            return (
              <motion.path
                key={`path-${stage.id}`}
                d={`M ${stage.x} 60 C ${stage.x} 145, 500 175, 500 225`}
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth={isActive ? 3.2 : 1.6}
                strokeOpacity={isActive ? 1 : 0.4}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                variants={draw}
              />
            );
          })}

          <motion.path
            d="M 500 225 L 500 315"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            filter="url(#glow)"
            custom={4}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={draw}
          />

          <motion.circle
            cx="500"
            cy="312"
            r="5"
            fill="#ece9e2"
            filter="url(#glow)"
            animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </svg>
      </div>

      {/* Converging Production Release Block (Fills the emptiness intelligently) */}
      <div className="container" style={{ position: 'relative', zIndex: 3, marginTop: '-2px' }}>
        <div className="pipeline-converge-card">
          <div className="pipeline-converge-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span className="pulse-dot" />
              <span className="mono-label" style={{ marginBottom: 0 }}>
                CONVERGED OUTPUT · {activeStage.label.toUpperCase()} STAGE
              </span>
            </div>
            <div className="pipeline-stage-dots">
              {STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`pipeline-mini-tab ${idx === activeIdx ? 'active' : ''}`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="pipeline-converge-body"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                  <ActiveIcon size={20} color="#ece9e2" />
                  <h3 style={{ marginBottom: 0, fontSize: '1.28rem' }}>{activeStage.summary}</h3>
                </div>
                <p style={{ marginBottom: 0, fontSize: '0.96rem', maxWidth: '640px' }}>
                  {activeStage.detail}
                </p>
              </div>

              <div className="pipeline-converge-checks">
                {activeStage.checks.map((chk) => (
                  <span key={chk} className="outcome-pill">
                    <CheckCircle2 size={14} color="#ece9e2" />
                    {chk}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PipelineAnimation;
