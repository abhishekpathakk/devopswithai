import { PROFILE } from '../data/profile.js';
import { servicesData } from '../data/servicesData.js';

export const SITE_URL = 'https://www.devopswithai.in';
export const SITE_NAME = 'DevOpsWithAI';
export const DEFAULT_OG_IMAGE = 'https://www.devopswithai.in/website-preview.png';
export const DEFAULT_OG_IMAGE_ALT = 'DevOpsWithAI — Abhishek Pathak | AI-Driven Software Engineering, Modernization & Cloud DevOps';

const FOUNDER_PERSON = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: PROFILE.name,
  url: `${SITE_URL}/about`,
  jobTitle: PROFILE.title,
  description:
    `${PROFILE.role} with ${PROFILE.experience} of experience modernizing ${PROFILE.industries} platforms, specializing in AWS CDK, Kubernetes, multi-cloud and production MLOps.`,
  email: `mailto:${PROFILE.email}`,
  sameAs: [PROFILE.linkedin],
  worksFor: {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
  },
};

const ORGANIZATION_ENTITY = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: DEFAULT_OG_IMAGE,
  founder: { '@id': `${SITE_URL}/#person` },
  sameAs: ['https://www.linkedin.com/in/abhishekpathakk9/'],
};

const SERVICE_KEYWORDS_BY_ID = {
  'app-development':
    'AI-Driven Application Development, Full-Stack Web Applications, REST GraphQL APIs, Automated Testing, Production CI/CD, Abhishek Pathak, DevOpsWithAI',
  modernization:
    'Legacy Application Modernization, Monolith to Cloud-Native Migration, Microservices Refactoring, Containerization, AWS CDK, Zero-Downtime Cutover, DevOpsWithAI',
  'rapid-mvp':
    'Rapid Prototyping, MVP Development, Startup Product Engineering, Technical Specification, Cloud-Ready MVP, DevOpsWithAI',
  'devops-cloud':
    'AI-Driven DevOps, Cloud Engineering Consultant, AWS CDK, Terraform, Kubernetes EKS GKE, CI/CD Automation, DevSecOps, Multi-Cloud, DevOpsWithAI',
  ai:
    'AI Integration, RAG Pipelines, LLM Engineering Systems, Workflow Automation, AI Evaluation Guardrails, Production AI APIs, DevOpsWithAI',
  mlops:
    'End-to-End MLOps, CI/CT ML Pipelines, Model Drift Detection, Kubernetes Model Serving, Feature Store, DevOpsWithAI',
  dataops:
    'DataOps, Databricks Lakehouse, Apache Airflow Orchestration, Kafka Spark Streaming Pipelines, Data Governance, DevOpsWithAI',
  'db-migration':
    'Database Migration, Zero-Downtime CDC Migration, Schema Modernization, AWS RDS, Google Cloud SQL, Cloud Spanner, DevOpsWithAI',
  'cloud-migration':
    'Multi-Cloud Migration, Workload Refactoring, AWS Azure GCP Migration, Cloud Cost Optimization, Least-Privilege IAM, DevOpsWithAI',
};

const MODERNIZATION_BLUEPRINTS = [
  {
    name: 'Legacy Application to Modern Cloud-Native Application',
    description:
      'Transform VM-bound legacy apps into containerized cloud-native platforms with multi-stage Docker builds, managed databases, and zero-downtime blue/green or canary cutovers.',
  },
  {
    name: 'Business Requirement to Functional MVP',
    description:
      'Translate raw business goals into structured technical specifications, interactive React UI, typed APIs, managed databases, and automated CI/CD preview environments.',
  },
  {
    name: 'Monolithic Application to Modular Architecture',
    description:
      'Map domain boundaries with static analysis and extract decoupled, independently deployable module and service boundaries using an incremental strangler-fig plan.',
  },
  {
    name: 'Manual Deployment to Automated CI/CD',
    description:
      'Replace ad-hoc manual deployment steps with versioned CI/CD pipelines featuring automated tests, security scanning, immutable artifact tagging, and rollback triggers.',
  },
  {
    name: 'Traditional Infrastructure to Infrastructure as Code',
    description:
      'Codify click-ops cloud console setups into modular AWS CDK or Terraform templates with least-privilege IAM, plan previews, and drift detection.',
  },
];

