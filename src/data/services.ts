import type { ServiceItem } from '@/types'

export const services: ServiceItem[] = [
  {
    id: 'custom-software',
    slug: 'custom-software',
    title: 'Custom Software & Digital Platforms',
    summary: 'Web applications, portals, dashboards and workflow systems built around your operational needs.',
    description:
      'We design and develop web systems, business applications, portals, dashboards and workflow platforms that address practical organisational needs. Every solution is shaped around your users, processes and operating environment.',
    capabilities: [
      'Requirements analysis and solution design',
      'Responsive web application development',
      'Business process and workflow automation',
      'Admin portals and operational dashboards',
      'Role-based access and user management',
      'API design, backend services and maintenance',
    ],
    icon: 'Monitor',
    serviceTag: 'custom-software',
    image: '/service-custom-software.png',
  },
  {
    id: 'cloud-engineering',
    slug: 'cloud-engineering',
    title: 'Cloud Engineering & Infrastructure',
    summary: 'Cloud architecture, deployment automation and infrastructure engineering on AWS.',
    description:
      'We design, deploy and improve cloud-hosted application environments. From serverless architectures to containerised deployments, we build infrastructure that is reliable, observable and cost-appropriate for your scale.',
    capabilities: [
      'Cloud architecture and application hosting',
      'AWS application services and serverless architectures',
      'Containerised application deployment',
      'Infrastructure as Code (Terraform, AWS SAM, CloudFormation)',
      'CI/CD pipelines and release automation',
      'Monitoring, logging, backup and operational practices',
    ],
    icon: 'Cloud',
    serviceTag: 'cloud-engineering',
    image: '/service-cloud-engineering.png',
  },
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    title: 'AI & Intelligent Automation',
    summary: 'Practical AI and automation to improve information access and operational processes.',
    description:
      'We implement AI-enabled solutions that help organisations find information faster, process documents automatically and automate repetitive workflows — with appropriate human oversight and data protection controls.',
    capabilities: [
      'AI-assisted information retrieval and knowledge discovery',
      'Retrieval-Augmented Generation (RAG)',
      'Document understanding and information extraction',
      'Natural-language interfaces to approved business data',
      'Workflow automation and human-in-the-loop review',
      'Data protection controls and responsible AI implementation',
    ],
    icon: 'Brain',
    serviceTag: 'ai-automation',
    image: '/service-ai-automation.png',
  },
  {
    id: 'systems-integration',
    slug: 'systems-integration',
    title: 'Systems Integration & API Engineering',
    summary: 'Connect platforms, services and data sources to improve information flow and reduce manual work.',
    description:
      'We integrate platforms, services and data sources so information moves reliably across your organisation. From REST APIs to event-driven pipelines, we reduce manual handoffs and keep your systems in sync.',
    capabilities: [
      'REST API design and implementation',
      'Third-party platform integration',
      'Payment and transaction workflow integration',
      'Event-driven processing and messaging',
      'Data synchronisation and migration',
      'Authentication and secure service-to-service communication',
    ],
    icon: 'GitMerge',
    serviceTag: 'systems-integration',
    image: '/service-devops.png',
  },
  {
    id: 'technology-consulting',
    slug: 'technology-consulting',
    title: 'Technology Consulting & Delivery',
    summary: 'Technical guidance and delivery support across the full software lifecycle.',
    description:
      'We provide technical leadership and delivery support from initial discovery through to handover. Whether you need architecture guidance, a codebase review or end-to-end delivery leadership, we work closely with your team to move projects forward.',
    capabilities: [
      'Technical discovery and requirements definition',
      'Architecture and technology assessment',
      'Technical planning and delivery leadership',
      'Codebase review and engineering improvement',
      'Security and maintainability reviews',
      'Technical documentation and knowledge transfer',
    ],
    icon: 'Lightbulb',
    serviceTag: 'technology-consulting',
    image: '/service-cybersecurity.png',
  },
]
