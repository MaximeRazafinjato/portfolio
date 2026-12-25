import { useTranslation } from 'react-i18next'
import { ChevronRight } from 'lucide-react'
import { SECTION_IDS } from '@/constants/navigation'
import { fallbackProjects } from '@/constants/projects'
import { useProjectsQuery } from '@/domains/portfolio'
import { useLocale } from '@/hooks/useLocale'

export default function Projects() {
  const { t } = useTranslation()
  const locale = useLocale()
  const { data } = useProjectsQuery()
  const projects = data?.length ? data : fallbackProjects

  return (
    <section id={SECTION_IDS.projects} className="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">{t('projects.title')}</h2>
      <ul>
        {projects.map((project) => {
          const url = ('demoUrl' in project && project.demoUrl) || project.githubUrl
          const content = (
            <>
              <span>
                <strong>{project.name}</strong>
                <span>{locale === 'fr' ? project.descriptionFr : project.descriptionEn}</span>
              </span>
              {url && <ChevronRight aria-hidden="true" />}
            </>
          )
          return <li key={project.name}>{url ? <a href={url}>{content}</a> : <div>{content}</div>}</li>
        })}
      </ul>
    </section>
  )
}
