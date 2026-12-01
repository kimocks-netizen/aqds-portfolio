export interface PersonalInfo {
  name: string
  title: string
  tagline: string
  location: string
  email: string
  phone: string
  github: string
  linkedin: string
  photo: string
  cvFile: string
}

export type ProjectAttribution =
  | 'Company Delivery'
  | 'Leadership Experience'
  | 'Prototype'
  | 'Partner Delivery'

export interface ProjectItem {
  id: string
  title: string
  description: string
  tech: string[]
  metrics: string[]
  liveUrl: string
  appStoreUrl?: string
  githubUrl?: string
  featured: boolean
  image?: string
  category: ('fintech' | 'cloud' | 'ai' | 'fullstack' | 'data')[]
  highlights?: string[]
  attribution: ProjectAttribution
  serviceTag?: string[]
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  companyUrl: string
  location: string
  period: string
  type: 'Full-time' | 'Contract' | 'Part-time'
  highlights: string[]
  tech: string[]
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface CertificationItem {
  id: string
  title: string
  level: string
  issuer: string
  credlyUrl: string
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  location: string
  period: string
  status: 'in-progress' | 'completed'
  verifyUrl?: string
}

export interface SnippetItem {
  id: string
  title: string
  description: string
  tech: string
  code: string
}

// --- Company types ---

export interface CompanyInfo {
  legalName: string
  tradingName: string
  registrationNumber: string
  website: string
  email: string
  phone: string
  tagline: string
  shortDescription: string
  extendedDescription: string
  location: string
  socialLinks: { linkedin: string; github: string }
}

export interface ServiceItem {
  id: string
  slug: string
  title: string
  summary: string
  description: string
  capabilities: string[]
  icon: string
  serviceTag: string
  image?: string
}

export interface CapabilityGroup {
  group: string
  items: string[]
  examples: string
}

export interface MethodologyStep {
  step: number
  title: string
  description: string
}

export interface IndustryItem {
  id: string
  title: string
  description: string
  problems: string[]
}

export interface TeamMember {
  id: string
  name: string
  title: string
  bio: string
  education: string[]
  certifications: string[]
  linkedin: string
  photo: string
}
