import type { Experience, PortfolioConfig, Project } from '../types/portfolio'
import { portfolio } from './portfolio'

const projectTranslations: Record<string, Partial<Project>> = {
  oreus: {
    eyebrow: 'Sovereign AI · SaaS product',
    summary: 'With Vox Chat and Vox Studio, teams build their own AI agents while keeping control of their data.',
    description: 'Team development of Vox Chat and Vox Studio, two Oréus products designed to make AI and business agents accessible to organizations while keeping control of their data.',
    role: 'Front-end Tech Lead',
    caseStudy: {
      problem: 'Help teams adopt AI and business agents without losing control of their data.',
      solution: 'As Front-end Tech Lead, I contributed to building Vox Chat and Vox Studio with a product and engineering team.',
      impact: 'Two complementary interfaces for working with AI agents and creating tailored business use cases.',
    },
  },
  'alma-thera': {
    eyebrow: 'Website · Life coaching',
    summary: 'A website where visitors can explore Alma Thera’s approach, learn how sessions work and get in touch.',
    description: 'Design and development of a showcase website for Alma Thera, making its approach, journey and support tools immediately accessible.',
    role: 'Front-end Design & Development',
    tags: ['Astro', 'React', 'MUI', 'Accessibility', 'Eco-design'],
    caseStudy: {
      problem: 'Present a support practice clearly, reassuringly and faithfully to an approach centered on listening.',
      solution: 'I built a fluid editorial experience structured around the journey, approaches and ways to get in touch.',
      impact: 'A coherent showcase that makes discovering the support offering and starting a conversation easier.',
    },
  },
  asrbl: {
    eyebrow: '3D portfolio · Personal project',
    summary: 'From the GT-R to the 911, a 3D showroom tracing my journey from cars to code.',
    description: 'An immersive experience where scrolling becomes a narrative thread from premium automotive to web development.',
    role: 'Design & development',
    liveLabel: 'Visit the site',
    caseStudy: {
      problem: 'Tell a career change story without separating technology, automotive culture and attention to detail.',
      solution: 'I designed a 3D visit where the vehicle becomes the interface and guides the journey.',
      impact: 'A tangible personal presentation connecting my automotive roots directly to my development practice.',
    },
  },
  'crypto-trading-bot': {
    eyebrow: 'Automation · Crypto trading',
    summary: 'A crypto trading bot that applies a custom strategy and can follow Telegram signals.',
    description: 'Design of an automated trading bot able to execute a user-defined strategy and interpret signals from a Telegram channel to trigger planned actions.',
    role: 'Design & development',
    tags: ['Crypto trading', 'Automation', 'Telegram', 'Strategy'],
    caseStudy: {
      problem: 'Execute a trading strategy consistently while accounting for signals shared on Telegram.',
      solution: 'I built a bot that centralizes strategy rules and follows a Telegram channel to automate planned actions.',
      impact: 'A tool that structures opportunity tracking and reduces repetitive manual work.',
    },
  },
}

const experienceTranslations: Experience[] = [
  {
    ...portfolio.experience[0],
    role: 'Tech Lead',
    period: '2026 — Present',
    location: 'Marseille · Hybrid',
    description: 'I guide architecture decisions and support developers from the first lines of code through to production.',
    highlights: ['Technical framing and architecture choices', 'Coordinating development and releases', 'Mentoring, code reviews and team growth'],
  },
  {
    ...portfolio.experience[1],
    period: '2026 — Present',
    description: 'I own the product roadmap. For each new feature, I work with the team to clarify the need and decide when to start development.',
    highlights: [
      'Defining features and acceptance criteria',
      'Prioritizing the backlog based on user value and engineering effort',
      'Planning releases with the development team',
    ],
  },
  {
    ...portfolio.experience[2],
    role: 'Full-stack Developer',
    period: '2023 — 2026',
    location: 'Marseille · Hybrid',
    description: 'Development of data-intensive interfaces and continuous improvement of performance, accessibility and product quality.',
    highlights: ['End-to-end web application development', 'API, data and business interface design', 'Performance, accessibility and continuous quality'],
  },
]

export const portfolioEn: PortfolioConfig = {
  ...portfolio,
  seo: {
    title: 'Alexis Serbelloni — Tech Lead & Product Manager',
    description: 'Alexis Serbelloni, Tech Lead and Product Manager at Dev-id in Marseille. Full-stack development, product strategy and 3D experiences.',
  },
  identity: {
    ...portfolio.identity,
    role: 'Full-stack Developer',
    location: 'Marseille, France',
    availability: 'Available for new projects',
    intro: 'Alexis Serbelloni — Tech Lead & Product Manager',
    statement: 'Ten years in the automotive industry taught me to diagnose a problem before acting. At Dev-id, I lead the product roadmap and help the team make technical decisions.',
  },
  navigation: [
    { label: 'Projects', href: '#projets' },
    { label: 'Experience', href: '#experience' },
    { label: 'About', href: '#apropos' },
    { label: 'Contact', href: '#contact' },
  ],
  stats: [
    { value: '4', label: 'Years of experience' },
    { value: '6', label: 'products shipped' },
  ],
  skills: ['React', 'TypeScript', 'Next.js', 'NestJS', 'Front-end development', '3D experiences', 'Web interfaces', 'Blockchain', 'Web performance', 'Eco-design'],
  projects: portfolio.projects.map((project) => ({ ...project, ...projectTranslations[project.slug] })),
  experience: experienceTranslations,
  about: {
    title: 'Tools change. Standards remain.',
    paragraphs: ['From automotive to code, one thread guides my journey: understand a need, build an answer, test and refine.', 'My premium and luxury experience shapes how I develop: the experience lives as much in overall coherence as in the details.'],
    principles: ['Understand before building', 'Precision in service of use', 'Execution quality matters', 'Curiosity, testing and continuous improvement'],
  },
  contact: {
    eyebrow: 'Let’s build something useful',
    title: 'Let’s talk about your next project.',
    text: 'An interface, a web experience or an idea to evolve: tell me about your context.',
    cta: 'Get in touch',
  },
}
