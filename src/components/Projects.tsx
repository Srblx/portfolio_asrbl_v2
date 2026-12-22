import { Box, ButtonBase } from '@mui/material'
import { lazy, Suspense, useState } from 'react'
import type { PortfolioConfig, Project } from '../types/portfolio'
import { useLanguage } from '../i18nContext'
import { ui } from '../uiStyles'
import { ArrowUpRight } from './Icons'
import { ProjectPreview } from './ProjectPreview'
import './projects.css'

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((module) => ({
    default: module.ProjectModal,
  })),
)

function pad(value: number) {
  return String(value).padStart(2, '0')
}

export function Projects({ config }: { config: PortfolioConfig }) {
  const { t } = useLanguage()
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  if (!config.projects.length) return null
  return (
    <>
      <Box component="section" id="projets" sx={ui.sectionShell} data-diagnostic={t('diagnosticProjects')}>
        <Box className="projects-heading">
          <Box component="span" sx={ui.eyebrow}>
            02 / {t('projects')}
          </Box>
          <Box component="h2" sx={ui.sectionTitle}>
            {t('selectedWork')}
            <span aria-hidden>.</span>
          </Box>
        </Box>
        <div className="cinema-stack">
          {config.projects.map((project, index) => (
            <article className="cinema-frame" id={project.slug} tabIndex={-1} key={project.slug} data-diagnostic-unit>
              <div className="cinema-meta">
                <span>
                  {pad(index + 1)} / {pad(config.projects.length)}
                </span>
                <span>{project.year}</span>
              </div>
              <div className="cinema-screen" aria-hidden={project.image ? true : undefined}>
                <ProjectPreview project={project} />
              </div>
              <div className="cinema-caption">
                <span>{project.eyebrow}</span>
                <h3>{project.title}</h3>
                <ButtonBase aria-haspopup="dialog" onClick={() => setActiveProject(project)}>
                  {t('readCaseStudy')} <ArrowUpRight />
                </ButtonBase>
              </div>
            </article>
          ))}
        </div>
      </Box>
      {activeProject && (
        <Suspense fallback={null}>
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        </Suspense>
      )}
    </>
  )
}
