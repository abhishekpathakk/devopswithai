import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Layers,
  Rocket,
  GitBranch,
  Server,
  Cloud,
  ShieldCheck,
  CheckCircle2,
  FileCode2,
  Info
} from 'lucide-react';
import { Link } from 'react-router-dom';
import NeuralBackground from '../components/NeuralBackground';

const BLUEPRINTS = [
  {
    id: 'legacy-to-cloud-native',
    tag: 'Illustrative Blueprint',
    category: 'Cloud Modernization',
    icon: Cloud,
    title: 'Legacy Application → Modern Cloud-Native Application',
    fromLabel: 'On-Premise / VM-Bound Legacy App',
    toLabel: 'Containerized Cloud-Native Platform',
    problem:
      'A core business application runs on manually patched virtual machines with tightly coupled runtime dependencies, slow release cycles, and fragile scaling under traffic spikes.',
    traditional:
      'Months of manual code archaeology, environment-specific scripts, lift-and-shift VMs that carry over operational debt, and risky big-bang cutovers.',
    aiApproach:
      'I use AI-assisted codebase analysis to map dependencies, generate characterization tests around critical flows, refactor environment-specific bottlenecks, and pair that with containerized runtime architecture.',
    architectureFlow: ['Legacy App & DB', 'Containerized API + UI', 'Managed Cloud DB + IaC', 'Auto-Scaled Production'],
    deliverables: [
      'Containerized services with multi-stage Docker builds',
      'Externalized configuration, secrets, and managed database integration',
      'Health checks, structured logging, and autoscaling policies',
      'Zero-downtime blue/green or canary cutover runbook'
    ],
    validation:
      'Automated characterization & integration tests verify functional parity; container image scanning, least-privilege IAM checks, and load validation run before traffic cutover.'
  },
  {
    id: 'requirement-to-mvp',
    tag: 'Illustrative Blueprint',
    category: 'Rapid MVP',
    icon: Rocket,
    title: 'Business Requirement → Functional MVP',
    fromLabel: 'Raw Business Idea & Notes',
    toLabel: 'Deployed, Testable Web MVP',
    problem:
      'A founder or product team needs to validate a new workflow with real users quickly without spending months building throwaway boilerplate or accumulating unmaintainable code.',
    traditional:
      'Weeks of back-and-forth documentation, slow manual scaffolding of auth, APIs, and UI forms, and delayed feedback from real users.',
    aiApproach:
      'I translate business goals into structured technical specifications and domain models, accelerate full-stack implementation with AI-assisted engineering, and keep clean module boundaries for future growth.',
    architectureFlow: ['Structured Spec', 'React UI + Typed API', 'Managed Database', 'Live Preview + CI/CD'],
    deliverables: [
      'Interactive frontend & REST API with clean validation',
      'Database schema, migrations, and seed data',
      'Automated preview deployments on every commit',
      'Clear post-MVP scaling & hardening roadmap'
    ],
    validation:
      'End-to-end smoke tests cover core user journeys; input validation, error/empty states, and automated build/lint checks run on every pull request.'
  },
  {
    id: 'monolith-to-modular',
    tag: 'Illustrative Blueprint',
    category: 'Architecture Refactoring',
    icon: Layers,
    title: 'Monolithic Application → Modular Architecture',
    fromLabel: 'Tightly Coupled Monolith',
    toLabel: 'Decoupled Modular / Service Boundaries',
    problem:
      'A growing monolith has circular dependencies and shared database tables everywhere—making even small changes risky and slowing down every release.',
    traditional:
      'Either leaving the monolith untouched until it stalls, or attempting a risky all-at-once microservices rewrite that stalls feature delivery.',
    aiApproach:
      'I map domain boundaries and call graphs using AI-assisted static analysis, extract clean module interfaces incrementally, and introduce decoupled services or events only where operational isolation is justified.',
    architectureFlow: ['Coupled Monolith', 'Domain Boundary Extraction', 'Versioned Internal APIs', 'Independent Deployable Modules'],
    deliverables: [
      'Domain boundary map & incremental strangler-fig plan',
      'Decoupled service/module interfaces with contract tests',
      'Clean separation of data ownership and async event boundaries',
      'Observability tracing across module boundaries'
    ],
    validation:
      'API contract tests and regression suites ensure existing callers never break; static dependency rules and performance benchmarks validate latency after extraction.'
  },
  {
    id: 'manual-to-cicd',
    tag: 'Illustrative Blueprint',
    category: 'Delivery Automation',
    icon: GitBranch,
    title: 'Manual Deployment → Automated CI/CD',
    fromLabel: 'SSH / Manual Build & Upload',
    toLabel: 'Automated Quality-Gated Pipeline',
    problem:
      'Deployments rely on manual steps, tribal knowledge, and late-night checklists—leading to environment drift, missed test runs, and stressful rollbacks.',
    traditional:
      'Ad-hoc shell scripts maintained by one engineer, inconsistent staging vs. production setups, and manual verification after every release.',
    aiApproach:
      'I standardize build, test, security scanning, and deployment stages into versioned CI/CD pipelines—using AI-assisted automation to generate repeatable workflow definitions while enforcing strict human approval gates for production.',
    architectureFlow: ['Git Push / PR', 'Lint + Unit/E2E Tests', 'Security & Image Scan', 'Automated Rollout + Rollback'],
    deliverables: [
      'Versioned CI/CD pipeline (build, test, scan, deploy)',
      'Immutable artifact / container tagging & environment promotion',
      'Automated rollback triggers on health-check failure',
      'Deployment & incident response runbook'
    ],
    validation:
      'Every commit must pass unit/integration tests, dependency & secret scanning, and staging smoke tests before production promotion is permitted.'
  },
  {
    id: 'traditional-to-iac',
    tag: 'Illustrative Blueprint',
    category: 'Cloud & IaC',
    icon: Server,
    title: 'Traditional Infrastructure → Infrastructure as Code',
    fromLabel: 'Click-Ops Cloud Console Setup',
    toLabel: 'Versioned, Repeatable IaC',
    problem:
      'Cloud networking, IAM roles, and compute resources were created manually in the console—making disaster recovery, environment cloning, and security audits unreliable.',
    traditional:
      'Slow manual recreation of staging/DR environments, undocumented IAM permissions, and silent configuration drift.',
    aiApproach:
      'I audit existing cloud resources, codify VPCs, compute, IAM, and storage into modular Infrastructure as Code (AWS CDK / Terraform), and wire drift detection and policy checks into CI.',
    architectureFlow: ['Console Click-Ops', 'Modular IaC Constructs', 'Plan & Policy Review', 'Reproducible Multi-Env Cloud'],
    deliverables: [
      'Modular AWS CDK or Terraform codebase for networking, compute & DB',
      'Least-privilege IAM policies & encrypted storage defaults',
      'Automated plan/diff previews on infrastructure pull requests',
      'Environment parity across dev, staging, and production'
    ],
    validation:
      'IaC static security scanning, plan-diff human review, and automated smoke checks verify that provisioned environments match security and cost baselines.'
  }
];

