// Training programs. One flat fee, live online classes, two batches a month.
// Durations and topics are ours; edit here and every page that lists programs updates.
export const PROGRAM_FEE = '₹6,999';
export const BATCH_SCHEDULE =
  'New batches start twice a month, in the second and fourth week.';

export const PROGRAMS = [
  {
    id: 'cloud-devops-ai',
    track: 'Cloud and DevOps',
    name: 'Cloud DevOps engineering with AI',
    level: 'Beginner to job-ready',
    duration: '6 months',
    summary:
      'The core program. Start from Linux and finish able to build, ship and run applications on the cloud the way DevOps teams do at work.',
    topics: [
      'Linux, networking and shell scripting',
      'AWS, Azure and GCP fundamentals',
      'Docker, Kubernetes and Helm',
      'Terraform and infrastructure as code',
      'CI/CD with GitLab CI, GitHub Actions and ArgoCD',
      'Monitoring, and using AI assistants safely in day-to-day ops',
    ],
  },
  {
    id: 'full-stack-cloud-devops',
    track: 'Full stack and DevOps',
    name: 'Full stack development with cloud DevOps',
    level: 'Beginner to job-ready',
    duration: '8 months',
    summary:
      'Build web applications end to end, then deploy and run them yourself. For people who want to be the developer who also owns production.',
    topics: [
      'HTML, CSS, JavaScript and React',
      'Back-end APIs with Java and Spring Boot',
      'SQL and MongoDB',
      'Docker, Kubernetes and CI/CD for your own apps',
      'Deploying to AWS with monitoring and logs',
    ],
  },
  {
    id: 'multi-cloud-architect',
    track: 'Cloud certifications',
    name: 'Cloud architect: AWS, Azure and GCP certification prep',
    level: 'Intermediate',
    duration: '4 months',
    summary:
      'Exam-focused preparation for the main cloud certifications, taught alongside hands-on work so the certificate means something in an interview.',
    topics: [
      'AWS Cloud Practitioner (CLF-C02) and Solutions Architect Associate (SAA-C03)',
      'Azure Fundamentals (AZ-900) and Administrator (AZ-104)',
      'Google Cloud Associate Cloud Engineer',
      'Practice exams and doubt-clearing sessions',
    ],
  },
  {
    id: 'data-analytics-ai-cloud',
    track: 'Data and AI',
    name: 'Data analytics and AI with cloud',
    level: 'Beginner, no coding needed to start',
    duration: '6 months',
    summary:
      'Learn to work with data from scratch: query it, analyse it, present it, and add AI on top, with enough cloud to put your work into production.',
    topics: [
      'Python and SQL',
      'Power BI dashboards',
      'Machine learning basics',
      'Generative AI and retrieval (RAG)',
      'Running data workloads on AWS',
    ],
  },
  {
    id: 'data-science-ml-ai',
    track: 'Data and AI',
    name: 'Data science and machine learning with AI',
    level: 'Intermediate',
    duration: '8 months',
    summary:
      'A deeper program for analytics and ML roles, from statistics to deep learning, with how models are deployed and monitored in real teams.',
    topics: [
      'Python, data structures and statistics',
      'SQL and data preparation',
      'Machine learning and deep learning',
      'MLOps: deploying and monitoring models',
    ],
  },
  {
    id: 'generative-ai-engineering',
    track: 'Data and AI',
    name: 'Generative AI engineering: from LLMs to agents',
    level: 'Intermediate, Python needed',
    duration: '3 months',
    summary:
      'Build real applications on large language models: retrieval, tools, agents, and the testing and guardrails that keep them reliable.',
    topics: [
      'LLM APIs and prompt design',
      'LangChain and retrieval (RAG) with vector databases',
      'Open-source models with Hugging Face',
      'Agents, evaluation and guardrails',
      'Deploying AI apps to the cloud',
    ],
  },
  {
    id: 'digital-marketing-ai',
    track: 'Marketing',
    name: 'Digital marketing with AI',
    level: 'Beginner',
    duration: '3 months',
    summary:
      'Run paid ads, SEO and social media for a real business, using AI tools to work faster.',
    topics: [
      'Google Ads and Meta Ads',
      'SEO and content',
      'Social media marketing',
      'Analytics and reporting',
      'AI tools for marketing work',
    ],
  },
];

// From the placement list on the training page (20 recent students).
export const PLACEMENT_FACTS = {
  placedCount: 20,
  averagePackage: '6.6 LPA',
  packageRange: '5.2 to 8.5 LPA',
};
