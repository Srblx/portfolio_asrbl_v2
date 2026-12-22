import { Box, Button, IconButton, Modal } from '@mui/material'
import type { Project } from '../types/portfolio'
import { useLanguage } from '../i18nContext'
import { ProjectPreview } from './ProjectPreview'
import { ui } from '../uiStyles'
import { ArrowUpRight, Close, Github } from './Icons'

type Props = {
  project: Project
  onClose: () => void
}

export function ProjectModal({ project, onClose }: Props) {
  const { t } = useLanguage()
  return (
    <Modal
      open
      onClose={onClose}
      sx={ui.modalBackdrop}
      aria-labelledby="project-modal-title"
      aria-describedby="project-modal-description"
      slotProps={{ backdrop: { sx: { backgroundColor: 'transparent' } } }}
    >
      <Box
        component="article"
        role="dialog"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-description"
        aria-modal="true"
        tabIndex={-1}
        sx={ui.projectModal}
      >
        <IconButton sx={ui.modalClose} onClick={onClose} aria-label={t('close')}>
          <Close />
        </IconButton>
        <Box component="span" sx={ui.eyebrow}>
          {t('caseStudy')} · {project.year}
        </Box>
        <Box component="h2" id="project-modal-title" sx={ui.projectModalTitle}>
          {project.title}
        </Box>
        <Box component="p" id="project-modal-description" sx={ui.modalLead}>
          {project.description}
        </Box>

        <ProjectPreview project={project} />
        <Box sx={ui.modalMeta}>
          <Box sx={ui.modalMetaItem}>
            <Box component="span" sx={ui.modalLabel}>
              {t('role')}
            </Box>
            <Box component="strong">{project.role}</Box>
          </Box>
          <Box sx={ui.modalMetaItem}>
            <Box component="span" sx={ui.modalLabel}>
              {t('stack')}
            </Box>
            <Box component="strong">{project.tags.join(' · ')}</Box>
          </Box>
        </Box>

        {project.caseStudy && (
          <Box sx={ui.caseStudyGrid}>
            <Box component="section" sx={ui.caseStudySection}>
              <Box component="span" sx={ui.modalLabel}>
                01 · {t('problem')}
              </Box>
              <Box component="p" sx={ui.caseStudyCopy}>
                {project.caseStudy.problem}
              </Box>
            </Box>
            <Box component="section" sx={ui.caseStudySection}>
              <Box component="span" sx={ui.modalLabel}>
                02 · {t('solution')}
              </Box>
              <Box component="p" sx={ui.caseStudyCopy}>
                {project.caseStudy.solution}
              </Box>
            </Box>
            <Box component="section" sx={ui.caseStudySection}>
              <Box component="span" sx={ui.modalLabel}>
                03 · {t('impact')}
              </Box>
              <Box component="p" sx={ui.caseStudyCopy}>
                {project.caseStudy.impact}
              </Box>
            </Box>
          </Box>
        )}

        <Box sx={ui.modalLinks}>
          {project.productUrl && (
            <Button
              component="a"
              variant="contained"
              color="primary"
              href={project.productUrl}
              target="_blank"
              rel="noreferrer"
              endIcon={<ArrowUpRight />}
            >
              {t('testProduct')}
            </Button>
          )}
          {project.liveUrl && (
            <Button
              component="a"
              variant="contained"
              color="primary"
              href={project.liveUrl}
              target={project.slug === 'asrbl' ? '_self' : '_blank'}
              rel="noreferrer"
              endIcon={<ArrowUpRight />}
            >
              {project.liveLabel ?? t('viewProject')}
            </Button>
          )}
          {project.sourceUrl && (
            <Button
              component="a"
              variant="outlined"
              color="inherit"
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
              startIcon={<Github />}
            >
              {t('sourceCode')}
            </Button>
          )}
        </Box>
      </Box>
    </Modal>
  )
}
