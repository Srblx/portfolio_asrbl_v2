import { Box } from '@mui/material'
import type { PortfolioConfig } from '../types/portfolio'
import { useLanguage } from '../i18nContext'
import { ui } from '../uiStyles'

type Props = {
  config: PortfolioConfig
}

export function About({ config }: Props) {
  const { t } = useLanguage()
  return (
    <Box
      component="section"
      sx={[ui.sectionShell, ui.sectionBlock, ui.about]}
      id="apropos"
      data-diagnostic={t('diagnosticAbout')}
    >
      <Box data-reveal sx={ui.reveal}>
        <Box component="span" sx={ui.eyebrow}>
          {t('about')}
        </Box>
        <Box component="h2" sx={[ui.sectionTitle, ui.aboutTitle]}>
          {config.about.title}
        </Box>
        {config.about.paragraphs.map((paragraph) => (
          <Box component="p" key={paragraph} sx={ui.aboutCopy}>
            {paragraph}
          </Box>
        ))}
      </Box>

      <Box data-reveal sx={[ui.principles, ui.reveal]}>
        <Box component="span" sx={[ui.eyebrow, ui.principlesLabel]}>
          {t('principles')}
        </Box>
        {config.about.principles.map((principle, index) => (
          <Box sx={ui.principle} key={principle}>
            <Box component="span" sx={ui.principleIndex}>
              0{index + 1}
            </Box>
            <Box component="strong" sx={ui.principleText}>
              {principle}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
