import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Terminal, ShieldCheck, Layers, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const TABS = [
  {
    id: 'modernize',
    label: 'Legacy → Cloud-Native',
    icon: Layers,
    badge: 'ILLUSTRATIVE BLUEPRINT',
    before: {
      title: 'Before: Coupled Monolith',
      items: ['Manual VM provisioning', 'Untested legacy modules', 'Ad-hoc SSH deployments']
    },
    after: {
      title: 'After: Engineered Platform',
      items: ['Modular APIs + containers', 'Characterization & E2E tests', 'Automated IaC + CI/CD rollout']
    },
    pipeline: ['Audit & Specs', 'Refactor', 'Security Scan', 'IaC + Prod']
  },
  {
    id: 'mvp',
    label: 'Idea → MVP',
    icon: Rocket,
    badge: 'RAPID DELIVERY',
    before: {
      title: 'Before: Raw Requirements',
      items: ['Unstructured notes & ideas', 'Weeks of boilerplate setup', 'No preview environment']
    },
    after: {
      title: 'After: Functional MVP',
      items: ['Typed API + React UI', 'Clean extensible boundaries', 'Live CI/CD preview URL']
    },
    pipeline: ['Tech Spec', 'Full-Stack', 'E2E Smoke', 'Live Preview']
  },
  {
    id: 'quality',
    label: '7-Gate Quality',
    icon: ShieldCheck,
    badge: 'PRODUCTION STANDARD',
    before: {
      title: 'Raw AI Output (Not Ready)',
      items: ['Unverified edge cases', 'Missing security & IAM checks', 'No rollback or observability']
    },
    after: {
      title: 'Abhishek Production Standard',
      items: ['Arch & human code review', 'Unit, integration & E2E suites', 'Vuln scan + rollback ready']
    },
    pipeline: ['Arch Review', 'Test Suite', 'DevSecOps', 'Rollback Ready']
  }
];

const HeroArchitectureConsole = () => {
  const [activeId, setActiveId] = useState('modernize');
  const activeTab = TABS.find((t) => t.id === activeId) || TABS[0];

  return (
    <div className="hero-console">
      {/* Window Chrome */}
      <div className="hero-console-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span className="console-dot red" />
          <span className="console-dot yellow" />
          <span className="console-dot green" />
          <span className="console-title">
            <Terminal size={13} />
            abhishek-engineering-console
          </span>
        </div>
        <span className="console-badge">{activeTab.badge}</span>
      </div>

      {/* Mode Switcher */}
      <div className="hero-console-tabs">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`hero-console-tab ${isActive ? 'active' : ''}`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Body */}
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={activeTab.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="hero-console-body"
        >
          <div className="console-split">
            <div className="console-pane muted">
              <div className="console-pane-label">{activeTab.before.title}</div>
              <ul>
                {activeTab.before.items.map((item) => (
                  <li key={item}>
                    <span className="console-dash">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="console-pane highlight">
              <div className="console-pane-label accent">{activeTab.after.title}</div>
              <ul>
                {activeTab.after.items.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={14} color="#ece9e2" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pipeline Strip */}
          <div className="console-pipeline">
            {activeTab.pipeline.map((stage, idx) => (
              <div key={stage} className="console-stage-wrap">
                <span className="console-stage">
                  <span className="console-stage-num">0{idx + 1}</span>
                  {stage}
                </span>
                {idx < activeTab.pipeline.length - 1 && (
                  <ArrowRight size={13} color="rgba(56, 189, 248, 0.55)" />
                )}
              </div>
            ))}
          </div>

          <div className="console-footer">
            <span>Architecture · Security · CI/CD · Production</span>
            <Link to="/modernization-lab" className="console-lab-link">
              Inspect 5 Full Blueprints <ArrowRight size={14} />
            </Link>
          </div>
        </m.div>
      </AnimatePresence>
    </div>
  );
};

export default HeroArchitectureConsole;
