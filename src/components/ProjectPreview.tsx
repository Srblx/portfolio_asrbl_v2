import type { Project } from '../types/portfolio'
import { useLanguage } from '../i18nContext'
import { ArrowRight } from './Icons'
export function ProjectPreview({ project }: { project: Project }) {
  const { language, t } = useLanguage()
  const fr = language === 'fr'
  if (!project.image && project.slug !== 'crypto-trading-bot') return null
  return (
    <figure className="project-preview">
      {project.image ? (
        <img
          src={project.image}
          width={project.imageWidth}
          height={project.imageHeight}
          decoding="async"
          loading="lazy"
          alt={t('projectPreview') + ' · ' + project.title}
          style={{ objectPosition: project.imagePosition ?? 'center' }}
        />
      ) : (
        <div className="project-flow">
          <span>Telegram</span>
          <ArrowRight />
          <span>{fr ? 'Stratégie' : 'Strategy'}</span>
          <ArrowRight />
          <span>{fr ? 'Exécution' : 'Execution'}</span>
        </div>
      )}
    </figure>
  )
}
