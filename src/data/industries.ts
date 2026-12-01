import type { IndustryItem } from '@/types'

export const industries: IndustryItem[] = [
  {
    id: 'public-sector',
    title: 'Public Sector & Development Organisations',
    description:
      'Civic platforms, information hubs, participation tools and operational systems for government and development programmes.',
    problems: [
      'Communities lack accessible, plain-language information about participation opportunities',
      'Manual tracking of submissions, engagements and follow-up actions',
      'Disconnected systems make it hard to coordinate across teams and partners',
      'Platforms need to work on constrained mobile connections',
    ],
  },
  {
    id: 'fintech',
    title: 'Financial Services & Fintech',
    description:
      'Payment platforms, loan management systems, transaction workflows and financial operations tools built with security and compliance in mind.',
    problems: [
      'Legacy systems cannot support modern payment flows or real-time processing',
      'Manual reconciliation and settlement processes introduce errors and delays',
      'Fraud detection and KYC verification need to be embedded, not bolted on',
      'Regulatory and data protection requirements demand careful engineering',
    ],
  },
  {
    id: 'sme',
    title: 'Small & Medium Businesses',
    description:
      'Custom web platforms, workflow automation and integrations that help growing businesses operate more efficiently without enterprise-scale budgets.',
    problems: [
      'Off-the-shelf tools do not fit specific operational workflows',
      'Manual processes slow down teams and introduce errors',
      'Disconnected tools mean information lives in too many places',
      'Businesses need practical solutions they can manage themselves after handover',
    ],
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    description:
      'Client portals, document management, case tracking and operational dashboards for legal, consulting and advisory organisations.',
    problems: [
      'Client communication and document sharing relies on email and manual processes',
      'No central view of case or project status across the team',
      'Reporting takes time to compile and is often out of date',
      'Access control and confidentiality need to be built into the platform',
    ],
  },
  {
    id: 'modernisation',
    title: 'Organisations Modernising Manual Workflows',
    description:
      'Digital transformation for organisations moving from spreadsheets, paper-based processes or outdated systems to modern, maintainable platforms.',
    problems: [
      'Critical information is locked in spreadsheets or paper records',
      'Approval and review processes are slow and hard to track',
      'Staff spend significant time on tasks that could be automated',
      'Existing systems cannot integrate with newer tools or services',
    ],
  },
]
