import { Box, Button, Link } from '@mui/material'
import { Signature } from './Signature'
import type { PortfolioConfig } from '../types/portfolio'
import { useLanguage } from '../i18nContext'
import { ui } from '../uiStyles'
import { ArrowRight, ArrowUpRight } from './Icons'

type HeroProps = {
  config: PortfolioConfig
  motion: boolean
  diagnosticMode: boolean
  onToggleDiagnostic: () => void
}

export function Hero({ config, motion, diagnosticMode, onToggleDiagnostic }: HeroProps) {
  const { language, t } = useLanguage()
  const fr = language === 'fr'
  return (
    <Box component="section" sx={[ui.sectionShell, ui.hero]} id="top" data-diagnostic={t('diagnosticHero')}>
      <Box sx={ui.heroGrid}>
        <Box>
          <Box sx={ui.availabilityPill}>
            <Box component="span" sx={ui.availabilityDot} />
            {config.identity.availability}
          </Box>
          <Box component="p" sx={[ui.eyebrow, ui.heroKicker]}>
            {config.identity.role} · {config.identity.location}
          </Box>
          <Box component="h1" sx={ui.heroTitle} aria-label={config.identity.intro}>
            {config.identity.name.split(' ')[0]}
            <br />
            {config.identity.name.split(' ')[1]}
            <Box
              component="span"
              sx={{ display: 'block', color: 'var(--ink-accent)', fontSize: 'min(.76em, 9.65vw)', mt: 1 }}
            >
              Tech Lead
              <Box
                component="span"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  letterSpacing: '-.04em',
                  fontSize: '.46em',
                  color: 'var(--text)',
                  ml: 1.75,
                  whiteSpace: 'nowrap',
                  verticalAlign: 'middle',
                  '&::before': { content: '"/"', fontWeight: 400, color: 'var(--teal)', mr: 1.5 },
                }}
              >
                Product Manager
              </Box>
            </Box>
          </Box>
          <Box component="p" sx={ui.heroStatement}>
            {config.identity.statement}
          </Box>
          <Box sx={ui.heroActions}>
            <Button component="a" variant="contained" href="#projets" endIcon={<ArrowRight />}>
              {t('viewProjects')}
            </Button>
            {config.identity.storyUrl && (
              <Button
                component="a"
                variant="contained"
                color="secondary"
                sx={{ color: '#07130f' }}
                data-story
                href={config.identity.storyUrl}
                endIcon={<ArrowUpRight />}
              >
                {t('story3d')}
              </Button>
            )}
          </Box>
        </Box>
        <Box component="aside" sx={ui.heroAside}>
          <Signature motion={motion} active={diagnosticMode} onToggle={onToggleDiagnostic} />
          <Box sx={ui.socialRow}>
            {config.socials.map((s) => (
              <Link key={s.label} href={s.href} target="_blank" rel="noreferrer" sx={ui.socialLink}>
                {s.label}
                <ArrowUpRight />
              </Link>
            ))}
            <Link href={'mailto:' + config.identity.email} sx={ui.socialLink}>
              {config.identity.email}
              <ArrowUpRight />
            </Link>
          </Box>
        </Box>
      </Box>
      <Box sx={ui.statsGrid}>
        {config.stats.map((s) => (
          <Box key={s.label} sx={ui.stat}>
            <Box component="strong" sx={ui.statValue}>
              {s.value}
            </Box>
            <Box component="span" sx={ui.statLabel}>
              {s.label}
            </Box>
          </Box>
        ))}
        <Link
          href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fportfolioasrbl.vercel.app%2F"
          sx={[
            ui.stat,
            {
              alignItems: 'start',
              gridColumn: { xs: '1 / -1', md: 'auto' },
              '&:hover': { textDecoration: 'underline' },
            },
          ]}
        >
          <Box component="strong" sx={ui.statValue}>
            Lighthouse <ArrowUpRight />
          </Box>
          <Box component="span" sx={ui.statLabel}>
            {fr ? 'Tester le site public' : 'Test the public site'}
          </Box>
        </Link>
      </Box>
    </Box>
  )
}
