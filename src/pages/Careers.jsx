import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp, Mail, MapPin, Briefcase } from 'lucide-react';

const ROLES = [
  {
    id: 'devops-intern',
    title: 'DevOps & Cloud Intern',
    category: 'Intern',
    experience: 'Fresher (0–1 Years)',
    filterKey: 'fresher',
    location: 'Remote • India / Global',
    type: 'Internship (Full-Time)',
    summary:
      'Learn production cloud engineering from the ground up by assisting with CI/CD pipelines, containerization, Linux administration, and Infrastructure as Code alongside senior engineers.',
    responsibilities: [
      'Assist in writing and maintaining GitHub Actions / GitLab CI build and test pipelines.',
      'Containerize sample and internal web applications using Docker and Docker Compose.',
      'Support cloud resource provisioning and monitoring tasks on AWS or GCP under mentorship.',
      'Write automation scripts in Bash or Python to eliminate repetitive operational tasks.',
      'Document runbooks, architecture notes, and post-deployment verification checklists.',
    ],
    requirements: [
      'Final-year student or recent graduate (B.Tech/BE/MCA/B.Sc CS or equivalent practical skills).',
      'Working familiarity with Linux CLI, Git branching/PR workflows, and basic networking (HTTP, DNS, SSH).',
      'Basic knowledge of at least one scripting language (Bash or Python) and Docker fundamentals.',
      'Strong curiosity, clean debugging habits, and willingness to learn cloud-native tooling.',
    ],
    stack: ['Linux', 'Git', 'Docker', 'GitHub Actions', 'AWS / GCP Basics', 'Bash / Python'],
  },
  {
    id: 'devops-engineer-fresher',
    title: 'Associate DevOps Engineer',
    category: 'DevOps Engineer',
    experience: 'Fresher (0–1 Years)',
    filterKey: 'fresher',
    location: 'Remote • India / Global',
    type: 'Full-Time',
    summary:
      'Entry-level production engineering role for freshers with strong fundamentals in Linux, containers, and cloud platforms ready to own real deployment workflows.',
    responsibilities: [
      'Build, maintain, and troubleshoot CI/CD pipelines for frontend and backend microservices.',
      'Manage Docker images, container registries, and staging/production Kubernetes deployments.',
      'Configure cloud storage, IAM least-privilege policies, and basic monitoring/alerting.',
      'Collaborate with software engineers to debug build failures, environment drift, and runtime errors.',
      'Participate in infrastructure reviews and maintain clean Terraform / AWS CDK modules.',
    ],
    requirements: [
      '0–1 years of experience (hands-on personal projects, internships, or open-source work welcome).',
      'Solid grasp of Linux administration, shell scripting, Git, and Docker.',
      'Foundational understanding of AWS (EC2, S3, IAM, VPC) or GCP and basic Kubernetes concepts.',
      'Ability to read logs, isolate root causes, and communicate clearly in async teams.',
    ],
    stack: ['Docker', 'Kubernetes', 'AWS / GCP', 'GitHub Actions', 'Terraform', 'Linux'],
  },
  {
    id: 'devops-engineer-mid',
    title: 'DevOps Engineer',
    category: 'DevOps Engineer',
    experience: '2–4 Years',
    filterKey: '2-4',
    location: 'Remote • India / Global',
    type: 'Full-Time',
    summary:
      'Own end-to-end CI/CD automation, Kubernetes operations, Infrastructure as Code, and observability for fast-moving product and client engineering teams.',
    responsibilities: [
      'Design and operate resilient CI/CD pipelines with automated testing, security scanning, and zero-downtime rollouts.',
      'Write modular, reusable Infrastructure as Code using Terraform or AWS CDK across multi-environment setups.',
      'Administer production Kubernetes clusters (EKS / GKE), Helm charts, ingress controllers, and autoscaling.',
      'Implement observability stacks (Prometheus, Grafana, OpenTelemetry, CloudWatch) with actionable alerting.',
      'Harden cloud security posture, secrets management, and network isolation.',
    ],
    requirements: [
      '2–4 years of hands-on experience in DevOps, SRE, or Cloud Infrastructure engineering.',
      'Production experience with AWS or GCP, Terraform / AWS CDK, Docker, and Kubernetes.',
      'Strong scripting skills in Bash, Python, or Go for operational automation.',
      'Proven experience debugging latency, networking, TLS, and container runtime issues.',
    ],
    stack: ['AWS / GCP', 'Kubernetes (EKS/GKE)', 'Terraform / CDK', 'CI/CD', 'Prometheus & Grafana', 'Python / Bash'],
  },
  {
    id: 'senior-devops-engineer',
    title: 'Senior DevOps / Platform Engineer',
    category: 'DevOps Engineer',
    experience: '4–8 Years',
    filterKey: '4-8',
    location: 'Remote • India / Global',
    type: 'Full-Time',
    summary:
      'Lead platform reliability, multi-region cloud infrastructure, service mesh networking, and AI-assisted DevOps workflows for high-scale production systems.',
    responsibilities: [
      'Architect and scale multi-environment Kubernetes platforms (EKS/GKE), GitOps workflows (ArgoCD), and service meshes (Istio).',
      'Lead legacy-to-cloud-native modernization initiatives with zero-downtime cutover strategies.',
      'Establish FinOps cost optimization, SLO/SLI frameworks, and automated incident response.',
      'Embed DevSecOps gates (SAST, DAST, container signing, IAM governance) into developer workflows.',
      'Mentor junior and mid-level DevOps engineers through design reviews and pairing.',
    ],
    requirements: [
      '4–8 years of production experience in DevOps, Platform Engineering, or Site Reliability Engineering.',
      'Deep expertise in AWS and/or GCP, Kubernetes internals, Terraform/CDK, and distributed systems networking.',
      'Track record of improving deployment velocity, uptime, and cloud cost efficiency.',
      'Strong ownership mindset and ability to partner directly with engineering leadership.',
    ],
    stack: ['Kubernetes', 'Istio / ArgoCD', 'AWS CDK / Terraform', 'Multi-Cloud', 'DevSecOps', 'FinOps'],
  },
  {
    id: 'cloud-devops-architect',
    title: 'Cloud & DevOps Architect',
    category: 'Architect',
    experience: '8–12 Years',
    filterKey: '8-12',
    location: 'Remote • India / Global',
    type: 'Full-Time / Principal',
    summary:
      'Define enterprise cloud architecture, modernization roadmaps, MLOps platforms, and engineering governance across client and internal systems.',
    responsibilities: [
      'Lead end-to-end cloud architecture, legacy monolith decomposition, and multi-cloud / hybrid strategies.',
      'Design high-availability, compliant infrastructure blueprints across AWS, GCP, and Kubernetes.',
      'Guide technical discovery with CTOs/VPs of Engineering and translate business goals into concrete architecture RFCs.',
      'Establish reference architectures for AI/MLOps pipelines, observability, disaster recovery, and zero-trust security.',
      'Review critical production designs and mentor engineering leads across teams.',
    ],
    requirements: [
      '8–12 years of experience across software engineering, cloud architecture, and DevOps/SRE leadership.',
      'Proven track record architecting large-scale production systems across AWS, GCP, or Azure.',
      'Deep knowledge of Kubernetes, IaC at scale, distributed databases, security compliance, and cost governance.',
      'Executive-level communication skills for writing clear ADRs, proposals, and architecture reviews.',
    ],
    stack: ['Enterprise Architecture', 'AWS & GCP', 'Kubernetes', 'IaC Governance', 'MLOps', 'Zero-Trust Security'],
  },
];

