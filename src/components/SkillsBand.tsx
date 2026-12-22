import { Box } from '@mui/material'
import { useEffect, useRef } from 'react'
import { ui } from '../uiStyles'
import { useLanguage } from '../i18nContext'

type Props = {
  skills: string[]
}

export function SkillsBand({ skills }: Props) {
  const { t } = useLanguage()
  const band = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = band.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const content = [...skills, ...skills]
  return (
    <Box ref={band} sx={ui.skillsBand} aria-label={t('skills')} data-diagnostic={t('diagnosticSkills')}>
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
