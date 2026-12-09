import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';

const CASE_STUDIES = [
  {
    id: 'retail-legacy-modernization',
    tag: 'RETAIL & E-COMMERCE // LEGACY MODERNIZATION',
    title: 'Incremental Monolith-to-Cloud-Native Migration Without Downtime',
    context:
      'A high-traffic retail platform running on tightly coupled VMs faced slow release cycles, brittle manual deployments, and scaling bottlenecks during peak sales.',
    architecture: [
      'Introduced a Strangler Fig routing layer to peel off checkout, catalog, and inventory services incrementally.',
      'Containerized workloads on managed Kubernetes (EKS/GKE) with automated horizontal pod autoscaling.',
      'Replaced manual server provisioning with modular AWS CDK / Terraform Infrastructure as Code.',
      'Added automated CI/CD quality gates, canary rollouts, and OpenTelemetry observability.',
    ],
    outcomes: [
      'Zero-downtime cutovers across core customer-facing services',
      'Repeatable, version-controlled infrastructure across staging and production',
      'Clear rollback paths and centralized tracing before every release',
    ],
  },
  {
    id: 'logistics-platform-idp',
    tag: 'LOGISTICS & SUPPLY CHAIN // PLATFORM ENGINEERING',
    title: 'Unified CI/CD & Multi-Environment Kubernetes Delivery Platform',
    context:
      'Distributed engineering teams were maintaining inconsistent deployment scripts across multiple cloud accounts, causing environment drift and long lead times for new services.',
    architecture: [
      'Standardized container build pipelines with automated SAST, dependency scanning, and image signing.',
      'Implemented GitOps-driven deployments with ArgoCD and environment promotion workflows.',
      'Centralized secrets management, least-privilege IAM roles, and Prometheus/Grafana SLO dashboards.',
    ],
    outcomes: [
      'Eliminated manual configuration drift between dev, staging, and production',
      'Self-service onboarding for new microservices with baked-in security controls',
      'Faster incident triage via correlated logs, metrics, and deployment events',
    ],
  },
  {
    id: 'ai-assisted-mvp-delivery',
    tag: 'SAAS & AI // RAPID ENGINEERING',
    title: 'Spec-Driven MVP & Production Cloud Launch for an AI Workflow Product',
    context:
      'An early-stage product team needed to move from concept to a production-hardened web application with clean APIs, authentication, and scalable cloud hosting.',
    architecture: [
      'Structured product specs and API contracts before writing application code to prevent rework.',
      'Built a modular React + serverless/containerized backend with automated test suites.',
      'Deployed behind CloudFront CDN, automated SSL, and serverless API/DynamoDB persistence.',
    ],
    outcomes: [
      'Clean separation of frontend, API, and data layers ready for post-launch scaling',
      'Automated preview and production deployments from day one',
      'Production-ready security headers, monitoring, and cost-aware cloud defaults',
    ],
  },
];

const CaseStudies = () => {
  useEffect(() => {
    document.title = 'Case Studies | DevOpsWithAI';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Architecture case studies and modernization engagements by Abhishek Pathak at DevOpsWithAI across cloud-native platforms, Kubernetes, and AI-driven delivery.'
      );
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ paddingTop: '110px', paddingBottom: '6rem' }}>
      <section className="container" style={{ marginBottom: '3.5rem' }}>
        <span className="mono-label">CASE STUDIES // ARCHITECTURE &amp; DELIVERY</span>
        <h1 className="text-display" style={{ maxWidth: '820px', marginBottom: '1.25rem' }}>
          How Systems Move From Fragile to Production-Grade
        </h1>
        <p
          style={{
            fontSize: '1.1rem',
            color: 'var(--color-text-secondary)',
            maxWidth: '720px',
          }}
        >
          Representative architecture patterns and engineering engagements across legacy
          modernization, Kubernetes platform engineering, and rapid cloud-native delivery.
        </p>
      </section>

      <section className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {CASE_STUDIES.map((study, index) => (
          <article
            key={study.id}
            style={{
              background: 'var(--color-bg-secondary)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              padding: '2.25rem',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                color: 'var(--color-text-secondary)',
                marginBottom: '0.75rem',
              }}
            >
              0{index + 1} // {study.tag}
            </div>
            <h2 style={{ fontSize: '1.85rem', marginBottom: '1rem' }}>{study.title}</h2>
            <p
              style={{
                fontSize: '1.02rem',
                color: 'var(--color-text-secondary)',
                maxWidth: '820px',
                marginBottom: '1.75rem',
              }}
            >
              {study.context}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--color-border)',
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  <Layers size={14} /> Architecture &amp; Execution
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {study.architecture.map((item, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.6rem',
                        fontSize: '0.95rem',
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        color="var(--color-accent)"
                        style={{ flexShrink: 0, marginTop: '4px' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '0.9rem',
                  }}
                >
                  Verified Engineering Outcomes
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {study.outcomes.map((item, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.6rem',
                        fontSize: '0.95rem',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        color="var(--color-accent)"
                        style={{ flexShrink: 0, marginTop: '4px' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}

        <div
          style={{
            marginTop: '1.5rem',
            padding: '2rem',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.25rem',
          }}
        >
          <div>
            <h3 style={{ marginBottom: '0.35rem' }}>Want to inspect interactive architecture blueprints?</h3>
            <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
              Explore live before-and-after system transformations in the Modernization Lab.
            </p>
          </div>
          <Link to="/modernization-lab" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            Open Modernization Lab <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
