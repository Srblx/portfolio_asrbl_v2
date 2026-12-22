import { useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import { LanguageContext, type Language, type LanguageContextValue } from './languageContext'

const translations = {
  fr: {
    language: 'English',
    backToTop: 'Retour en haut',
    mainNavigation: 'Navigation principale',
    openPalette: 'Ouvrir la palette de navigation',
    changeTheme: 'Changer le thème',
    viewProjects: 'Voir mes projets',
    caseStudies: 'Études de cas',
    projects: 'Projets',
    selectedWork: 'Projets sélectionnés',
    readCaseStudy: 'Lire l’étude de cas',
    experience: 'Expérience',
    experienceHeading: 'Construire, mesurer, améliorer.',
    about: 'À propos',
    principles: 'Principes de travail',
    caseStudy: 'Étude de cas',
    problem: 'Problème',
    solution: 'Solution',
    impact: 'Impact',
    role: 'Rôle',
    stack: 'Stack',
    testProduct: 'Tester le produit',
    viewProject: 'Voir le projet',
    sourceCode: 'Code source',
    close: 'Fermer',
    quickNavigation: 'Navigation rapide',
    navigate: 'naviguer',
    open: 'ouvrir',
    closeCommand: 'fermer',
    footerTagline: 'De l’idée à une expérience digitale claire',
    story3d: 'Histoire 3D',
    backTop: 'Retour en haut',
    skills: 'Compétences principales',
    projectPreview: 'Aperçu du projet',
    openDiagnostic: 'Activer le mode diagnostic',
    closeDiagnostic: 'Désactiver le mode diagnostic',
    diagnosticHero: '01 / INTRODUCTION',
    diagnosticSkills: '02 / TECHNOLOGIES',
    diagnosticProjects: '03 / PROJETS',
    diagnosticExperience: '04 / PARCOURS',
    diagnosticAbout: '05 / PRINCIPES',
    diagnosticContact: '06 / CONTACT',
  },
  en: {
    language: 'Français',
    backToTop: 'Back to top',
    mainNavigation: 'Main navigation',
    openPalette: 'Open navigation palette',
    changeTheme: 'Change theme',
    viewProjects: 'View my work',
    caseStudies: 'Case studies',
    projects: 'Projects',
    selectedWork: 'Selected projects',
    readCaseStudy: 'Read the case study',
    experience: 'Experience',
    experienceHeading: 'Build, measure, improve.',
    about: 'About',
    principles: 'Working principles',
    caseStudy: 'Case study',
    problem: 'Problem',
    solution: 'Solution',
    impact: 'Impact',
    role: 'Role',
    stack: 'Stack',
    testProduct: 'Try the product',
    viewProject: 'View project',
    sourceCode: 'Source code',
    close: 'Close',
    quickNavigation: 'Quick navigation',
    navigate: 'navigate',
    open: 'open',
    closeCommand: 'close',
    footerTagline: 'From idea to a clear digital experience',
    story3d: '3D story',
    backTop: 'Back to top',
    skills: 'Core skills',
    projectPreview: 'Project preview',
    openDiagnostic: 'Enable diagnostic mode',
    closeDiagnostic: 'Disable diagnostic mode',
    diagnosticHero: '01 / HERO',
    diagnosticSkills: '02 / STACK',
    diagnosticProjects: '03 / WORK',
    diagnosticExperience: '04 / TIMELINE',
    diagnosticAbout: '05 / PRINCIPLES',
    diagnosticContact: '06 / CONTACT',
  },
} as const

type TranslationKey = keyof typeof translations.fr

export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'fr'
    const saved = window.localStorage.getItem('portfolio-language')
    if (saved === 'en' || saved === 'fr') return saved
    return window.navigator.language.startsWith('en') ? 'en' : 'fr'
  })

  useEffect(() => {
    window.localStorage.setItem('portfolio-language', language)
    document.documentElement.lang = language
  }, [language])

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage((current) => (current === 'fr' ? 'en' : 'fr')),
      t: (key) => translations[language][key as TranslationKey],
    }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
