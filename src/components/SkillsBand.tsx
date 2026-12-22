import { Box } from '@mui/material'
import { ui } from '../uiStyles'
import { useLanguage } from '../i18nContext'

type Props = {
  skills: string[]
}

export function SkillsBand({ skills }: Props) {
  const { t } = useLanguage()
  const content = [...skills, ...skills]
  return (
    <Box sx={ui.skillsBand} aria-label={t('skills')} data-diagnostic={t('diagnosticSkills')}>
      <Box data-skills sx={ui.skillsTrack}>
        {content.map((skill, index) => (
          <Box component="span" aria-hidden={index>=skills.length} key={`${skill}-${index}`} sx={ui.skill}>
            <Box component="i" sx={ui.skillDot} />
            {skill}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
