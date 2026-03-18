export interface FeaturedProject {
  company: string
  period: string
  title: string
  highlights: string[]
}

export interface EducationEntry {
  level: string
  degree: string
  school: string
  period: string
  description: string
}

export interface TestimonialEntry {
  name: string
  role: string
  quote: string
}

export interface PortfolioData {
  hero: {
    name: string
    title: string
    subtitle: string
  }
  featuredProjects: FeaturedProject[]
  about: {
    profileDescription: string
    skillsAndQualifications: string[]
    tools: string[]
  }
  education: EducationEntry[]
  testimonials: TestimonialEntry[]
  resources: {
    linkedin: string
    facebook: string
    email: string
    resume: string
  }
}

export const portfolioData: PortfolioData
