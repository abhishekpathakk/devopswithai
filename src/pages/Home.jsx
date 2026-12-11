import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  Code2,
  Layers,
  GitBranch,
  Lock,
  Mail,
  ExternalLink,
  FlaskConical,
  ShieldCheck,
  Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import NeuralBackground from '../components/NeuralBackground';
import HeroArchitectureConsole from '../components/HeroArchitectureConsole';
import PipelineAnimation from '../components/PipelineAnimation';
import LogoTicker from '../components/LogoTicker';

const PILLARS = [
  {
    num: '01',
    title: 'Accelerated Development',
    desc: 'Shorten delivery cycles from requirements to working software using AI-assisted engineering with clear technical specs.'
  },
  {
    num: '02',
    title: 'Legacy Modernization',
    desc: 'Transform brittle monoliths, outdated APIs, and manual infrastructure into modular, cloud-native applications.'
  },
  {
    num: '03',
    title: 'Cost Optimization',
    desc: 'Eliminate repetitive boilerplate and manual operational overhead—lowering both build and cloud maintenance costs.'
  },
  {
    num: '04',
    title: 'Engineering Quality',
    desc: 'Preserve strict testing, security scanning, clean architecture, and long-term maintainability on every release.'
  }
];

const CORE_SERVICES = [
  {
    num: '01',
    path: '/services/app-development',
    tag: 'BUILD',
    title: 'AI-Driven Application Development',
    summary: 'Full-stack web applications and business platforms engineered from structured specs to automated CI/CD.',
    points: [
      'Generate & refine requirements, specs, and architecture plans',
      'Develop frontend, backend, APIs & database integrations',
      'Implement automated testing & deployment pipelines'
    ]
  },
  {
    num: '02',
    path: '/services/modernization',
    tag: 'MODERNIZE',
    title: 'Legacy Application Modernization',
    summary: 'Incremental refactoring of aging monoliths, databases, and integrations into containerized cloud-native systems.',
    points: [
      'Refactor outdated codebases with regression safety nets',
      'Modernize databases, APIs & application integrations',
      'Containerize workloads; introduce microservices only where justified'
    ]
  },
  {
    num: '03',
    path: '/services/rapid-mvp',
    tag: 'VALIDATE',
    title: 'Rapid Prototyping & MVP Development',
    summary: 'Convert business ideas into functional, testable MVPs quickly—without throwaway boilerplate.',
    points: [
      'Validate business requirements through working software',
      'Keep clean module boundaries for post-MVP scaling',
      'Ship live preview environments without wasted cycles'
    ]
  },
  {
    num: '04',
    path: '/services/devops-cloud',
    tag: 'SCALE & SECURE',
    title: 'AI-Driven DevOps & Cloud Engineering',
    summary: 'Production infrastructure, Kubernetes, CI/CD automation, observability, and DevSecOps across AWS, Azure & GCP.',
    points: [
      'Infrastructure as Code (AWS CDK / Terraform) & CI/CD',
      'Kubernetes, container orchestration & cloud optimization',
      'Security automation, IAM hardening & observability'
    ]
  }
];

const SPECIALIZED_SERVICES = [
  { path: '/services/ai', label: 'AI Integration & RAG' },
  { path: '/services/mlops', label: 'End-to-End MLOps' },
  { path: '/services/dataops', label: 'DataOps: Databricks & Airflow' },
  { path: '/services/db-migration', label: 'Database Migration' },
  { path: '/services/cloud-migration', label: 'Multi-Cloud Migration' }
];

const TRADITIONAL_ITEMS = [
  'Extensive manual requirement analysis and slow handoffs',
  'Manual documentation and static architecture preparation',
  'Repetitive boilerplate coding and slow implementation',
  'Time-consuming manual test creation at the end',
  'Manual deployment checklists and fragile operations'
];

