import { Box, IconButton, Link, Typography } from '@mui/material'
import type { PortfolioConfig } from '../types/portfolio'
import { useLanguage } from '../i18nContext'
import { ui } from '../uiStyles'
import { Command, Moon, ScanLine, Sun } from './Icons'

type Props = {
  config: PortfolioConfig
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onOpenCommand: () => void
  diagnosticMode: boolean
  onToggleDiagnostic: () => void
}

export function Header({ config, theme, onToggleTheme, onOpenCommand, diagnosticMode, onToggleDiagnostic }: Props) {
  const { language, toggleLanguage, t } = useLanguage()
  return (
    <Box component="header" sx={ui.siteHeader}>
      <Link href="#top" sx={ui.brand} aria-label={'ASRBL · ' + t('backToTop')}>
        <Box component="span" sx={ui.brandNumber}>
          ASRBL
        </Box>
      </Link>

      <Box component="nav" sx={ui.desktopNav} aria-label={t('mainNavigation')}>
        {config.navigation.map((item) => (
          <Link key={item.href} href={item.href} sx={ui.navLink}>
            {item.label}
          </Link>
        ))}
      </Box>

      <Box sx={ui.headerActions}>
        <IconButton
          id="diag-toggle"
          onClick={onToggleDiagnostic}
          aria-label={'DIAG · ' + (diagnosticMode ? t('closeDiagnostic') : t('openDiagnostic'))}
          aria-pressed={diagnosticMode}
          sx={[ui.diagnosticToggle, diagnosticMode && ui.diagnosticToggleActive]}
        >
          <ScanLine />
          <Box component="span" sx={ui.diagnosticToggleLabel}>
            DIAG
          </Box>
        </IconButton>
        <IconButton
          onClick={onOpenCommand}
          aria-keyshortcuts="Meta+k Control+k"
          aria-label={'⌘ K · ' + t('openPalette')}
        >
          <Command />
          <Box component="span" sx={ui.commandShortcut}>
            K
          </Box>
        </IconButton>
        <IconButton onClick={onToggleTheme} aria-label={t('changeTheme')}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </IconButton>
        <IconButton
          onClick={toggleLanguage}
          aria-label={language === 'fr' ? 'EN · Passer en anglais' : 'FR · Switch to French'}
        >
          <Typography sx={ui.commandShortcut}>{language === 'fr' ? 'EN' : 'FR'}</Typography>
        </IconButton>
      </Box>
    </Box>
  )
}