const CASE_STUDIES_DATA = [
  {
    name: 'Incremental Monolith-to-Cloud-Native Migration Without Downtime',
    description:
      'Retail & E-Commerce legacy modernization using a Strangler Fig routing layer, EKS/GKE Kubernetes autoscaling, AWS CDK/Terraform IaC, and OpenTelemetry observability.',
  },
  {
    name: 'Unified CI/CD & Multi-Environment Kubernetes Delivery Platform',
    description:
      'Logistics & Supply Chain platform engineering with SAST/image signing pipelines, GitOps ArgoCD environment promotion, least-privilege IAM, and Prometheus/Grafana SLO dashboards.',
  },
  {
    name: 'Spec-Driven MVP & Production Cloud Launch for an AI Workflow Product',
    description:
      'SaaS & AI rapid engineering delivering clean API contracts, modular React + serverless/containerized backend, automated tests, and CloudFront CDN hosting.',
  },
];

const CAREER_ROLES = [
  {
    id: 'devops-intern',
    title: 'DevOps & Cloud Intern',
    experience: 'Fresher (0-1 Years)',
    employmentType: 'INTERN',
    description:
      'Learn production cloud engineering from the ground up by assisting with CI/CD pipelines, Docker containerization, Linux administration, and Infrastructure as Code alongside senior engineers.',
  },
  {
    id: 'devops-engineer-fresher',
    title: 'Associate DevOps Engineer',
    experience: 'Fresher (0-1 Years)',
    employmentType: 'FULL_TIME',
    description:
      'Entry-level production engineering role for freshers with strong fundamentals in Linux, Docker containers, Kubernetes, GitHub Actions, Terraform, and AWS or GCP.',
  },
  {
    id: 'devops-engineer-mid',
    title: 'DevOps Engineer',
    experience: '2-4 Years',
    employmentType: 'FULL_TIME',
    description:
      'Own end-to-end CI/CD automation, EKS/GKE Kubernetes operations, Terraform/AWS CDK Infrastructure as Code, and Prometheus/Grafana observability for product and client engineering teams.',
  },
  {
    id: 'senior-devops-engineer',
    title: 'Senior DevOps / Platform Engineer',
    experience: '4-8 Years',
    employmentType: 'FULL_TIME',
    description:
      'Lead platform reliability, multi-region Kubernetes (EKS/GKE), Istio/ArgoCD GitOps workflows, FinOps, DevSecOps gates, and legacy-to-cloud-native modernization initiatives.',
  },
  {
    id: 'cloud-devops-architect',
    title: 'Cloud & DevOps Architect',
    experience: '8-12 Years',
    employmentType: 'FULL_TIME',
    description:
      'Define enterprise cloud architecture, legacy monolith decomposition roadmaps, MLOps reference platforms, zero-trust security, and engineering governance across AWS and GCP.',
  },
];

