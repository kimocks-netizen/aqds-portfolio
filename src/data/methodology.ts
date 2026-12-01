import type { MethodologyStep } from '@/types'

export const methodology: MethodologyStep[] = [
  {
    step: 1,
    title: 'Discover',
    description:
      'Understand objectives, stakeholder needs, user groups, workflows, existing systems, constraints and success measures before selecting any technology.',
  },
  {
    step: 2,
    title: 'Design',
    description:
      'Develop information architecture, user journeys, wireframes, solution architecture and a reviewable prototype for approval before full build.',
  },
  {
    step: 3,
    title: 'Build',
    description:
      'Deliver agreed functionality in manageable increments, with demonstrations, documented decisions and clear acceptance criteria at each stage.',
  },
  {
    step: 4,
    title: 'Validate',
    description:
      'Conduct functional, security, accessibility, compatibility and performance testing appropriate to the solution. Document defects and corrective actions.',
  },
  {
    step: 5,
    title: 'Deploy',
    description:
      'Prepare the production environment, configure monitoring and backups, and execute an agreed launch plan with rollback procedures in place.',
  },
  {
    step: 6,
    title: 'Enable',
    description:
      'Train administrators, provide documentation, hand over agreed assets and provide post-launch support so clients can manage their solutions confidently.',
  },
]
