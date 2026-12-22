import { Box, ButtonBase, IconButton, Modal } from '@mui/material'
import { useRef, useState, type KeyboardEvent } from 'react'
import type { PortfolioConfig } from '../types/portfolio'
import { useLanguage } from '../i18nContext'
import { ui } from '../uiStyles'
import { ArrowRight, Close, Command } from './Icons'
import type { Preferences } from '../hooks/usePreferences'

type Props = {
  config: PortfolioConfig
  onClose: () => void
  copy: () => void
  toggleTheme: () => void
  diagnose: () => void
  prefs: Preferences
}
function normalize(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}
export function CommandPalette({ config, onClose, copy, toggleTheme, diagnose, prefs }: Props) {
  const { language, t, toggleLanguage } = useLanguage()
  const fr = language === 'fr'
  const [query, setQuery] = useState('')
  const targets = useRef<(HTMLButtonElement | null)[]>([])
  const input = useRef<HTMLInputElement>(null)
  const navigate = (href: string) => {
    if (!href.startsWith('#')) {
      location.assign(href)
      return
    }
    requestAnimationFrame(() => {
      const dest = document.getElementById(href.slice(1))
      if (dest) {
        location.hash = href
        dest.tabIndex = -1
        dest.focus({ preventScroll: true })
        dest.scrollIntoView()
      }
    })
  }
  const cmds = [
    ...[...config.navigation, ...config.projects.map((p) => ({ label: p.title, href: '#' + p.slug }))].map((c) => ({
      label: c.label,
      run: () => navigate(c.href),
    })),
    { label: fr ? 'Copier l’adresse e-mail' : 'Copy email address', run: copy },
    { label: fr ? 'Envoyer un e-mail' : 'Send an email', run: () => navigate('mailto:' + config.identity.email) },
    { label: t('openDiagnostic'), run: diagnose },
    { label: t('changeTheme'), run: toggleTheme },
    { label: fr ? 'Passer en anglais' : 'Switch to French', run: toggleLanguage },
    { label: (fr ? 'Économie d’énergie' : 'Energy saver') + ' · ' + (prefs.eco ? 'ON' : 'OFF'), run: prefs.toggleEco },
    {
      label: fr
        ? prefs.still
          ? 'Autoriser les animations'
          : 'Désactiver les animations'
        : prefs.still
          ? 'Allow motion'
          : 'Disable motion',
      run: prefs.toggleStill,
    },
    { label: 'Lighthouse', run: () => navigate('https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fportfolioasrbl.vercel.app%2F') },
    { label: t('backTop'), run: () => navigate('#top') },
    ...(config.identity.storyUrl
      ? [
          {
            label: t('story3d'),
            run: () => document.querySelector<HTMLAnchorElement>('#top a[data-story]')?.click(),
          },
        ]
      : []),
  ].filter((c) => normalize(c.label).includes(normalize(query.trim())))
  function key(e: KeyboardEvent) {
    const i = targets.current.findIndex((x) => x === e.target)
    if (!cmds.length) return
    if (e.key === 'Enter' && e.target === input.current) {
      e.preventDefault()
      targets.current[0]?.click()
      return
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const next = e.key === 'ArrowDown' ? i + 1 : i < 0 ? cmds.length - 1 : i - 1
      if (next < 0 || next >= cmds.length) input.current?.focus()
      else targets.current[next]?.focus()
    } else if (i >= 0 && (e.key === 'Home' || e.key === 'End')) {
      e.preventDefault()
      targets.current[e.key === 'Home' ? 0 : cmds.length - 1]?.focus()
    }
  }
  return (
    <Modal
      open
      onClose={onClose}
      sx={ui.modalBackdrop}
      slotProps={{ backdrop: { sx: { backgroundColor: 'transparent' } } }}
    >
      <Box
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        aria-label={t('quickNavigation')}
        onKeyDown={key}
        sx={ui.commandPalette}
      >
        <Box sx={ui.commandHeader}>
          <Command />
          <input
            ref={input}
            autoFocus
            aria-label={t('quickNavigation')}
            placeholder={fr ? 'Rechercher une commande…' : 'Search commands…'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              minWidth: 0,
              fontSize: 16,
              color: 'inherit',
              background: 'transparent',
              border: 0,
              padding: 6,
            }}
          />
          <IconButton onClick={onClose} aria-label={t('close')} sx={ui.commandClose}>
            <Close />
          </IconButton>
        </Box>
        <Box sx={ui.commandList}>
          {cmds.length === 0 && (
            <Box role="status" sx={{ p: 2 }}>
              {fr ? 'Aucune commande' : 'No results'}
            </Box>
          )}
          {cmds.map((c, i) => (
            <ButtonBase
              key={c.label}
              sx={ui.commandLink}
              ref={(el) => {
                targets.current[i] = el
              }}
              onClick={() => {
                onClose()
                c.run()
              }}
            >
              {c.label}
              <ArrowRight />
            </ButtonBase>
          ))}
        </Box>
        <Box sx={ui.commandFooter}>
          ↑↓ {t('navigate')} · ↵ {t('open')} · Esc {t('closeCommand')}
        </Box>
      </Box>
    </Modal>
  )
}