const STATIC_ROUTES = [
  {
    path: '/',
    title: `Abhishek Pathak | ${PROFILE.title} — DevOps with AI`,
    description:
      'AI-driven software engineering, legacy application modernization, rapid MVP development, and production DevOps & cloud architecture by Abhishek Pathak.',
    keywords:
      'Abhishek Pathak, DevOps with AI, AI-Driven Software Engineering, Legacy Application Modernization, Rapid MVP, AWS CDK, Kubernetes, Cloud Engineering, CI/CD, MLOps',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '1.0',
    robots: 'index, follow',
  },
  {
    path: '/about',
    title: `About Abhishek Pathak | ${PROFILE.title} — DevOpsWithAI`,
    description:
      `Abhishek Pathak, ${PROFILE.role} and founder of DevOpsWithAI, with ${PROFILE.experience} modernizing ${PROFILE.industries} platforms across AWS, GCP and Kubernetes.`,
    keywords:
      'Abhishek Pathak, DevOps engineer, software modernization, AWS CDK, Kubernetes GKE EKS, Google Cloud Platform, Cloud Spanner, MLOps, DevOpsWithAI',
    ogType: 'profile',
    changefreq: 'monthly',
    priority: '0.85',
    robots: 'index, follow',
  },
  {
    path: '/modernization-lab',
    title: 'Modernization Lab | Worked Examples by Abhishek Pathak — DevOpsWithAI',
    description:
      'Explore five end-to-end engineering blueprints by Abhishek Pathak: Legacy to Cloud-Native, Business Requirement to MVP, Monolith to Modular, Manual to CI/CD, and Traditional Infra to IaC.',
    keywords:
      'AI-Driven Modernization Lab, Legacy Modernization Blueprints, Monolith to Modular, CI/CD Automation, Infrastructure as Code, AWS CDK, Terraform, DevOpsWithAI',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.9',
    robots: 'index, follow',
  },
  {
    path: '/industrial-training',
    title: 'DevOps, Cloud, Data & AI Training Programs | Live Online, ₹6,999 — DevOpsWithAI',
    description:
      'Seven live online programs in cloud DevOps, full stack, cloud certifications, data analytics, data science, generative AI and digital marketing. Flat fee of ₹6,999, new batches twice a month, placement help by Abhishek Pathak.',
    keywords:
      'DevOps and AI Industrial Training India, AWS GCP Kubernetes Live Project Training, MLOps DataOps Training, Placement Assistance, Abhishek Pathak, DevOpsWithAI',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.85',
    robots: 'index, follow',
  },
  {
    path: '/student-portal',
    title: 'Student Portal | DevOps & AI Leaderboard, Interview Prep & K8s Lab — DevOpsWithAI',
    description:
      'Interactive DevOps & AI Student Portal showcase featuring cohort leaderboard, company interview questions, 4-phase interview crack plan, progress tracking, and a simulated Kubernetes lab sandbox.',
    keywords:
      'DevOps Student Portal, Kubernetes Lab Sandbox, DevOps Interview Questions, Interview Crack Plan, Cohort Leaderboard, DevOpsWithAI',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '0.85',
    robots: 'index, follow',
  },
  {
    path: '/careers',
    title: 'Careers | DevOpsWithAI — DevOps Engineer, Architect & Intern Roles',
    description:
      'Explore remote DevOps and Cloud engineering careers at DevOpsWithAI—from DevOps & Cloud Interns and Associate Engineers to Senior Platform Engineers and Cloud Architects.',
    keywords:
      'DevOps Engineer Jobs Remote India, Cloud & DevOps Architect Careers, DevOps Internships, Platform Engineer Jobs, DevOpsWithAI Careers',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '0.8',
    robots: 'index, follow',
  },
  {
    path: '/services',
    title: 'Services | DevOps, Cloud, Modernization, Data & AI — Abhishek Pathak',
    description:
      'Consulting and delivery by Abhishek Pathak: DevOps and cloud engineering, cloud and database migration, legacy app and website modernization, application and MVP development, AI integration, MLOps and DataOps.',
    keywords:
      'DevOps Consulting, Cloud Migration, Legacy Modernization, MVP Development, AI Integration, MLOps, DataOps, Abhishek Pathak, DevOpsWithAI',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.9',
    robots: 'index, follow',
  },
  {
    path: '/case-studies',
    title: 'Case Studies | Cloud Modernization & Platform Delivery — DevOpsWithAI',
    description:
      'Representative architecture case studies by Abhishek Pathak across zero-downtime retail legacy modernization, logistics Kubernetes delivery platforms, and spec-driven AI MVPs.',
    keywords:
      'Cloud Modernization Case Studies, Strangler Fig Migration, Kubernetes Delivery Platform, ArgoCD GitOps, Rapid MVP Architecture, DevOpsWithAI',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.85',
    robots: 'index, follow',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | DevOpsWithAI',
    description:
      'Privacy Policy for DevOpsWithAI (www.devopswithai.in) explaining how consultation, career application, and training enrollment data is collected and protected.',
    keywords: 'DevOpsWithAI Privacy Policy, Data Protection, Abhishek Pathak',
    ogType: 'website',
    changefreq: 'yearly',
    priority: '0.3',
    robots: 'index, follow',
  },
  {
    path: '/terms-of-service',
    title: 'Terms of Service | DevOpsWithAI',
    description:
      'Terms of Service for DevOpsWithAI (www.devopswithai.in) covering consulting engagements, Modernization Lab blueprints, industrial training, and acceptable use.',
    keywords: 'DevOpsWithAI Terms of Service, Consulting Terms, Abhishek Pathak',
    ogType: 'website',
    changefreq: 'yearly',
    priority: '0.3',
    robots: 'index, follow',
  },
];

const SERVICE_ROUTES = Object.entries(servicesData).map(([serviceId, service]) => {
  const featureTitles = service.features.map((feature) => feature.title).join(', ');
  return {
    path: `/services/${serviceId}`,
    serviceId,
    title: `${service.title} | Abhishek Pathak — DevOpsWithAI`,
    description: service.description,
    keywords:
      SERVICE_KEYWORDS_BY_ID[serviceId] ||
      `${service.title}, ${featureTitles}, Abhishek Pathak, DevOpsWithAI`,
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.9',
    robots: 'index, follow',
  };
});

