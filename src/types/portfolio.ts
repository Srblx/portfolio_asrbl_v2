export type SocialLink = {
  label: string
  href: string
}

export type Stat = {
  value: string
  label: string
}

export type Project = {
  slug: string
  title: string
  eyebrow: string
  summary: string
  description: string
  role: string
  year: string
  tags: string[]
  metrics?: Stat[]
  liveUrl?: string
  liveLabel?: string
  productUrl?: string
  sourceUrl?: string
  image?: string
  imageSmall?: string
  imageWidth?: number
  imageHeight?: number
  imagePosition?: string
  imageFit?: 'contain' | 'cover'
  windowAspectRatio?: string
  accent?: string
  caseStudy?: {
    problem: string
    solution: string
    impact: string
  }
}

export type Experience = {
  company: string
  role: string
  period: string
  location?: string
  description: string
  highlights?: string[]
  url?: string
}

export type PortfolioConfig = {
  seo: {
    title: string
    description: string
  }
  identity: {
    name: string
    role: string
    location: string
    availability: string
    intro: string
    statement: string
    email: string
    resumeUrl?: string
    storyUrl?: string
  }
  navigation: Array<{ label: string; href: string }>
  socials: SocialLink[]
  stats: Stat[]
  skills: string[]
  projects: Project[]
  experience: Experience[]
  about: {
    title: string
    paragraphs: string[]
    principles: string[]
  }
  contact: {
    eyebrow: string
    title: string
    text: string
    cta: string
  }
}
