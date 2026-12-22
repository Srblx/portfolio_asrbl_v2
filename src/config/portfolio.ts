import type { PortfolioConfig } from '../types/portfolio'
import almaImage from '../assets/projects/alma.webp'
import asrblImage from '../assets/projects/asrbl.webp'
import oreusImage from '../assets/projects/oreus.webp'
import almaSmall from '../assets/projects/alma-800.jpg'
import asrblSmall from '../assets/projects/asrbl-800.jpg'
import oreusSmall from '../assets/projects/oreus-800.jpg'

/**
 * ============================================================
 *  MODIFIE TON PORTFOLIO ICI.
 * ============================================================
 *  Tout le texte principal, les liens, projets, expériences,
 *  compétences et chiffres du site sont centralisés ci-dessous.
 */
export const portfolio: PortfolioConfig = {
  seo: {
    title: 'Alexis Serbelloni — Tech Lead & Product Manager',
    description:
      'Alexis Serbelloni, Tech Lead et Product Manager chez Dev-id à Marseille. Développement full stack, stratégie produit et expériences 3D.',
  },

  identity: {
    name: 'Alexis Serbelloni',
    role: 'Développeur full stack',
    location: 'Marseille, France',
    availability: 'Disponible pour de nouveaux projets',
    intro: 'Alexis Serbelloni — Tech Lead & Product Manager',
    statement:
      'Dix ans dans l’automobile m’ont appris à poser un diagnostic avant d’agir. Chez Dev-id, je pilote la feuille de route produit et j’accompagne l’équipe dans ses choix techniques.',
    email: 'Serbelloni.a@outlook.fr',
    storyUrl: 'https://asrbl.vercel.app/',
  },

  navigation: [
    { label: 'Projets', href: '#projets' },
    { label: 'Expérience', href: '#experience' },
    { label: 'À propos', href: '#apropos' },
    { label: 'Contact', href: '#contact' },
  ],

  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alexis-srbl-dev/' },
  ],

  stats: [
    { value: '4', label: 'Années d’expérience' },
    { value: '6', label: 'produits livrés' },
  ],

  skills: [
    'React',
    'TypeScript',
    'Next.js',
    'NestJS',
    'Développement front-end',
    'Expériences 3D',
    'Interfaces web',
    'Blockchain',
    'Performance web',
    'Écoconception',
  ],

  // projects: [
  //   {
  //     slug: 'My Storytelling',
  //     title: 'ASRBL',
  //     eyebrow: 'Portfolio 3D · Projet personnel',
  //     summary: 'Un showroom 3D autour d’une GT-R pour raconter un parcours entre automobile et code.',
  //     description:
  //       'Une expérience immersive qui met en scène un élément 3D et fait du scroll un fil narratif, de l’automobile premium au développement web.',
  //     role: 'Conception & développement',
  //     year: '2026',
  //     tags: ['React', '3D', 'Front-end'],
  //     metrics: [
  //       { value: 'GT-R', label: 'R35' },
  //       { value: '3D', label: 'Showroom' },
  //     ],
  //     liveUrl: 'https://asrbl.vercel.app/',
  //     accent: '#76547C',
  //     caseStudy: {
  //       problem: 'Créer un portfolio capable de raconter une reconversion sans dissocier technique, culture automobile et sens du détail.',
  //       solution:
  //         'J’ai conçu une visite en 3D où le véhicule devient l’interface et accompagne la découverte du parcours.',
  //       impact:
  //         'Une présentation personnelle plus tangible, qui relie directement les origines automobiles à la pratique du développement.',
  //     },
  //   },
  //   {
  //     slug: 'automobile',
  //     title: 'Automobile',
  //     eyebrow: 'Parcours · Premium & luxe',
  //     summary: 'Dix années au contact de l’automobile, de la précision mécanique à l’expérience client.',
  //     description:
  //       'Comprendre une machine, identifier un besoin et trouver la bonne réponse : une méthode construite sur le terrain, auprès de marques premium puis de luxe.',
  //     role: 'Expérience automobile',
  //     year: '2013 — 2023',
  //     tags: ['Premium', 'Luxe', 'Terrain', 'Précision'],
  //     metrics: [
  //       { value: '10', label: 'années d’expérience' },
  //       { value: '2', label: 'univers : premium & luxe' },
  //     ],
  //     accent: '#4B8275',
  //     caseStudy: {
  //       problem: 'Répondre avec justesse dans un environnement où chaque détail participe à l’expérience.',
  //       solution: 'Observer, analyser et construire avec méthode, sans perdre de vue l’usage et la qualité d’exécution.',
  //       impact:
  //         'Cette exigence est devenue le socle de ma façon de concevoir et de développer pour le web.',
  //     },
  //   },
  //   {
  //     slug: 'tech',
  //     title: 'De l’automobile à la tech',
  //     eyebrow: 'Transition · Blockchain & web',
  //     summary: 'Un changement de terrain, porté par la même curiosité et les mêmes standards.',
  //     description:
  //       'L’écran est devenu une nouvelle porte d’entrée : d’abord la blockchain, puis le développement web et la création d’interfaces.',
  //     role: 'Développement front-end',
  //     year: 'Aujourd’hui',
  //     tags: ['Blockchain', 'Web', 'React', 'Créativité'],
  //     metrics: [
  //       { value: '01', label: 'nouveau terrain' },
  //       { value: '∞', label: 'à construire' },
  //     ],
  //     accent: '#9A674C',
  //     caseStudy: {
  //       problem: 'Apprendre un nouvel univers sans renoncer aux exigences construites dans l’automobile.',
  //       solution:
  //         'Transposer la précision, la qualité d’exécution et l’attention portée à l’expérience dans le développement d’interfaces.',
  //       impact:
  //         'Aujourd’hui, je crée des expériences web utiles, cohérentes et pensées dans les moindres détails.',
  //     },
  //   },
  // ],
   projects: [
    {
      slug: 'oreus',
      title: 'Oréus',
      eyebrow: 'IA souveraine · Produit SaaS',
      summary:
        'Avec Vox Chat et Vox Studio, les équipes créent leurs agents IA et gardent la maîtrise de leurs données.',
      description:
        'Développement en équipe de Vox Chat et Vox Studio, deux produits Oréus conçus pour rendre l’IA et les agents métier accessibles aux organisations, tout en gardant le contrôle sur leurs données.',
      role: 'Tech Lead front-end',
      year: '2026',
      tags: ['React', 'Agent AI', 'SaaS', 'Design System'],
      liveUrl: 'https://oreus.ai',
      productUrl: 'https://app.oreus.ai',
      image: oreusImage,
      imageSmall: oreusSmall,
      imageWidth: 1600,
      imageHeight: 970,
      windowAspectRatio: '1.45',
      accent: '#8cffb1',
      caseStudy: {
        problem:
          'Permettre aux équipes d’adopter l’IA et leurs agents métier sans perdre la maîtrise de leurs données.',
        solution:
          'En tant que Tech Lead front-end, j’ai participé au développement de Vox Chat et Vox Studio, avec une équipe produit et technique.',
        impact:
          'Deux interfaces complémentaires pour échanger avec des agents IA et créer des usages métier sur mesure.',
      },
    },
    {
      slug: 'alma-thera',
      title: 'Alma Thera',
      eyebrow: 'Site vitrine · Accompagnement de vie',
      summary:
        'Un site pour découvrir la démarche d’Alma Thera, comprendre le déroulement des séances et prendre contact.',
      description:
        'Conception et développement d’un site vitrine pour Alma Thera, pensé pour rendre l’approche, le parcours et les outils d’accompagnement immédiatement accessibles.',
      role: 'Conception & développement front-end',
      year: '2026',
      tags: ['Astro', 'React', 'MUI', 'Accessibilité', 'Écoconception'],
      liveUrl: 'https://almatherav3-eta.vercel.app/',
      image: almaImage,
      imageSmall: almaSmall,
      imageWidth: 1600,
      imageHeight: 870,
      imageFit: 'cover',
      windowAspectRatio: '1.65',
      accent: '#e4b077',
      caseStudy: {
        problem:
          'Présenter une pratique d’accompagnement de façon claire, rassurante et fidèle à une approche centrée sur l’écoute.',
        solution:
          'J’ai construit une expérience éditoriale fluide, structurée autour du parcours, des approches et des moyens de prise de contact.',
        impact:
          'Une vitrine cohérente qui facilite la découverte de l’accompagnement et l’entrée en relation.',
      },
    },
    {
      slug: 'asrbl',
      title: 'ASRBL',
      eyebrow: 'Portfolio 3D · Projet personnel',
      summary:
        'De la GT-R à la 911, un showroom 3D qui raconte mon passage de l’automobile au développement web.',
      description:
        'Une expérience immersive qui fait du scroll un fil narratif, de l’automobile premium au développement web.',
      role: 'Conception & développement',
      year: '2026',
      tags: ['React', '3D', 'Front-end', 'Storytelling'],
      liveUrl: 'https://asrbl.vercel.app',
      liveLabel: 'Visiter le site',
      image: asrblImage,
      imageSmall: asrblSmall,
      imageWidth: 1600,
      imageHeight: 884,
      imagePosition: 'right center',
      imageFit: 'cover',
      windowAspectRatio: '1.57',
      accent: '#582D5C',
      caseStudy: {
        problem:
          'Raconter une reconversion sans dissocier technique, culture automobile et sens du détail.',
        solution:
          'J’ai conçu une visite en 3D où le véhicule devient l’interface et accompagne la découverte du parcours.',
        impact:
          'Une présentation personnelle tangible, qui relie directement mes origines automobiles à ma pratique du développement.',
      },
    },
    {
      slug: 'crypto-trading-bot',
      title: 'Crypto Trading Bot',
      eyebrow: 'Automatisation · Trading crypto',
      summary:
        'Un bot de trading crypto qui applique une stratégie définie sur mesure et peut suivre des signaux Telegram.',
      description:
        'Conception d’un bot de trading automatisé capable d’exécuter une stratégie définie par son utilisateur et d’interpréter les signaux d’un canal Telegram pour déclencher les actions prévues.',
      role: 'Conception & développement',
      year: '2026',
      tags: ['Trading crypto', 'Automatisation', 'Telegram', 'Stratégie'],
      windowAspectRatio: '1.57',
      accent: '#f0a64b',
      caseStudy: {
        problem:
          'Exécuter une stratégie de trading de manière constante tout en tenant compte de signaux partagés sur Telegram.',
        solution:
          'J’ai développé un bot qui centralise les règles de la stratégie et suit les signaux d’un canal Telegram pour automatiser les actions prévues.',
        impact:
          'Un outil qui structure le suivi des opportunités et réduit les interventions manuelles répétitives.',
      },
    },
  ],


  experience: [
    {
      company: 'Dev-id',
      role: 'Tech Lead',
      period: '2026 — Aujourd’hui',
      location: 'Marseille · Hybride',
      description:
        'Je guide les choix d’architecture et j’accompagne les développeurs, des premières lignes de code à la mise en production.',
      highlights: [
        'Cadrage technique et choix d’architecture',
        'Coordination des développements et des mises en production',
        'Mentorat, code reviews et montée en compétences',
      ],
      url: 'https://dev-id.fr',
    },
    {
      company: 'Dev-id',
      role: 'Product Manager',
      period: '2026 — Aujourd’hui',
      description: 'Je pilote la feuille de route produit. Pour chaque nouvelle fonctionnalité, je précise le besoin avec l’équipe et je décide quand lancer le développement.',
      highlights: [
        'Définition des fonctionnalités et de leurs critères d’acceptation',
        'Priorisation du backlog selon la valeur pour les utilisateurs et l’effort technique',
        'Planification des versions avec l’équipe de développement',
      ],
      url: 'https://dev-id.fr',
    },
    {
      company: '',
      role: 'Développeur full stack',
      period: '2023 — 2026',
      location: 'Marseille · Hybride',
      description:
        'Développement d’interfaces data-intensive et amélioration continue de la performance, de l’accessibilité et de la qualité produit.',
      highlights: [
        'Développement d’applications web de bout en bout',
        'Conception d’API, données et interfaces métier',
        'Performance, accessibilité et qualité continue',
      ],
    },
  ],

  about: {
    title: 'Les outils changent. L’exigence reste.',
    paragraphs: [
      'De l’automobile au code, un même fil guide mon parcours : comprendre un besoin, construire une réponse, tester puis affiner.',
      'Mon expérience du premium et du luxe nourrit ma façon de développer : l’expérience se joue autant dans la cohérence d’ensemble que dans les détails.',
    ],
    principles: [
      'Comprendre avant de construire',
      'La précision au service de l’usage',
      'La qualité d’exécution compte',
      'Curiosité, test et amélioration continue',
    ],
  },
  contact: {
    eyebrow: 'Construisons quelque chose d’utile',
    title: 'Parlons de votre prochain projet.',
    text: 'Une interface, une expérience web ou une idée à faire évoluer : partagez-moi votre contexte.',
    cta: 'Me contacter',
  },
}
