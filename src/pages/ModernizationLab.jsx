import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const BLUEPRINTS = [
  {
    id: 'legacy-to-cloud-native',
    category: 'Cloud modernization',
    title: 'From a VM-bound legacy app to a cloud-native platform',
    problem:
      'A core business application runs on manually patched virtual machines with tightly coupled runtime dependencies, slow release cycles, and fragile scaling under traffic spikes.',
    traditional:
      'Months of manual code archaeology, environment-specific scripts, lift-and-shift VMs that carry over operational debt, and risky big-bang cutovers.',
    aiApproach:
      'I use AI-assisted codebase analysis to map dependencies, generate characterization tests around critical flows, refactor environment-specific bottlenecks, and pair that with containerized runtime architecture.',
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
    category: 'MVP delivery',
    title: 'From a business idea to a working, tested MVP',
    problem:
      'A founder or product team needs to validate a new workflow with real users quickly without spending months building throwaway boilerplate or accumulating unmaintainable code.',
    traditional:
      'Weeks of back-and-forth documentation, slow manual scaffolding of auth, APIs, and UI forms, and delayed feedback from real users.',
    aiApproach:
      'I translate business goals into structured technical specifications and domain models, accelerate full-stack implementation with AI-assisted engineering, and keep clean module boundaries for future growth.',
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
    category: 'Architecture refactoring',
    title: 'From a tangled monolith to clear module boundaries',
    problem:
      'A growing monolith has circular dependencies and shared database tables everywhere—making even small changes risky and slowing down every release.',
    traditional:
      'Either leaving the monolith untouched until it stalls, or attempting a risky all-at-once microservices rewrite that stalls feature delivery.',
    aiApproach:
      'I map domain boundaries and call graphs using AI-assisted static analysis, extract clean module interfaces incrementally, and introduce decoupled services or events only where operational isolation is justified.',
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
    category: 'Delivery automation',
    title: 'From manual deployments to an automated pipeline',
    problem:
      'Deployments rely on manual steps, tribal knowledge, and late-night checklists—leading to environment drift, missed test runs, and stressful rollbacks.',
    traditional:
      'Ad-hoc shell scripts maintained by one engineer, inconsistent staging vs. production setups, and manual verification after every release.',
    aiApproach:
      'I standardize build, test, security scanning, and deployment stages into versioned CI/CD pipelines—using AI-assisted automation to generate repeatable workflow definitions while enforcing strict human approval gates for production.',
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
    category: 'Infrastructure as code',
    title: 'From console click-ops to infrastructure as code',
    problem:
      'Cloud networking, IAM roles, and compute resources were created manually in the console—making disaster recovery, environment cloning, and security audits unreliable.',
    traditional:
      'Slow manual recreation of staging/DR environments, undocumented IAM permissions, and silent configuration drift.',
    aiApproach:
      'I audit existing cloud resources, codify VPCs, compute, IAM, and storage into modular Infrastructure as Code (AWS CDK / Terraform), and wire drift detection and policy checks into CI.',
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
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-plain">
      <section className="container page-plain-intro">
        <h1 className="text-display">Modernization lab</h1>
        <p>
          Five common situations I&apos;m brought in for, and how I would work through each one:
          what usually goes wrong, the approach I take, what you end up with, and how it gets
          checked before it reaches customers.
        </p>
        <p className="lab-note">
          These are worked examples of my approach, not write-ups of client projects. For real
          engagements, see the <Link to="/case-studies" className="home-inline-link">case studies</Link>.
        </p>
      </section>

      <section className="container">
        {BLUEPRINTS.map((bp) => (
          <article key={bp.id} id={bp.id} className="case-story">
            <p className="case-story-industry">{bp.category}</p>
            <h2>{bp.title}</h2>
            <p className="lab-problem">{bp.problem}</p>
            <details className="lab-details">
              <summary>How I would approach it</summary>
              <div className="case-story-body lab-body">
                <div>
                  <h3>The usual way</h3>
                  <p>{bp.traditional}</p>
                </div>
                <div>
                  <h3>My approach</h3>
                  <p>{bp.aiApproach}</p>
                </div>
                <div>
                  <h3>What you end up with</h3>
                  <ul>
                    {bp.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>How it gets checked</h3>
                  <p>{bp.validation}</p>
                </div>
              </div>
            </details>
          </article>
        ))}

        <p className="page-plain-next">
          Have a system like one of these?{' '}
          <Link to="/#contact" className="home-inline-link">Tell me about it</Link>
        </p>
      </section>
    </div>
  );
};

export default ModernizationLab;
