import type { CapabilityGroup } from '@/types'

export const capabilities: CapabilityGroup[] = [
  {
    group: 'Web & Application Development',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Angular'],
    examples: 'Responsive web apps, portals, dashboards, admin interfaces',
  },
  {
    group: 'Backend & API Engineering',
    items: ['Python', 'Django', 'Node.js', 'Express', 'Go', 'PHP / Laravel', 'Java / Spring Boot', 'REST APIs', 'WebSockets'],
    examples: 'Backend services, workflow automation, API design and integration',
  },
  {
    group: 'Cloud & Infrastructure',
    items: ['AWS Lambda', 'API Gateway', 'ECS Fargate', 'RDS', 'S3', 'DynamoDB', 'IAM', 'CloudWatch', 'AWS IoT Core'],
    examples: 'Serverless architectures, containerised deployments, cloud hosting',
  },
  {
    group: 'DevOps & Delivery',
    items: ['Docker', 'Terraform', 'AWS SAM', 'CloudFormation', 'CI/CD Pipelines', 'Infrastructure as Code'],
    examples: 'Deployment automation, release pipelines, infrastructure provisioning',
  },
  {
    group: 'Data & Storage',
    items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Redis', 'Elasticsearch', 'Supabase', 'Snowflake'],
    examples: 'Relational data modelling, search, caching, data migration',
  },
  {
    group: 'AI & Intelligent Automation',
    items: ['Google Gemini', 'Amazon Bedrock', 'RAG', 'Tesseract OCR', 'Document Processing', 'NLP'],
    examples: 'AI-assisted querying, document extraction, knowledge discovery',
  },
  {
    group: 'Security & Access Management',
    items: ['JWT', 'RBAC', 'HTTP-only Cookies', 'TLS / SSL', 'OWASP-aligned practices', 'PII sanitisation', 'POPIA-aware design'],
    examples: 'Authentication, authorisation, secure API patterns, audit logging',
  },
]