const AI_DRIVEN_ITEMS = [
  'AI-assisted requirement analysis and edge-case discovery',
  'Structured technical specs and architecture planning upfront',
  'AI-assisted implementation with human engineering oversight',
  'Automated code reviews, unit, integration & E2E test generation',
  'CI/CD-driven deployment, IaC provisioning & validation',
  'Continuous security, performance, and reliability checks'
];

const QUALITY_GATES = [
  {
    num: '01',
    code: 'ARCH_REVIEW',
    title: 'Architecture & Design Reviews',
    desc: 'Every system boundary, data model, and failure mode is reviewed by an engineer before scaling implementation.',
    checks: ['Domain & module boundary review', 'Database schema & indexing audit', 'Failure mode & dependency mapping']
  },
  {
    num: '02',
    code: 'CODE_QUALITY',
    title: 'Code Quality & Maintainability',
    desc: 'AI output is refactored for clarity—shallow nesting, zero duplicated logic, strict linting, and readable naming.',
    checks: ['Zero duplicated business logic', 'Strict ESLint / static type checks', 'Clean, maintainable module interfaces']
  },
  {
    num: '03',
    code: 'TEST_SUITES',
    title: 'Unit, Integration & E2E Testing',
    desc: 'Automated test suites verify core business rules, API contracts, and end-to-end user flows on every commit.',
    checks: ['Unit tests for critical logic', 'API & database integration checks', 'End-to-end user journey verification']
  },
  {
    num: '04',
    code: 'DEVSECOPS',
    title: 'Security & Vulnerability Scanning',
    desc: 'Dependency audits, secret detection, input sanitization, and least-privilege IAM guard every build.',
    checks: ['Dependency & container CVE scans', 'Secret & credential leak prevention', 'Least-privilege IAM & input validation']
  },
  {
    num: '05',
    code: 'PERF_SCALE',
    title: 'Performance & Scalability Validation',
    desc: 'Query efficiency, bundle size budgets, caching headers, and autoscaling behavior are verified before launch.',
    checks: ['Query latency & N+1 checks', 'Frontend bundle & asset optimization', 'Autoscaling & rate-limit readiness']
  },
  {
    num: '06',
    code: 'IAC_DEPLOY',
    title: 'Infrastructure & Deployment Validation',
    desc: 'Versioned IaC plans, container health checks, and staging parity ensure zero surprises in production.',
    checks: ['IaC plan diff & drift detection', 'Container health & readiness probes', 'Staging-to-production parity']
  },
  {
    num: '07',
    code: 'OBSERVABILITY',
    title: 'Monitoring, Observability & Rollback',
    desc: 'Structured logging, real-time alerts, and tested rollback paths mean issues are caught and reversed fast.',
    checks: ['Structured logs & error alerting', 'Latency & availability telemetry', 'Tested automated rollback path']
  }
];

const USE_CASES = [
  { num: '01', title: 'Legacy Application Modernization', desc: 'Incremental refactoring of aging enterprise apps into containerized, cloud-native services.' },
  { num: '02', title: 'Enterprise Web Application Development', desc: 'Full-stack portals and customer-facing platforms built for reliability and clean UX.' },
  { num: '03', title: 'Internal Business Workflow Automation', desc: 'Custom dashboards and automated pipelines replacing spreadsheet-driven operations.' },
  { num: '04', title: 'API Development & Integration', desc: 'Versioned REST/GraphQL APIs connecting databases, SaaS tools, and internal services.' },
  { num: '05', title: 'Cloud-Native Application Development', desc: 'Stateless, container-ready applications engineered for AWS, Azure, and GCP.' },
  { num: '06', title: 'Monolith-to-Modular Transformation', desc: 'Clean domain separation and contract testing without risky big-bang rewrites.' },
  { num: '07', title: 'Infrastructure Automation (IaC)', desc: 'Repeatable, version-controlled cloud environments eliminating manual console drift.' },
  { num: '08', title: 'AI-Assisted Software Delivery', desc: 'End-to-end spec-to-production workflows with human review and automated quality gates.' }
];

