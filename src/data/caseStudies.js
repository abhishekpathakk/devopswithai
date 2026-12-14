// Shared by the home page ("Selected work") and /case-studies.
// Written as short stories: the situation, what was done, what changed.
// Keep claims to what can be backed up; add real numbers here when available.
export const CASE_STUDIES = [
  {
    id: 'retail-legacy-modernization',
    industry: 'Retail and e-commerce',
    title: 'Moving a retail monolith to Kubernetes without a risky cutover',
    situation:
      'A high-traffic retail platform ran on tightly coupled virtual machines. Releases were slow and manual, and the system struggled during peak sales.',
    work: [
      'Put a routing layer in front of the monolith and moved checkout, catalog and inventory out one service at a time.',
      'Ran the new services on managed Kubernetes (EKS and GKE) with autoscaling.',
      'Replaced hand-built servers with AWS CDK and Terraform, and added CI/CD checks, canary releases and tracing.',
    ],
    result:
      'Core customer-facing services moved over without downtime. Every environment is now built from code, and each release has a tested way back.',
  },
  {
    id: 'logistics-platform-idp',
    industry: 'Logistics and supply chain',
    title: 'One delivery platform for teams spread across many cloud accounts',
    situation:
      'Teams kept their own deployment scripts across several cloud accounts. Environments drifted apart, and a new service took a long time to reach production.',
    work: [
      'Standardized container builds with security scanning, dependency checks and image signing.',
      'Moved deployments to GitOps with ArgoCD, promoting the same build from one environment to the next.',
      'Centralized secrets and least-privilege access, and added Prometheus and Grafana dashboards tied to service goals.',
    ],
    result:
      'Dev, staging and production stopped drifting. Teams can set up a new service themselves with security already in place, and incidents are quicker to trace.',
  },
  {
    id: 'ai-assisted-mvp-delivery',
    industry: 'SaaS product',
    title: 'Taking an early product from idea to a production launch',
    situation:
      'A small product team needed a real web application, with clean APIs, sign-in and cloud hosting, rather than a demo that would have to be rebuilt.',
    work: [
      'Wrote the product spec and API contracts before any application code.',
      'Built a React front end and a serverless back end with automated tests.',
      'Deployed behind CloudFront with automatic SSL, monitoring and sensible cost limits.',
    ],
    result:
      'The product launched with preview and production deployments from day one, and a structure that can grow after launch.',
  },
];
