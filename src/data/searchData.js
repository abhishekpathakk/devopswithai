import { PROFILE } from './profile.js';
const allSearchData = [
  {
    id: "services",
    title: "All services",
    description: "DevOps and cloud, migration, legacy app and website modernization, app and MVP development, AI integration, MLOps and DataOps.",
    category: "Services",
    tags: ["Services", "Consulting", "DevOps", "Cloud", "Modernization", "AI", "MLOps", "DataOps"],
    level: "Services",
    path: "/services"
  },
  {
    id: "modernization-lab",
    title: "Modernization lab",
    description: "Explore five end-to-end engineering blueprints: Legacy to Cloud-Native, Idea to MVP, Monolith to Modular, Manual to CI/CD, and Traditional Infra to IaC.",
    category: "Modernization Lab",
    tags: ["Modernization Lab", "Blueprints", "Legacy", "MVP", "CI/CD", "IaC"],
    level: "Showcase",
    path: "/modernization-lab"
  },
  {
    id: "case-studies",
    title: "Case studies",
    description: "Representative engineering engagements across zero-downtime retail legacy modernization, unified Kubernetes delivery platforms, and spec-driven AI MVPs.",
    category: "Case Studies",
    tags: ["Case Studies", "Strangler Fig", "Kubernetes", "ArgoCD", "GitOps", "Retail", "Logistics"],
    level: "Architecture",
    path: "/case-studies"
  },
  {
    id: "app-development",
    title: "Application development",
    description: "Build full-stack web applications and business platforms faster with structured specs, automated testing, and production CI/CD.",
    category: "Core Offering",
    tags: ["Full-Stack", "Web Apps", "APIs", "Testing", "CI/CD"],
    level: "Production",
    path: "/services/app-development"
  },
  {
    id: "modernization",
    title: "Legacy application modernization",
    description: "Transform monolithic, outdated applications into modular, containerized, cloud-native systems with zero-downtime migration pipelines.",
    category: "Core Offering",
    tags: ["Legacy Modernization", "Refactoring", "Containers", "Microservices", "AWS CDK"],
    level: "Enterprise",
    path: "/services/modernization"
  },
  {
    id: "rapid-mvp",
    title: "Rapid prototyping and MVP development",
    description: "Convert business ideas into functional, testable MVPs quickly without accumulating throwaway boilerplate.",
    category: "Core Offering",
    tags: ["MVP", "Prototyping", "Validation", "Full-Stack"],
    level: "Startup / Product",
    path: "/services/rapid-mvp"
  },
  {
    id: "devops-cloud",
    title: "DevOps and cloud engineering",
    description: "Infrastructure as Code, CI/CD automation, Kubernetes orchestration, AWS/Azure/GCP cloud modernization, observability, and DevSecOps.",
    category: "Core Offering",
    tags: ["DevOps", "IaC", "Kubernetes", "AWS", "Azure", "GCP", "DevSecOps"],
    level: "Production",
    path: "/services/devops-cloud"
  },
  {
    id: "ai",
    title: "AI integration",
    description: "Integrate RAG, LLM workflows, and intelligent automation into production apps with strict evaluation and security guardrails.",
    category: "AI Engineering",
    tags: ["AI", "RAG", "Automation", "Security"],
    level: "Advanced",
    path: "/services/ai"
  },
  {
    id: "mlops",
    title: "MLOps",
    description: "Automated CI/CT pipelines for model training, orchestration, drift detection, and low-latency Kubernetes model serving.",
    category: "MLOps",
    tags: ["MLOps", "Kubernetes", "Automation", "Pipelines"],
    level: "Advanced",
    path: "/services/mlops"
  },
  {
    id: "dataops",
    title: "DataOps with Databricks and Airflow",
    description: "Resilient data pipelines, lakehouse architectures, Kafka/Spark streaming, and Apache Airflow orchestration with automated data quality checks.",
    category: "DataOps",
    tags: ["DataOps", "Databricks", "Apache Airflow", "Lakehouse", "Kafka", "Spark"],
    level: "Advanced",
    path: "/services/dataops"
  },
  {
    id: "db-migration",
    title: "Database migration and modernization",
    description: "Low-downtime database migrations to Cloud SQL, AWS RDS, and Cloud Spanner with CDC replication, schema refactoring, and integrity checks.",
    category: "Database Engineering",
    tags: ["Database Migration", "CDC", "Cloud SQL", "RDS", "Cloud Spanner", "Schema Modernization"],
    level: "Enterprise",
    path: "/services/db-migration"
  },
  {
    id: "cloud-migration",
    title: "Cloud and workload migration",
    description: "Migrate and refactor workloads across AWS, Azure, and GCP with containerized architectures, Infrastructure as Code, cost optimization, and least-privilege IAM.",
    category: "Cloud Migration",
    tags: ["Multi-Cloud", "AWS", "Azure", "GCP", "Workload Refactoring", "IAM", "FinOps"],
    level: "Enterprise",
    path: "/services/cloud-migration"
  },
  {
    id: "industrial-training",
    title: "Industrial training",
    description: "Get industry-ready with live projects, real GCP/AWS infrastructure, and direct mentorship by Abhishek Pathak.",
    category: "Training",
    tags: ["Industrial Training", "Mentorship", "DevOps Course"],
    level: "All Levels",
    path: "/industrial-training"
  },
  {
    id: "student-portal",
    title: "Student portal",
    description: "Interactive student showcase featuring cohort leaderboard, recent company interview questions, 4-phase interview crack plan, and a simulated Kubernetes lab sandbox.",
    category: "Student Portal",
    tags: ["Student Portal", "Leaderboard", "Company Interview Questions", "Interview Crack Plan", "Kubernetes Lab", "kubectl Sandbox"],
    level: "Interactive Showcase",
    path: "/student-portal"
  },
  {
    id: "careers",
    title: "Careers",
    description: "Remote engineering roles across DevOps & Cloud Interns, Associate DevOps Engineers, Senior Platform Engineers, and Cloud & DevOps Architects.",
    category: "Careers",
    tags: ["Careers", "Jobs", "DevOps Intern", "DevOps Engineer", "Platform Engineer", "Cloud Architect", "Remote"],
    level: "Hiring",
    path: "/careers"
  },
  {
    id: "about",
    title: "About Abhishek Pathak",
    description: `Meet Abhishek Pathak, ${PROFILE.role}, with ${PROFILE.experience} of experience across ${PROFILE.industries} platforms.`,
    category: "About",
    tags: ["Abhishek Pathak", "Founder", "Experience", "Profile"],
    level: "Profile",
    path: "/about"
  }
];

export const searchData = import.meta.env.VITE_HIDE_STUDENT_PORTAL === 'true'
  ? allSearchData.filter((item) => item.id !== 'student-portal')
  : allSearchData;
