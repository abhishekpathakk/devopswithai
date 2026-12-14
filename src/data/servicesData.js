export const servicesData = {
  "app-development": {
    title: "Application development",
    summary: "Web applications and platforms built from a clear spec, with tests and CI/CD from day one.",
    description:
      "I design and build full-stack web applications and business platforms using AI-assisted engineering paired with strict architectural oversight, automated testing, and production CI/CD.",
    features: [
      {
        title: "Structured requirements and architecture",
        desc: "Generate, refine, and validate technical specifications, domain models, and system architecture before writing application code."
      },
      {
        title: "Full-stack front end, back end and APIs",
        desc: "Build responsive React/modern web interfaces, clean REST/GraphQL APIs, and resilient database integrations."
      },
      {
        title: "Automated testing and quality gates",
        desc: "Every feature ships with unit, integration, and end-to-end test coverage plus static analysis and security checks."
      },
      {
        title: "Production deployment pipelines",
        desc: "Automated CI/CD workflows, containerization, and observability so new applications launch ready for real traffic."
      }
    ],
    deliverables: [
      "Technical specification & architecture blueprint",
      "Production-grade frontend, backend & database integration",
      "Automated test suite & security scan gates",
      "CI/CD pipeline & cloud deployment configuration"
    ]
  },
  "modernization": {
    title: "Legacy application modernization",
    summary: "Turn slow, hard-to-change legacy applications and websites into systems your team can work on safely.",
    description:
      "I turn slow, hard-to-maintain legacy applications and websites into modular, cloud-native systems your team can change with confidence, one safe step at a time.",
    features: [
      {
        title: "Monolith refactoring and modularization",
        desc: "Decompose tangled legacy codebases into clean, maintainable modules—introducing microservices or event-driven patterns only where justified."
      },
      {
        title: "Database, API and integration modernization",
        desc: "Upgrade outdated schemas, replace brittle point-to-point integrations, and expose well-documented, versioned APIs."
      },
      {
        title: "Containerization and cloud migration",
        desc: "Package workloads in containers and migrate them to AWS, Azure, or GCP with Infrastructure as Code and zero-downtime cutover strategies."
      },
      {
        title: "Automated regression safety nets",
        desc: "Build characterization and integration tests around legacy behavior before refactoring so business logic stays intact."
      },
      {
        title: "Legacy website modernization",
        desc: "Move old PHP, WordPress or jQuery sites to a modern, fast front end with proper hosting, SEO and analytics, page by page and without losing search rankings."
      }
    ],
    deliverables: [
      "Legacy system audit & target modernization roadmap",
      "Refactored modular codebase & modernized APIs/schemas",
      "Containerized workloads & Infrastructure as Code",
      "Regression test suite & rollback-ready deployment pipeline"
    ]
  },
  "rapid-mvp": {
    title: "Rapid prototyping and MVP development",
    summary: "Get from an idea to a working, tested product that real users can try, without throwaway code.",
    description:
      "I convert business ideas and product requirements into working, testable MVPs quickly—helping founders and teams validate real workflows without wasted engineering cycles.",
    features: [
      {
        title: "Idea to working prototype",
        desc: "Translate business goals and user flows into functional, interactive applications you can put in front of users fast."
      },
      {
        title: "Clean, extensible foundation",
        desc: "Even an MVP is structured with clean code boundaries and versioned APIs so it can evolve into production without a full rewrite."
      },
      {
        title: "Early requirement validation",
        desc: "Surface edge cases, data model gaps, and workflow bottlenecks early through working software rather than endless slide decks."
      },
      {
        title: "Cloud-ready hosting and CI/CD",
        desc: "Deploy previews and staging environments automatically so stakeholders can test every iteration immediately."
      }
    ],
    deliverables: [
      "Functional MVP deployed to a live preview environment",
      "Clean source repository with documented setup",
      "Core user journeys with baseline validation & error handling",
      "Clear technical roadmap for post-MVP scaling"
    ]
  },
  "devops-cloud": {
    title: "DevOps and cloud engineering",
    summary: "CI/CD, infrastructure as code and Kubernetes, with AI-reviewed pull requests and human-approved releases.",
    description:
      "Writing application code is only half the job. I engineer the Infrastructure as Code, CI/CD pipelines, Kubernetes orchestration, security automation, and observability required to run reliably in production.",
    features: [
      {
        title: "Infrastructure as code (AWS CDK and Terraform)",
        desc: "Codify cloud networking, compute, and databases with repeatable, version-controlled templates and drift detection."
      },
      {
        title: "CI/CD and release automation",
        desc: "Automate builds, tests, container image scanning, and progressive rollouts with fast rollback readiness."
      },
      {
        title: "Kubernetes and multi-cloud engineering",
        desc: "Architect and optimize workloads across AWS, Azure, and GCP (EKS, GKE, ECS, serverless) for resilience and cost efficiency."
      },
      {
        title: "AI-reviewed pull requests, human-approved releases",
        desc: "An AI agent tests and reviews every pull request and suggests fixes; an engineer approves; the pipeline then deploys in stages and rolls back on its own if health checks fail."
      },
      {
        title: "DevSecOps and observability",
        desc: "Embed vulnerability scanning, least-privilege IAM, structured logging, metrics, and alerting into every pipeline."
      }
    ],
    deliverables: [
      "Modular IaC repository (AWS CDK / Terraform)",
      "Automated CI/CD & DevSecOps pipeline definitions",
      "AI pull-request review with human approval before every release",
      "Container orchestration & autoscaling configuration",
      "Monitoring, alerting & rollback runbooks"
    ]
  },
  "ai": {
    title: "AI integration",
    summary: "Add AI features to your product: retrieval, automation and guardrails, running reliably in production.",
    description:
      "I design and integrate practical AI capabilities—from RAG workflows to intelligent automation—directly into production applications with strict security, evaluation, and cost controls.",
    features: [
      { title: "RAG and knowledge workflows", desc: "Connect LLMs safely to your structured and unstructured business data with clear retrieval boundaries." },
      { title: "Workflow and process automation", desc: "Automate repetitive internal operations while keeping human review and auditability in the loop." },
      { title: "Evaluation and guardrails", desc: "Test accuracy, latency, and failure modes systematically before shipping AI features to users." },
      { title: "Production API and cloud deployment", desc: "Serve AI capabilities behind resilient, rate-limited APIs with observability and cost tracking." }
    ],
    deliverables: [
      "AI integration architecture & data boundary design",
      "Production API endpoints with input/output guardrails",
      "Evaluation harness & regression checks",
      "Telemetry & usage monitoring"
    ]
  },
  "mlops": {
    title: "MLOps",
    summary: "Train, deploy and monitor machine learning models like any other service.",
    description:
      "I architect automated MLOps pipelines for training, validation, deployment, and monitoring so machine learning systems run reliably in production.",
    features: [
      { title: "Automated training pipelines", desc: "Continuous Integration and Continuous Training (CI/CT) for ML models." },
      { title: "Model monitoring and drift detection", desc: "Proactively identify and resolve model degradation in real time." },
      { title: "Scalable model serving", desc: "Deploy models via low-latency endpoints using Kubernetes and container autoscaling." },
      { title: "Feature store and versioning", desc: "Centralize and version training datasets and features for reproducibility." }
    ],
    deliverables: [
      "Automated CI/CT pipeline definitions",
      "Containerized model serving infrastructure",
      "Drift & latency monitoring dashboards",
      "Model versioning & rollback workflow"
    ]
  },
  "dataops": {
    title: "DataOps with Databricks and Airflow",
    summary: "Reliable data pipelines and lakehouses on Databricks and Airflow.",
    description:
      "I build resilient data pipelines and modern lakehouse architectures using Databricks and Apache Airflow so engineering and analytics teams have reliable data.",
    features: [
      { title: "Lakehouse architecture", desc: "Unify data warehousing and data lakes for analytics and AI workloads." },
      { title: "Apache Airflow orchestration", desc: "Design dependency-driven data workflows with clear alerting and retries." },
      { title: "Streaming pipelines", desc: "Process event streams reliably with Kafka and Spark Structured Streaming." },
      { title: "Data quality and governance", desc: "Automate schema checks and data validation across every pipeline stage." }
    ],
    deliverables: [
      "Orchestrated ETL/ELT DAGs & lakehouse schemas",
      "Automated data quality & schema checks",
      "Pipeline failure alerting & retry policies",
      "Documentation & operational runbooks"
    ]
  },
  "db-migration": {
    title: "Database migration and modernization",
    summary: "Move and modernize databases with minimal downtime and verified data.",
    description:
      "I plan and execute database migrations to modern cloud-native engines with schema validation, CDC replication, and rollback safety.",
    features: [
      { title: "Low-downtime migrations", desc: "Use Change Data Capture (CDC) and staged cutovers to protect business continuity." },
      { title: "Schema and query modernization", desc: "Refactor legacy relational schemas and tune indexes for cloud-native performance." },
      { title: "Cloud SQL, RDS and Spanner", desc: "Architect high-availability managed database setups across AWS and GCP." },
      { title: "Integrity and performance validation", desc: "Verify row counts, checksums, and query latency before and after cutover." }
    ],
    deliverables: [
      "Schema compatibility & migration plan",
      "CDC replication & cutover scripts",
      "Data integrity verification checks",
      "Post-migration performance tuning"
    ]
  },
  "cloud-migration": {
    title: "Cloud and workload migration",
    summary: "Move workloads across AWS, Azure and GCP in safe stages, not a risky big-bang cutover.",
    description:
      "I migrate and refactor workloads across AWS, Azure, and GCP—replacing brittle manual setups with cloud-native containers, IaC, and least-privilege IAM.",
    features: [
      { title: "Multi-cloud architecture", desc: "Design resilient, vendor-sensible topologies tailored to your operational needs." },
      { title: "Workload refactoring", desc: "Move beyond lift-and-shift by containerizing and modernizing runtime dependencies." },
      { title: "Cloud cost optimization", desc: "Right-size compute, storage, and networking based on real workload patterns." },
      { title: "IAM and network security", desc: "Map identity, secrets, and VPC boundaries cleanly across cloud providers." }
    ],
    deliverables: [
      "Target cloud architecture & migration sequence",
      "Infrastructure as Code for target environment",
      "IAM, networking & secrets configuration",
      "Cutover checklist & rollback plan"
    ]
  }
};