const CAPABILITY_GROUPS = [
  {
    icon: Code2,
    title: 'Application & APIs',
    items: ['React & Modern Web', 'Node.js & Python', 'REST & GraphQL APIs', 'Type-Safe Contracts']
  },
  {
    icon: Layers,
    title: 'Data & Databases',
    items: ['PostgreSQL & MySQL', 'Cloud SQL & Spanner', 'Databricks & Airflow', 'Zero-Downtime CDC']
  },
  {
    icon: GitBranch,
    title: 'Containers & CI/CD',
    items: ['Docker & Multi-Stage Builds', 'Kubernetes (EKS / GKE)', 'GitHub Actions', 'Blue/Green & Canary']
  },
  {
    icon: Lock,
    title: 'Cloud, IaC & DevSecOps',
    items: ['AWS, Azure & GCP', 'AWS CDK & Terraform', 'Least-Privilege IAM', 'Observability & Alerts']
  }
];

const Home = () => {
  const [activeGateIdx, setActiveGateIdx] = useState(0);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const activeGate = QUALITY_GATES[activeGateIdx];
  const [contactData, setContactData] = useState({ name: '', email: '', topic: 'Consulting / Architecture', message: '' });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactSubmitting(true);
    setContactError('');
    const webhookUrl =
      import.meta.env.VITE_TRAINING_WEBHOOK_URL ||
      'https://53ky6bcalhclxal32iwopxvqym0gaqyl.lambda-url.us-east-1.on.aws/';
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...contactData,
          source: 'home-contact-form',
          submittedAt: new Date().toISOString()
        })
      });
      if (res.ok) {
        setContactSubmitted(true);
      } else {
        setContactError('Unable to send right now. Please email mr.abhishekpathak@gmail.com directly.');
      }
    } catch {
      setContactError('Network error. Please email mr.abhishekpathak@gmail.com directly.');
    } finally {
      setContactSubmitting(false);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <>
      {/* 1. Asymmetric Engineering Hero */}
      <section className="hero-asymmetric blueprint-grid">
        <NeuralBackground />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-split-grid">
            <m.div
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
            >
              <div className="mono-eyebrow">
                <span className="pulse-dot" />
                ABHISHEK PATHAK · DEVOPS WITH AI
              </div>
              <h1 className="hero-display-title">
                Build Faster.<br />
                Modernize Smarter.<br />
                <span className="text-accent-gradient">Engineer Better.</span>
              </h1>
              <p className="hero-lead">
                I combine AI-driven engineering practices with proven software architecture, DevOps automation, cloud engineering, and quality assurance—so you ship faster, lower engineering costs, and maintain production-grade reliability.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
                {['Faster Time to Market', 'Lower Engineering Costs', 'Production-Grade Quality'].map((outcome) => (
                  <span key={outcome} className="outcome-pill">
                    <CheckCircle2 size={14} color="#ece9e2" />
                    {outcome}
                  </span>
                ))}
              </div>

              <div className="hero-buttons">
                <Link to="/modernization-lab" className="btn btn-primary">
                  Explore Modernization Lab <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                </Link>
                <a href="#contact" className="btn btn-outline">
                  Book a Consultation
                </a>
              </div>
            </m.div>

            <m.div
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
            >
              <HeroArchitectureConsole />
            </m.div>
          </div>
        </div>
      </section>

      {/* 2. Business Challenges I Solve (Human Asymmetric Editorial Split — No 4-Tile Grid) */}
      <section id="challenges" className="section-compact" style={{ backgroundColor: 'var(--color-bg-secondary)', borderTop: '1px solid rgba(56, 189, 248, 0.1)', borderBottom: '1px solid rgba(56, 189, 248, 0.1)' }}>
        <div className="container">
          <div className="challenges-asymmetric">
            <div>
              <span className="mono-label">01 // WHAT I ACTUALLY SOLVE</span>
              <h2 className="text-title" style={{ marginBottom: '1.25rem' }}>
                Most teams don&apos;t struggle to write code anymore. They struggle to ship software that survives production.
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#cbd5e1', marginBottom: 0, maxWidth: '520px' }}>
                AI makes it easy to generate a prototype in an afternoon—and just as easy to create an unmaintainable mess. My job is to give you the speed without the technical debt.
              </p>
            </div>

            <div className="pillars-accordion">
              {PILLARS.map((pillar, idx) => {
                const isOpen = idx === activePillarIdx;
                return (
                  <button
                    key={pillar.num}
                    type="button"
                    onClick={() => setActivePillarIdx(idx)}
                    className={`pillar-accordion-item ${isOpen ? 'open' : ''}`}
                  >
                    <div className="pillar-accordion-head">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                        <span className="mono-num">{pillar.num}</span>
                        <h3>{pillar.title}</h3>
                      </div>
                      <ArrowRight size={16} className="pillar-accordion-arrow" />
                    </div>
                    {isOpen && <p className="pillar-accordion-body">{pillar.desc}</p>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. AI-Driven Engineering Approach */}
      <section id="approach" className="section">
        <div className="container">
          <m.div
            className="section-title"
            initial={false}
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
            style={{ marginBottom: '1.5rem' }}
          >
            <span className="mono-label">02 // ENGINEERING APPROACH</span>
            <h2>From Specification to Production</h2>
            <p style={{ maxWidth: '720px', margin: '0 auto' }}>
              AI accelerates engineering execution across requirements, architecture, implementation, and testing—while human engineering judgment and accountability stay firmly in control.
            </p>
          </m.div>
        </div>
        <div id="pipeline-section">
          <PipelineAnimation />
        </div>
      </section>

      {/* 4. Core Service Offerings (Asymmetric Sticky Split + Interactive Rows) */}
      <section id="expertise" className="section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <div className="sticky-split-layout">
            <div className="sticky-left">
              <span className="mono-label">03 // CORE SERVICE OFFERINGS</span>
              <h2 className="text-title" style={{ marginBottom: '1rem' }}>How I Build &amp; Modernize Systems</h2>
              <p style={{ fontSize: '1.05rem', marginBottom: '1.75rem' }}>
                Technology-agnostic, production-first engineering tailored to startups and enterprises—from initial specs and MVPs to cloud-native modernization.
              </p>
              <Link to="/modernization-lab" className="btn btn-outline">
                <FlaskConical size={16} style={{ marginRight: '8px' }} />
                See Blueprints in Action
              </Link>
              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
                <span className="mono-label" style={{ marginBottom: '0.75rem', display: 'block' }}>SPECIALIZED ARCHITECTURE</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {SPECIALIZED_SERVICES.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="cap-tag"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', textDecoration: 'none' }}
                    >
                      {item.label} <ArrowUpRight size={13} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="service-rows-stack">
              {CORE_SERVICES.map((svc) => (
                <Link key={svc.path} to={svc.path} className="service-row-item">
                  <div className="service-row-top">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span className="mono-num">{svc.num}</span>
                      <span className="offering-tag">{svc.tag}</span>
                    </div>
                    <ArrowUpRight size={20} className="service-row-arrow" />
                  </div>
                  <h3>{svc.title}</h3>
                  <p className="service-row-summary">{svc.summary}</p>
                  <ul className="service-row-points">
                    {svc.points.map((pt) => (
                      <li key={pt}>
                        <CheckCircle2 size={14} color="#ece9e2" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Traditional vs AI-Driven Engineering Comparison */}
      <section id="comparison" className="section blueprint-grid">
        <div className="container">
          <m.div
            className="section-title"
            initial={false}
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
          >
            <span className="mono-label">04 // SDLC TRANSFORMATION</span>
            <h2>Traditional vs. AI-Driven Engineering</h2>
            <p style={{ maxWidth: '680px', margin: '0 auto' }}>
              How structured AI-driven engineering reshapes the software lifecycle—without sacrificing human accountability.
            </p>
          </m.div>

          <div className="comparison-grid">
            <div className="comparison-card traditional">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ marginBottom: 0 }}>Traditional Approach</h3>
                <span className="mono-chip muted">MANUAL_HEAVY</span>
              </div>
              <ul className="comparison-list">
                {TRADITIONAL_ITEMS.map((item, i) => (
                  <li key={i}>
                    <XCircle size={18} color="#64748b" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="comparison-card ai-driven">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <h3 style={{ marginBottom: 0, color: '#ece9e2' }}>AI-Driven Engineering Approach</h3>
                <span className="lab-illustrative-badge">HUMAN_OVERSIGHT</span>
              </div>
              <ul className="comparison-list">
                {AI_DRIVEN_ITEMS.map((item, i) => (
                  <li key={i}>
                    <CheckCircle2 size={18} color="#ece9e2" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="comparison-note">
                <strong>Core Principle:</strong> AI accelerates engineering work—it never replaces engineering accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Engineering Quality & Security Standards (Interactive 2-Pane Gate Inspector) */}
      <section id="quality" className="section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <div className="section-header-inline" style={{ marginBottom: '2.5rem' }}>
            <div>
              <span className="mono-label">05 // QUALITY WITHOUT COMPROMISE</span>
              <h2>Speed Should Never Come at the Cost of Quality.</h2>
            </div>
            <p style={{ maxWidth: '500px', marginBottom: 0, fontSize: '0.98rem' }}>
              AI-generated code is not automatically production-ready. Every system I ship passes these seven mandatory engineering gates.
            </p>
          </div>

          <div className="quality-inspector">
            {/* Left Rail */}
            <div className="quality-rail">
              {QUALITY_GATES.map((gate, idx) => {
                const isSelected = idx === activeGateIdx;
                return (
                  <button
                    key={gate.num}
                    type="button"
                    onClick={() => setActiveGateIdx(idx)}
                    className={`quality-rail-btn ${isSelected ? 'active' : ''}`}
                  >
                    <span className="mono-num">{gate.num}</span>
                    <span className="quality-rail-title">{gate.title}</span>
                    <ArrowRight size={15} className="quality-rail-arrow" />
                  </button>
                );
              })}
            </div>

            {/* Right Active Inspector Pane */}
            <div className="quality-detail-pane">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeGate.num}
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
                    <span className="lab-illustrative-badge">GATE {activeGate.num} · {activeGate.code}</span>
                    <ShieldCheck size={22} color="#ece9e2" />
                  </div>
                  <h3 style={{ fontSize: '1.65rem', marginBottom: '0.85rem' }}>{activeGate.title}</h3>
                  <p style={{ fontSize: '1.05rem', marginBottom: '1.75rem' }}>{activeGate.desc}</p>

                  <div className="quality-checks-box">
                    <div className="mono-label" style={{ marginBottom: '0.85rem' }}>VERIFICATION CHECKS</div>
                    <ul>
                      {activeGate.checks.map((chk) => (
                        <li key={chk}>
                          <CheckCircle2 size={16} color="#ece9e2" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>{chk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Industry Use Cases (Clean Editorial Index) */}
      <section id="use-cases" className="section">
        <div className="container">
          <div className="section-header-inline" style={{ marginBottom: '2.5rem' }}>
            <div>
              <span className="mono-label">06 // REPRESENTATIVE USE CASES</span>
              <h2>Where AI-Driven Engineering Delivers Value</h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/case-studies" className="btn btn-outline">
                View Case Studies
              </Link>
              <Link to="/modernization-lab" className="btn btn-primary">
                <FlaskConical size={17} style={{ marginRight: '8px' }} />
                Open Modernization Lab
              </Link>
            </div>
          </div>

          <div className="use-cases-index">
            {USE_CASES.map((uc) => (
              <div key={uc.num} className="use-case-row">
                <div className="use-case-row-left">
                  <span className="mono-num">{uc.num}</span>
                  <h3>{uc.title}</h3>
                </div>
                <p className="use-case-row-desc">{uc.desc}</p>
                <span className="illustrative-chip">Illustrative</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Technology Capabilities (Layered Spec Sheet — No 4-Tile Grid) */}
      <section id="capabilities" className="section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <div className="section-header-inline" style={{ marginBottom: '2.5rem' }}>
            <div>
              <span className="mono-label">07 // TECHNOLOGY CAPABILITIES</span>
              <h2>Technology-Agnostic Stack Mastery</h2>
            </div>
            <p style={{ maxWidth: '480px', marginBottom: 0, fontSize: '0.98rem' }}>
              Tools change fast; solid architecture doesn&apos;t. I work across modern stacks without locking your product into a single AI vendor.
            </p>
          </div>

          <div className="stack-spec-sheet">
            {CAPABILITY_GROUPS.map((grp) => {
              const Icon = grp.icon;
              return (
                <div key={grp.title} className="stack-spec-row">
                  <div className="stack-spec-label">
                    <Icon size={18} color="#ece9e2" />
                    <h3>{grp.title}</h3>
                  </div>
                  <div className="stack-spec-tags">
                    {grp.items.map((item) => (
                      <span key={item} className="cap-tag">{item}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ marginTop: '3rem' }}>
          <LogoTicker />
        </div>
      </section>

      {/* 9. Why Choose Abhishek Pathak */}
      <section id="why-abhishek" className="section">
        <div className="container">
          <m.div
            initial={false}
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="founder-banner"
          >
            <span className="mono-label" style={{ display: 'block', marginBottom: '0.85rem' }}>08 // WHY WORK WITH ABHISHEK PATHAK</span>
            <h2 className="text-title" style={{ marginBottom: '1.25rem' }}>
              From Code Generation to Production Architecture
            </h2>
            <p style={{ fontSize: 'min(1.15rem, 4.2vw)', maxWidth: '800px', margin: '0 auto 1.5rem' }}>
              With a Lead DevOps background modernizing mission-critical platforms across <strong>global retail, logistics, and automotive</strong> enterprises, I don&apos;t stop at generating application code. I take your software all the way through architecture, security, Infrastructure as Code, CI/CD, testing, and production reliability.
            </p>
            <p style={{ fontSize: '1.05rem', color: '#e2e8f0', maxWidth: '760px', margin: '0 auto 2rem', fontStyle: 'italic' }}>
              &ldquo;I don&apos;t just use AI to write code. I use AI-driven engineering to rethink how software is designed, built, modernized, tested, secured, and delivered.&rdquo;
            </p>
            <div className="hero-buttons" style={{ justifyContent: 'center' }}>
              <Link to="/about" className="btn btn-outline">
                Meet Abhishek Pathak
              </Link>
              <Link to="/case-studies" className="btn btn-outline">
                Case Studies
              </Link>
              <Link to="/careers" className="btn btn-outline">
                Careers
              </Link>
              <Link to="/industrial-training" className="btn btn-outline" style={{ borderColor: 'rgba(236, 233, 226, 0.45)', color: '#ece9e2' }}>
                <Activity size={17} style={{ marginRight: '8px' }} />
                Industrial Training
              </Link>
            </div>
          </m.div>
        </div>
      </section>

      {/* 10. Contact & Consultation CTA */}
      <section id="contact" className="section cta-section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <m.div
            initial={false}
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="mono-label" style={{ display: 'block', marginBottom: '0.75rem' }}>09 // START A CONVERSATION</span>
            <h2>Ready to Build or Modernize Faster?</h2>
            <p style={{ maxWidth: '640px', margin: '0 auto 2rem' }}>
              Let&apos;s discuss your application roadmap, legacy bottlenecks, or MVP goals—and design a production-grade path forward.
            </p>

            {contactSubmitted ? (
              <div
                style={{
                  maxWidth: '580px',
                  margin: '0 auto 2rem',
                  padding: '2rem',
                  background: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border-strong)',
                  borderRadius: '8px',
                  textAlign: 'center',
                }}
              >
                <CheckCircle2 size={28} color="var(--color-accent)" style={{ margin: '0 auto 0.75rem' }} />
                <h3 style={{ marginBottom: '0.5rem' }}>Message Received</h3>
                <p style={{ marginBottom: '1.25rem', fontSize: '0.95rem' }}>
                  Thanks for reaching out. Abhishek will get back to you shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setContactSubmitted(false);
                    setContactData({ name: '', email: '', topic: 'Consulting / Architecture', message: '' });
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleContactSubmit}
                style={{
                  maxWidth: '580px',
                  margin: '0 auto 2rem',
                  padding: '2rem',
                  background: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', marginBottom: '0.4rem', color: 'var(--color-text-secondary)' }}>
                      NAME
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactData.name}
                      onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                      placeholder="Your name"
                      style={{ width: '100%', padding: '0.8rem 0.9rem', borderRadius: '4px', border: '1px solid var(--color-border)', background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)', fontSize: '0.95rem' }}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', marginBottom: '0.4rem', color: 'var(--color-text-secondary)' }}>
                      EMAIL
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactData.email}
                      onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                      placeholder="you@company.com"
                      style={{ width: '100%', padding: '0.8rem 0.9rem', borderRadius: '4px', border: '1px solid var(--color-border)', background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)', fontSize: '0.95rem' }}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-topic" style={{ display: 'block', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', marginBottom: '0.4rem', color: 'var(--color-text-secondary)' }}>
                    TOPIC
                  </label>
                  <select
                    id="contact-topic"
                    value={contactData.topic}
                    onChange={(e) => setContactData({ ...contactData, topic: e.target.value })}
                    style={{ width: '100%', padding: '0.8rem 0.9rem', borderRadius: '4px', border: '1px solid var(--color-border)', background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)', fontSize: '0.95rem' }}
                  >
                    <option value="Consulting / Architecture">Consulting / Architecture</option>
                    <option value="Legacy Modernization">Legacy Modernization</option>
                    <option value="Careers / Role Application">Careers / Role Application</option>
                    <option value="Industrial Training">Industrial Training</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', marginBottom: '0.4rem', color: 'var(--color-text-secondary)' }}>
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={3}
                    value={contactData.message}
                    onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                    placeholder="Share your goals, timeline, or links..."
                    style={{ width: '100%', padding: '0.8rem 0.9rem', borderRadius: '4px', border: '1px solid var(--color-border)', background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)', fontSize: '0.95rem', resize: 'vertical' }}
                  />
                </div>
                {contactError && (
                  <p style={{ color: '#f87171', fontSize: '0.9rem', marginBottom: 0 }}>{contactError}</p>
                )}
                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '0.95rem', opacity: contactSubmitting ? 0.7 : 1 }}
                >
                  {contactSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}

            <div className="hero-buttons" style={{ justifyContent: 'center' }}>
              <a
                href="mailto:mr.abhishekpathak@gmail.com?subject=Project%20Consultation%20-%20DevOpsWithAI"
                className="btn btn-primary"
                style={{ padding: '1rem 2.25rem', fontSize: '1.05rem' }}
              >
                <Mail size={18} style={{ marginRight: '8px' }} />
                Email Abhishek
              </a>
              <a
                href="https://www.linkedin.com/in/abhishekpathakk9/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                style={{ padding: '1rem 2.25rem', fontSize: '1.05rem' }}
              >
                <ExternalLink size={18} style={{ marginRight: '8px' }} />
                Connect on LinkedIn
              </a>
            </div>
          </m.div>
        </div>
      </section>
    </>
  );
};

export default Home;