const FILTERS = [
  { key: 'all', label: 'All Open Roles' },
  { key: 'fresher', label: 'Fresher / Intern (0–1 Yrs)' },
  { key: '2-4', label: '2–4 Years' },
  { key: '4-8', label: '4–8 Years' },
  { key: '8-12', label: '8–12 Years' },
];

const Careers = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedRoleId, setExpandedRoleId] = useState('devops-engineer-mid');

  useEffect(() => {
    document.title = 'Careers | DevOpsWithAI — DevOps Engineer, Architect & Intern Roles';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Open roles at DevOpsWithAI for DevOps & Cloud Interns, Freshers, DevOps Engineers (2-4 & 4-8 years), and Cloud & DevOps Architects (8-12 years).'
      );
    }
    window.scrollTo(0, 0);
  }, []);

  const visibleRoles =
    activeFilter === 'all' ? ROLES : ROLES.filter((role) => role.filterKey === activeFilter);

  const toggleRole = (id) => {
    setExpandedRoleId((prev) => (prev === id ? null : id));
  };

  return (
    <div style={{ paddingTop: '110px', paddingBottom: '6rem' }}>
      <section className="container" style={{ marginBottom: '3.5rem' }}>
        <span className="mono-label">CAREERS // ROLLING APPLICATIONS</span>
        <h1 className="text-display" style={{ maxWidth: '820px', marginBottom: '1.25rem' }}>
          Build Production Systems With Us
        </h1>
        <p
          style={{
            fontSize: '1.1rem',
            color: 'var(--color-text-secondary)',
            maxWidth: '720px',
            marginBottom: '2rem',
          }}
        >
          We hire year-round across every stage of engineering—from curious freshers and interns
          learning real cloud workflows to experienced DevOps engineers and principal architects.
          All listed positions remain open for rolling applications.
        </p>

        {/* Filter Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.key);
                  const nextList =
                    filter.key === 'all'
                      ? ROLES
                      : ROLES.filter((r) => r.filterKey === filter.key);
                  if (nextList.length > 0 && !nextList.some((r) => r.id === expandedRoleId)) {
                    setExpandedRoleId(nextList[0].id);
                  }
                }}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  padding: '0.55rem 1rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  border: isActive
                    ? '1px solid var(--color-accent)'
                    : '1px solid var(--color-border)',
                  background: isActive ? 'var(--color-accent)' : 'var(--color-bg-secondary)',
                  color: isActive ? 'var(--color-bg-primary)' : 'var(--color-text-secondary)',
                  transition: 'all 0.2s ease',
                }}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Editorial Ledger List of Roles */}
      <section className="container">
        <div
          style={{
            borderTop: '1px solid var(--color-border)',
          }}
        >
          {visibleRoles.map((role, index) => {
            const isOpen = expandedRoleId === role.id;
            const mailSubject = encodeURIComponent(
              `Application: ${role.title} (${role.experience})`
            );
            const mailBody = encodeURIComponent(
              `Hi Abhishek,\n\nI would like to apply for the ${role.title} (${role.experience}) role at DevOpsWithAI.\n\nGitHub / LinkedIn:\nResume link:\nBrief note on relevant work:\n`
            );

            return (
              <div
                key={role.id}
                style={{
                  borderBottom: '1px solid var(--color-border)',
                  background: isOpen ? 'var(--color-bg-secondary)' : 'transparent',
                  transition: 'background 0.2s ease',
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleRole(role.id)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    padding: '1.75rem 1.25rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1.5rem',
                    flexWrap: 'wrap',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <div style={{ minWidth: '240px', flex: '1 1 320px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        flexWrap: 'wrap',
                        marginBottom: '0.5rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      <span>0{index + 1}</span>
                      <span>•</span>
                      <span>{role.category}</span>
                      <span>•</span>
                      <span
                        style={{
                          padding: '0.15rem 0.55rem',
                          border: '1px solid var(--color-border-strong)',
                          borderRadius: '3px',
                          color: 'var(--color-text-primary)',
                        }}
                      >
                        {role.experience}
                      </span>
                    </div>
                    <h2 style={{ fontSize: '1.65rem', marginBottom: '0.35rem' }}>{role.title}</h2>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1.25rem',
                        flexWrap: 'wrap',
                        fontSize: '0.88rem',
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <MapPin size={14} /> {role.location}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Briefcase size={14} /> {role.type}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {isOpen ? 'Hide JD' : 'View JD'}
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: '0 1.25rem 2.25rem',
                      borderTop: '1px solid var(--color-border)',
                    }}
                  >
                    <p
                      style={{
                        marginTop: '1.5rem',
                        marginBottom: '1.75rem',
                        fontSize: '1.05rem',
                        color: 'var(--color-text-primary)',
                        maxWidth: '820px',
                      }}
                    >
                      {role.summary}
                    </p>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                        marginBottom: '1.75rem',
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.8rem',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: 'var(--color-text-secondary)',
                            marginBottom: '1rem',
                          }}
                        >
                          Key Responsibilities
                        </h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                          {role.responsibilities.map((item, i) => (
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
                            fontSize: '0.8rem',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: 'var(--color-text-secondary)',
                            marginBottom: '1rem',
                          }}
                        >
                          Requirements &amp; Qualifications
                        </h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                          {role.requirements.map((item, i) => (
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
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                        marginBottom: '1.75rem',
                      }}
                    >
                      {role.stack.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.75rem',
                            padding: '0.3rem 0.7rem',
                            border: '1px solid var(--color-border)',
                            borderRadius: '3px',
                            color: 'var(--color-text-secondary)',
                            background: 'var(--color-bg-primary)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                      <a
                        href={`mailto:mr.abhishekpathak@gmail.com?subject=${mailSubject}&body=${mailBody}`}
                        className="btn btn-primary"
                        style={{ padding: '0.75rem 1.5rem', gap: '0.5rem' }}
                      >
                        <Mail size={16} /> Apply for {role.title}
                      </a>
                      <a
                        href="https://www.linkedin.com/in/abhishekpathakk9/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                        style={{ padding: '0.75rem 1.5rem', gap: '0.4rem' }}
                      >
                        Message on LinkedIn <ArrowUpRight size={16} />
                      </a>
                      <Link
                        to="/#contact"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.8rem',
                          color: 'var(--color-text-secondary)',
                          textDecoration: 'underline',
                        }}
                      >
                        Or use the contact form
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Careers;