const ModernizationLab = () => {
  const [selectedId, setSelectedId] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'AI-Driven Modernization Lab | Abhishek Pathak — DevOps with AI';
  }, []);

  const visibleBlueprints =
    selectedId === 'all' ? BLUEPRINTS : BLUEPRINTS.filter((b) => b.id === selectedId);

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Header */}
      <section
        className="section"
        style={{
          position: 'relative',
          overflow: 'hidden',
          padding: '5.5rem 0 4rem',
          background: 'radial-gradient(ellipse at 50% 0%, rgba(14, 30, 64, 0.9) 0%, #050811 65%, #050505 100%)',
          borderBottom: '1px solid rgba(56, 189, 248, 0.15)'
        }}
      >
        <NeuralBackground />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            style={{ maxWidth: '860px' }}
          >
            <span className="hero-badge">AI-Driven Modernization Lab</span>
            <h1 className="text-display" style={{ marginBottom: '1.25rem' }}>
              Engineering Blueprints:<br />From Legacy Debt to Production Scale
            </h1>
            <p style={{ fontSize: 'min(1.2rem, 4.5vw)', marginBottom: '1.75rem' }}>
              I don&apos;t just use AI to write code. I use AI-driven engineering to rethink how software is designed, built, modernized, tested, secured, and delivered. Below are five end-to-end transformation patterns I architect and ship.
            </p>

            {/* Clear Illustrative vs Client Work Notice */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                padding: '0.9rem 1.25rem',
                borderRadius: '12px',
                background: 'rgba(236, 233, 226, 0.08)',
                border: '1px solid rgba(236, 233, 226, 0.28)',
                fontSize: '0.92rem',
                color: '#dbeafe'
              }}
            >
              <Info size={18} color="#ece9e2" style={{ marginTop: '2px', flexShrink: 0 }} />
              <span>
                <strong>Transparency Note:</strong> The blueprints below are <strong>illustrative engineering demonstrations</strong> showing my architecture, delivery workflow, and quality gates—distinct from private enterprise engagements. Learn more about my background on <Link to="/about" style={{ color: '#ece9e2', textDecoration: 'underline' }}>About</Link>.
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section style={{ padding: '2rem 0 0', background: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className={`lab-filter-btn ${selectedId === 'all' ? 'active' : ''}`}
            >
              All Blueprints (5)
            </button>
            {BLUEPRINTS.map((bp) => (
              <button
                key={bp.id}
                type="button"
                onClick={() => setSelectedId(bp.id)}
                className={`lab-filter-btn ${selectedId === bp.id ? 'active' : ''}`}
              >
                {bp.category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blueprints List */}
      <section className="section" style={{ paddingTop: '2.5rem' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {visibleBlueprints.map((bp, index) => {
            const Icon = bp.icon;
            return (
              <motion.article
                key={bp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="lab-card"
              >
                {/* Card Header */}
                <div className="lab-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <div className="lab-icon-box">
                      <Icon size={24} color="#ece9e2" />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                        <span className="lab-illustrative-badge">{bp.tag}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                          {bp.category}
                        </span>
                      </div>
                      <h2 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)', marginBottom: 0 }}>{bp.title}</h2>
                    </div>
                  </div>

                  <div className="lab-transform-pill">
                    <span>{bp.fromLabel}</span>
                    <ArrowRight size={15} color="#ece9e2" />
                    <span style={{ color: '#fff', fontWeight: 600 }}>{bp.toLabel}</span>
                  </div>
                </div>

                {/* Architecture Flow Visual */}
                <div className="lab-arch-flow">
                  {bp.architectureFlow.map((step, i) => (
                    <div key={i} className="lab-arch-step-wrap">
                      <div className="lab-arch-step">
                        <FileCode2 size={15} color="#ece9e2" />
                        <span>{step}</span>
                      </div>
                      {i < bp.architectureFlow.length - 1 && (
                        <ArrowRight size={16} color="rgba(236, 233, 226, 0.55)" className="lab-arch-arrow" />
                      )}
                    </div>
                  ))}
                </div>

                {/* 5-Part Engineering Breakdown */}
                <div className="lab-breakdown-grid">
                  <div className="lab-detail-box">
                    <h4>1. Business Problem</h4>
                    <p>{bp.problem}</p>
                  </div>
                  <div className="lab-detail-box">
                    <h4>2. Traditional Approach &amp; Effort</h4>
                    <p>{bp.traditional}</p>
                  </div>
                  <div className="lab-detail-box">
                    <h4>3. AI-Driven Engineering Approach</h4>
                    <p>{bp.aiApproach}</p>
                  </div>
                  <div className="lab-detail-box">
                    <h4>4. Final Architecture &amp; Deliverables</h4>
                    <ul className="lab-deliverables-list">
                      {bp.deliverables.map((item, i) => (
                        <li key={i}>
                          <CheckCircle2 size={15} color="#ece9e2" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 5. Testing, Security & Quality Validation */}
                <div className="lab-validation-bar">
                  <ShieldCheck size={20} color="#ece9e2" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ color: '#fff', display: 'block', marginBottom: '0.2rem' }}>
                      5. Testing, Security &amp; Quality Validation
                    </strong>
                    <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>{bp.validation}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <h2>Have a System to Build or Modernize?</h2>
          <p style={{ maxWidth: '620px', margin: '0 auto 2rem' }}>
            Let&apos;s walk through your current architecture, bottlenecks, and how I can take your application from concept or legacy code into production.
          </p>
          <div className="hero-buttons" style={{ justifyContent: 'center' }}>
            <Link to="/#contact" className="btn btn-primary" style={{ padding: '1rem 2.25rem' }}>
              Schedule a Technical Discussion
            </Link>
            <Link to="/about" className="btn btn-outline" style={{ padding: '1rem 2.25rem' }}>
              About Abhishek Pathak
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ModernizationLab;
