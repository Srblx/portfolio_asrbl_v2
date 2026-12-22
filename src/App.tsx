import { useScrollAnimations } from './hooks/useScrollAnimations'
import { usePreferences } from './hooks/usePreferences'
import { useStoryTransition } from './hooks/useStoryTransition'
import { Box, CssBaseline, ThemeProvider } from '@mui/material'
import { lazy, Suspense, useCallback, useRef, useEffect, useMemo, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { SkillsBand } from './components/SkillsBand'
import { portfolio } from './config/portfolio'
import { portfolioEn } from './config/portfolio.en'
import { LanguageProvider } from './i18n'
import { useLanguage } from './i18nContext'
import { useReveal } from './hooks/useReveal'
import { useTheme } from './hooks/useTheme'
import { createPortfolioTheme } from './theme'
import { ui } from './uiStyles'

const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((module) => ({
    default: module.CommandPalette,
  })),
)

const DiagnosticOverlay = lazy(() =>
  import('./components/DiagnosticOverlay').then((module) => ({
    default: module.DiagnosticOverlay,
  })),
)

function PortfolioApp() {
  const { language } = useLanguage()
  const config = language === 'en' ? portfolioEn : portfolio
  const { theme, toggleTheme } = useTheme()
  const muiTheme = useMemo(() => createPortfolioTheme(theme), [theme])
  const [commandOpen, setCommandOpen] = useState(false)
  const [diagnosticMode, setDiagnosticMode] = useState(false)
  useReveal()
  const prefs = usePreferences()
  useScrollAnimations(prefs.motion, language)
  useStoryTransition(config.identity.storyUrl, prefs.motion)
  const [notice, setNotice] = useState('')
  const timeout = useRef<number | undefined>(undefined)
  const diagnosticOrigin = useRef<HTMLElement | null>(null)
  function toggleDiagnostic() {
    if (!diagnosticMode && document.activeElement instanceof HTMLElement)
      diagnosticOrigin.current = document.activeElement
    setDiagnosticMode((active) => !active)
  }
  const closeDiag = useCallback(() => {
    setDiagnosticMode(false)
    const origin = diagnosticOrigin.current
    const target = origin?.isConnected ? origin : document.getElementById('diag-toggle')
    target?.focus({ preventScroll: true })
  }, [])
  async function copy() {
    clearTimeout(timeout.current)
    try {
      await navigator.clipboard.writeText(config.identity.email)
      setNotice(language === 'fr' ? 'Adresse e-mail copiée' : 'Email copied')
    } catch {
      setNotice(config.identity.email)
    }
    timeout.current = window.setTimeout(() => setNotice(''), 4500)
  }

  useEffect(() => {
    document.title = config.seo.title
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', config.seo.description)

    const listener = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (document.querySelector('[aria-modal=true]') && !commandOpen) return
        setDiagnosticMode(false)
        setCommandOpen((value) => !value)
      }
    }
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [config.seo.description, config.seo.title, commandOpen])

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline enableColorScheme />
      <Box aria-hidden sx={ui.sceneVignette} />
      <a href="#main" className="skip">
        {language === 'fr' ? 'Aller au contenu' : 'Skip to content'}
      </a>
      <Box
        role="status"
        sx={{
          position: 'fixed',
          zIndex: 1400,
          bottom: 22,
          left: '50%',
          transform: 'translateX(-50%)',
          bgcolor: 'text.primary',
          color: 'background.default',
          p: notice ? 2 : 0,
          borderRadius: 2,
          whiteSpace: 'nowrap',
          userSelect: 'all',
        }}
      >
        {notice}
      </Box>
      <Header
        config={config}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => {
          setDiagnosticMode(false)
          setCommandOpen(true)
        }}
        diagnosticMode={diagnosticMode}
        onToggleDiagnostic={toggleDiagnostic}
      />
      <Box component="main" id="main" tabIndex={-1}>
        <Hero
          motion={prefs.motion}
          config={config}
          diagnosticMode={diagnosticMode}
          onToggleDiagnostic={toggleDiagnostic}
        />
        <SkillsBand skills={config.skills} />
        <Projects config={config} />
        <Experience config={config} />
        <About config={config} />
        <Contact copy={copy} config={config} />
      </Box>
      <Footer config={config} />
      {diagnosticMode && (
        <Suspense fallback={null}>
          <DiagnosticOverlay prefs={prefs} onClose={closeDiag} />
        </Suspense>
      )}
      {commandOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            config={config}
            prefs={prefs}
            diagnose={() => {
              diagnosticOrigin.current = null
              setDiagnosticMode(true)
            }}
            copy={copy}
            toggleTheme={toggleTheme}
            onClose={() => setCommandOpen(false)}
          />
        </Suspense>
      )}
    </ThemeProvider>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioApp />
    </LanguageProvider>
  )
}
