import { Box, Link } from '@mui/material'
import type { PortfolioConfig } from '../types/portfolio'
import { useLanguage } from '../i18nContext'
import { ui } from '../uiStyles'
import { ArrowUpRight } from './Icons'

type Props = {
  config: PortfolioConfig
}

export function Experience({ config }: Props) {
  const { t } = useLanguage()

  return (
    <Box
      component="section"
      sx={[ui.sectionShell, ui.sectionBlock]}
      id="experience"
      data-diagnostic={t('diagnosticExperience')}
    >
      <Box data-reveal sx={[ui.sectionHeading, ui.sectionHeadingCompact, ui.reveal]}>
        <Box>
          <Box component="span" sx={ui.eyebrow}>
            {t('experience')}
          </Box>
          <Box component="h2" sx={ui.sectionTitle}>
            {t('experienceHeading')}
          </Box>
        </Box>
      </Box>

      <Box sx={ui.experienceList}>
        {config.experience.map((item) => (
          <Box
            component="article"
            key={`${item.company}-${item.role}-${item.period}`}
            data-experience-row
            data-diagnostic-unit
            sx={ui.experienceRow}
          >
            <Box data-experience-line sx={ui.experienceLine} />
            <Box data-experience-period sx={ui.experiencePeriod}>
              {item.period}
            </Box>
            <Box sx={ui.experienceMain}>
              <Box data-experience-piece sx={ui.experienceTitle}>
                <Box component="h3" sx={ui.experienceRole}>
                  {item.role}
                </Box>
                {item.url ? (
                  <Link href={item.url} target="_blank" rel="noreferrer" sx={ui.experienceCompany}>
                    {item.company}
                    <ArrowUpRight />
                  </Link>
                ) : (
                  <Box component="span" sx={ui.experienceCompany}>
                    {item.company}
                  </Box>
                )}
              </Box>
              {item.location && (
                <Box data-experience-piece component="span" sx={ui.experienceLocation}>
                  {item.location}
                </Box>
              )}
              <Box data-experience-piece component="p" sx={ui.experienceCopy}>
                {item.description}
              </Box>
              {item.highlights && (
                <Box component="ul" sx={ui.highlights}>
                  {item.highlights.map((highlight) => (
                    <Box data-experience-highlight component="li" key={highlight} sx={ui.highlight}>
                      {highlight}
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