const allSeoRoutes = [...STATIC_ROUTES, ...SERVICE_ROUTES];
export const SEO_ROUTES = import.meta.env?.VITE_HIDE_STUDENT_PORTAL === 'true'
  ? allSeoRoutes.filter((route) => route.path !== '/student-portal')
  : allSeoRoutes;

export const NOT_FOUND_SEO = {
  path: '/404',
  title: 'Page Not Found (404) | DevOpsWithAI',
  description:
    'The requested page could not be found on DevOpsWithAI. Explore AI-driven application development, legacy modernization, cloud engineering, and training.',
  keywords: 'DevOpsWithAI, 404, Page Not Found',
  ogType: 'website',
  changefreq: 'yearly',
  priority: '0.0',
  robots: 'noindex, nofollow',
};

const ROUTES_BY_PATH = new Map(SEO_ROUTES.map((route) => [route.path, route]));

export function normalizePathname(pathname = '/') {
  if (typeof pathname !== 'string' || pathname.length === 0) {
    return '/';
  }
  const withoutHash = pathname.split('#')[0];
  const withoutQuery = withoutHash.split('?')[0];
  if (withoutQuery === '' || withoutQuery === '/') {
    return '/';
  }
  const normalized = withoutQuery.replace(/\/+$/, '');
  return normalized.startsWith('/') ? normalized : `/${normalized}`;
}

export function getRouteSeo(pathname = '/') {
  const normalized = normalizePathname(pathname);
  return ROUTES_BY_PATH.get(normalized) || NOT_FOUND_SEO;
}

function buildBreadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function getStructuredData(pathname = '/') {
  const normalized = normalizePathname(pathname);
  const matchedRoute = ROUTES_BY_PATH.get(normalized);

  if (!matchedRoute) {
    return {
      '@context': 'https://schema.org',
      '@graph': [],
    };
  }

  if (normalized === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: SITE_NAME,
          description: matchedRoute.description,
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@type': 'ProfessionalService',
          '@id': `${SITE_URL}/#service`,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          image: DEFAULT_OG_IMAGE,
          description: matchedRoute.description,
          areaServed: 'Worldwide',
          founder: { '@id': `${SITE_URL}/#person` },
          knowsAbout: [
            'AI-Driven Software Engineering',
            'Legacy Application Modernization',
            'Rapid MVP Development',
            'DevOps & Cloud Engineering',
            'AWS CDK',
            'Terraform',
            'Kubernetes',
            'MLOps',
            'DataOps',
            'Database Migration',
            'Multi-Cloud Migration',
          ],
          sameAs: ['https://www.linkedin.com/in/abhishekpathakk9/'],
        },
        FOUNDER_PERSON,
      ],
    };
  }

  if (normalized === '/about') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        FOUNDER_PERSON,
        ORGANIZATION_ENTITY,
        buildBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]),
      ],
    };
  }

  if (normalized.startsWith('/services/')) {
    const serviceId = normalized.slice('/services/'.length);
    const service = servicesData[serviceId];
    if (!service) {
      return { '@context': 'https://schema.org', '@graph': [] };
    }
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${SITE_URL}${normalized}#service`,
          name: service.title,
          serviceType: service.title,
          description: service.description,
          url: `${SITE_URL}${normalized}`,
          areaServed: 'Worldwide',
          provider: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: SITE_URL,
            founder: {
              '@type': 'Person',
              name: 'Abhishek Pathak',
              url: `${SITE_URL}/about`,
            },
          },
        },
        buildBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: service.title, path: normalized },
        ]),
      ],
    };
  }

  if (normalized === '/modernization-lab') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/modernization-lab#page`,
          name: 'Modernization Lab',
          description: matchedRoute.description,
          url: `${SITE_URL}/modernization-lab`,
          mainEntity: { '@id': `${SITE_URL}/modernization-lab#blueprints` },
        },
        {
          '@type': 'ItemList',
          '@id': `${SITE_URL}/modernization-lab#blueprints`,
          name: 'Modernization worked examples',
          numberOfItems: MODERNIZATION_BLUEPRINTS.length,
          itemListElement: MODERNIZATION_BLUEPRINTS.map((bp, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: bp.name,
            description: bp.description,
            url: `${SITE_URL}/modernization-lab`,
          })),
        },
        buildBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Modernization Lab', path: '/modernization-lab' },
        ]),
      ],
    };
  }

  if (normalized === '/services') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/services#page`,
          name: 'Services',
          description: matchedRoute.description,
          url: `${SITE_URL}/services`,
          mainEntity: { '@id': `${SITE_URL}/services#list` },
        },
        {
          '@type': 'ItemList',
          '@id': `${SITE_URL}/services#list`,
          name: 'Services',
          numberOfItems: Object.keys(servicesData).length,
          itemListElement: Object.entries(servicesData).map(([id, service], index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: service.title,
            url: `${SITE_URL}/services/${id}`,
          })),
        },
        buildBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]),
      ],
    };
  }

  if (normalized === '/case-studies') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/case-studies#page`,
          name: 'Architecture & Delivery Case Studies',
          description: matchedRoute.description,
          url: `${SITE_URL}/case-studies`,
          mainEntity: { '@id': `${SITE_URL}/case-studies#studies` },
        },
        {
          '@type': 'ItemList',
          '@id': `${SITE_URL}/case-studies#studies`,
          name: 'Case Studies',
          numberOfItems: CASE_STUDIES_DATA.length,
          itemListElement: CASE_STUDIES_DATA.map((study, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: study.name,
            description: study.description,
            url: `${SITE_URL}/case-studies`,
          })),
        },
        buildBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
        ]),
      ],
    };
  }

  if (normalized === '/industrial-training') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Course',
          '@id': `${SITE_URL}/industrial-training#course`,
          name: 'Full-Stack DevOps & AI Industrial Training',
          description:
            'Live coding industrial training in DevOps, Cloud (AWS & GCP), Kubernetes, CQRS Multi-Cloud Migration, Enterprise GenAI RAG Pipelines, and Distributed DataOps Lakehouse architectures with mentorship by Abhishek Pathak.',
          url: `${SITE_URL}/industrial-training`,
          provider: {
            '@type': 'Organization',
            name: SITE_NAME,
            sameAs: SITE_URL,
          },
          instructor: {
            '@type': 'Person',
            name: 'Abhishek Pathak',
            url: `${SITE_URL}/about`,
          },
          courseMode: 'online',
          teaches: [
            'DevOps & Cloud Infrastructure (AWS, GCP)',
            'Kubernetes & Multi-Cloud Migration',
            'Enterprise RAG Pipelines (Python, LangChain, Pinecone)',
            'Distributed DataOps Lakehouse (Databricks, Apache Airflow)',
          ],
        },
        buildBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Industrial Training', path: '/industrial-training' },
        ]),
      ],
    };
  }

  if (normalized === '/careers') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/careers#page`,
          name: 'Careers at DevOpsWithAI',
          description: matchedRoute.description,
          url: `${SITE_URL}/careers`,
          mainEntity: { '@id': `${SITE_URL}/careers#jobs` },
        },
        {
          '@type': 'ItemList',
          '@id': `${SITE_URL}/careers#jobs`,
          name: 'Open Engineering Roles at DevOpsWithAI',
          numberOfItems: CAREER_ROLES.length,
          itemListElement: CAREER_ROLES.map((role, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'JobPosting',
              title: role.title,
              description: `${role.description} Experience level: ${role.experience}.`,
              datePosted: '2026-12-09',
              employmentType: role.employmentType,
              jobLocationType: 'TELECOMMUTE',
              applicantLocationRequirements: {
                '@type': 'Country',
                name: 'IN',
              },
              hiringOrganization: {
                '@type': 'Organization',
                name: SITE_NAME,
                sameAs: SITE_URL,
              },
              url: `${SITE_URL}/careers`,
            },
          })),
        },
        buildBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ]),
      ],
    };
  }

  if (normalized === '/student-portal') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/student-portal#webpage`,
          name: 'DevOps & AI Student Portal',
          description: matchedRoute.description,
          url: `${SITE_URL}/student-portal`,
          isPartOf: { '@id': `${SITE_URL}/#website` },
        },
        buildBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Student Portal', path: '/student-portal' },
        ]),
      ],
    };
  }

  // Legal pages (/privacy-policy, /terms-of-service)
  const label = normalized === '/privacy-policy' ? 'Privacy Policy' : 'Terms of Service';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${normalized}#webpage`,
        name: label,
        description: matchedRoute.description,
        url: `${SITE_URL}${normalized}`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      buildBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: label, path: normalized },
      ]),
    ],
  };
}
