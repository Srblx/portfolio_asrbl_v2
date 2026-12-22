import { Box, Link } from '@mui/material'
import type { PortfolioConfig } from '../types/portfolio'
import { useLanguage } from '../i18nContext'
import { ui } from '../uiStyles'

type Props = {
  config: PortfolioConfig
}

export function Footer({ config }: Props) {
  const { t } = useLanguage()
  return (
    <Box component="footer" sx={[ui.sectionShell, ui.siteFooter]}>
      <Box sx={ui.footerMeta}>
        <Box component="span">
          © {new Date().getFullYear()} {config.identity.name}
        </Box>
        <Box component="span">-</Box>
        <Box component="span">{t('footerTagline')}</Box>
      </Box>
      <Box sx={ui.footerLinks}>
        {config.identity.storyUrl && (
          <Link href={config.identity.storyUrl} sx={ui.footerLink}>
            {t('story3d')} ↗
          </Link>
        )}
        <Link href="#top" sx={ui.footerLink}>
          {t('backTop')} ↑
        </Link>
        <Box
          component="a"
          href="https://app-dev.meexr.fr/certificat/6aa8393827c2835b5fc5ccad"
          target="_blank"
          rel="noopener noreferrer"
          sx={ui.footerLink}
        >
          Archive Meexr · 91/100 · 14/09/2026 ↗
        </Box>
      </Box>
    </Box>
  )
}
