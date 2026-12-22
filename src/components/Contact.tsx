import { Box, Button } from '@mui/material'
import type { PortfolioConfig } from '../types/portfolio'
import { useLanguage } from '../i18nContext'
import { ui } from '../uiStyles'
import { ArrowUpRight } from './Icons'

type Props = {
  config: PortfolioConfig
  copy: () => void
}

export function Contact({ config, copy }: Props) {
  const { t, language } = useLanguage()

  return (
    <Box
      component="section"
      sx={[ui.sectionShell, ui.contactSection]}
      id="contact"
      data-diagnostic={t('diagnosticContact')}
    >
      <Box sx={ui.contactCard}>
        <Box data-contact-wash sx={ui.contactWash} />
        <Box data-contact-orbit sx={ui.contactOrbit} />
        <Box sx={ui.contactContent}>
          <Box data-contact-eyebrow component="span" sx={[ui.eyebrow, ui.contactEyebrow]}>
            {config.contact.eyebrow}
          </Box>
          <Box component="h2" sx={[ui.sectionTitle, ui.contactTitle]} aria-label={config.contact.title}>
            {config.contact.title.split(' ').map((word, index, words) => (
              <Box component="span" aria-hidden="true" data-contact-word sx={ui.animatedWord} key={`${word}-${index}`}>
                {word}
                {index < words.length - 1 ? '\u00a0' : ''}
              </Box>
            ))}
          </Box>
          <Box data-contact-detail component="p" sx={ui.contactCopy}>
            {config.contact.text}
          </Box>
          <Box data-contact-detail sx={ui.contactActions}>
            <Button
              component="a"
              variant="contained"
              color="inherit"
              href={`mailto:${config.identity.email}`}
              endIcon={<ArrowUpRight />}
            >
              {config.contact.cta}
            </Button>
            <Button
              color="inherit"
              variant="text"
              onClick={copy}
              sx={{
                ...ui.contactEmail,
                textTransform: 'none',
                wordBreak: 'break-word',
                whiteSpace: 'normal',
                display: 'inline-flex',
                flexWrap: 'wrap',
                padding: '6px',
              }}
            >
              {language === 'fr' ? 'Copier' : 'Copy'} ·{config.identity.email}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
