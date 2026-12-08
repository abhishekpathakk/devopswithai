export const servicesData = {
  "app-development": {
    title: "AI-Driven Application Development",
    description:
      "I design and build full-stack web applications and business platforms using AI-assisted engineering paired with strict architectural oversight, automated testing, and production CI/CD.",
    features: [
      {
        title: "Structured Requirements & Architecture",
        desc: "Generate, refine, and validate technical specifications, domain models, and system architecture before writing application code."
      },
      {
        title: "Full-Stack Frontend, Backend & APIs",
        desc: "Build responsive React/modern web interfaces, clean REST/GraphQL APIs, and resilient database integrations."
      },
      {
        title: "Automated Testing & Quality Gates",
        desc: "Every feature ships with unit, integration, and end-to-end test coverage plus static analysis and security checks."
      },
      {
        title: "Production Deployment Pipelines",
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
    title: "Legacy Application Modernization",
    description:
      "I transform monolithic, slow, and hard-to-maintain legacy systems into modular, cloud-native applications—bringing Lead DevOps rigor from enterprise environments to every refactoring engagement.",
    features: [
      {
        title: "Monolith Refactoring & Modularization",
        desc: "Decompose tangled legacy codebases into clean, maintainable modules—introducing microservices or event-driven patterns only where justified."
      },
      {
        title: "Database, API & Integration Modernization",
        desc: "Upgrade outdated schemas, replace brittle point-to-point integrations, and expose well-documented, versioned APIs."
      },
      {
        title: "Containerization & Cloud Migration",
        desc: "Package workloads in containers and migrate them to AWS, Azure, or GCP with Infrastructure as Code and zero-downtime cutover strategies."
      },
      {
        title: "Automated Regression Safety Nets",
        desc: "Build characterization and integration tests around legacy behavior before refactoring so business logic stays intact."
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
    title: "Rapid Prototyping & MVP Development",
    description:
      "I convert business ideas and product requirements into working, testable MVPs quickly—helping founders and teams validate real workflows without wasted engineering cycles.",
    features: [
      {
        title: "Idea to Working Prototype",
        desc: "Translate business goals and user flows into functional, interactive applications you can put in front of users fast."
      },
      {
        title: "Clean, Extensible Foundation",
        desc: "Even an MVP is structured with clean code boundaries and versioned APIs so it can evolve into production without a full rewrite."
      },
      {
        title: "Early Requirement Validation",
        desc: "Surface edge cases, data model gaps, and workflow bottlenecks early through working software rather than endless slide decks."
      },
      {
        title: "Cloud-Ready Hosting & CI/CD",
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
    title: "AI-Driven DevOps & Cloud Engineering",
    description:
      "Writing application code is only half the job. I engineer the Infrastructure as Code, CI/CD pipelines, Kubernetes orchestration, security automation, and observability required to run reliably in production.",
    features: [
      {
        title: "Infrastructure as Code (AWS CDK & Terraform)",
        desc: "Codify cloud networking, compute, and databases with repeatable, version-controlled templates and drift detection."
      },
      {
        title: "CI/CD & Release Automation",
        desc: "Automate builds, tests, container image scanning, and progressive rollouts with fast rollback readiness."
      },
      {
        title: "Kubernetes & Multi-Cloud Engineering",
        desc: "Architect and optimize workloads across AWS, Azure, and GCP (EKS, GKE, ECS, serverless) for resilience and cost efficiency."
      },
      {
        title: "DevSecOps & Observability",
        desc: "Embed vulnerability scanning, least-privilege IAM, structured logging, metrics, and alerting into every pipeline."
      }
    ],
    deliverables: [
      "Modular IaC repository (AWS CDK / Terraform)",
      "Automated CI/CD & DevSecOps pipeline definitions",
      "Container orchestration & autoscaling configuration",
      "Monitoring, alerting & rollback runbooks"
    ]
  },
  "ai": {
    title: "AI Integration & Engineering Systems",
    description:
      "I design and integrate practical AI capabilities—from RAG workflows to intelligent automation—directly into production applications with strict security, evaluation, and cost controls.",
    features: [
      { title: "RAG & Knowledge Workflows", desc: "Connect LLMs safely to your structured and unstructured business data with clear retrieval boundaries." },
      { title: "Workflow & Process Automation", desc: "Automate repetitive internal operations while keeping human review and auditability in the loop." },
      { title: "Evaluation & Guardrails", desc: "Test accuracy, latency, and failure modes systematically before shipping AI features to users." },
      { title: "Production API & Cloud Deployment", desc: "Serve AI capabilities behind resilient, rate-limited APIs with observability and cost tracking." }
    ],
    deliverables: [
      "AI integration architecture & data boundary design",
      "Production API endpoints with input/output guardrails",
      "Evaluation harness & regression checks",
      "Telemetry & usage monitoring"
    ]
  },
  "mlops": {
    title: "End-to-End MLOps Ecosystems",
    description:
      "I architect automated MLOps pipelines for training, validation, deployment, and monitoring so machine learning systems run reliably in production.",
    features: [
      { title: "Automated Training Pipelines", desc: "Continuous Integration and Continuous Training (CI/CT) for ML models." },
      { title: "Model Monitoring & Drift Detection", desc: "Proactively identify and resolve model degradation in real time." },
      { title: "Scalable Model Serving", desc: "Deploy models via low-latency endpoints using Kubernetes and container autoscaling." },
      { title: "Feature Store & Versioning", desc: "Centralize and version training datasets and features for reproducibility." }
    ],
    deliverables: [
      "Automated CI/CT pipeline definitions",
      "Containerized model serving infrastructure",
      "Drift & latency monitoring dashboards",
      "Model versioning & rollback workflow"
    ]
  },
  "dataops": {
    title: "DataOps: Databricks & Airflow",
    description:
      "I build resilient data pipelines and modern lakehouse architectures using Databricks and Apache Airflow so engineering and analytics teams have reliable data.",
    features: [
      { title: "Lakehouse Architecture", desc: "Unify data warehousing and data lakes for analytics and AI workloads." },
      { title: "Apache Airflow Orchestration", desc: "Design dependency-driven data workflows with clear alerting and retries." },
      { title: "Streaming Pipelines", desc: "Process event streams reliably with Kafka and Spark Structured Streaming." },
      { title: "Data Quality & Governance", desc: "Automate schema checks and data validation across every pipeline stage." }
    ],
    deliverables: [
      "Orchestrated ETL/ELT DAGs & lakehouse schemas",
      "Automated data quality & schema checks",
      "Pipeline failure alerting & retry policies",
      "Documentation & operational runbooks"
    ]
  },
  "db-migration": {
    title: "Database Migration & Modernization",
    description:
      "I plan and execute database migrations to modern cloud-native engines with schema validation, CDC replication, and rollback safety.",
    features: [
      { title: "Low-Downtime Migrations", desc: "Use Change Data Capture (CDC) and staged cutovers to protect business continuity." },
      { title: "Schema & Query Modernization", desc: "Refactor legacy relational schemas and tune indexes for cloud-native performance." },
      { title: "Cloud SQL, RDS & Spanner", desc: "Architect high-availability managed database setups across AWS and GCP." },
      { title: "Integrity & Performance Validation", desc: "Verify row counts, checksums, and query latency before and after cutover." }
    ],
    deliverables: [
      "Schema compatibility & migration plan",
      "CDC replication & cutover scripts",
      "Data integrity verification checks",
      "Post-migration performance tuning"
    ]
  },
  "cloud-migration": {
    title: "Multi-Cloud & Workload Migration",
    description:
      "I migrate and refactor workloads across AWS, Azure, and GCP—replacing brittle manual setups with cloud-native containers, IaC, and least-privilege IAM.",
    features: [
      { title: "Multi-Cloud Architecture", desc: "Design resilient, vendor-sensible topologies tailored to your operational needs." },
      { title: "Workload Refactoring", desc: "Move beyond lift-and-shift by containerizing and modernizing runtime dependencies." },
      { title: "Cloud Cost Optimization", desc: "Right-size compute, storage, and networking based on real workload patterns." },
      { title: "IAM & Network Security", desc: "Map identity, secrets, and VPC boundaries cleanly across cloud providers." }
    ],
    deliverables: [
      "Target cloud architecture & migration sequence",
      "Infrastructure as Code for target environment",
      "IAM, networking & secrets configuration",
      "Cutover checklist & rollback plan"
    ]
  }
};
