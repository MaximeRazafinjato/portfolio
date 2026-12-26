import { useTranslation } from 'react-i18next'
import { ChevronRight } from 'lucide-react'
import { SECTION_IDS } from '@/constants/navigation'
import { fallbackProjects } from '@/constants/projects'
import { useProjectsQuery } from '@/domains/portfolio'
import { useContactDetails } from '@/hooks/useContactDetails'
import { useLocale } from '@/hooks/useLocale'
import ZoomableImage from './_components/ZoomableImage'

export default function Projects() {
  const { t } = useTranslation()
  const locale = useLocale()
  const { data } = useProjectsQuery()
  const { links } = useContactDetails()
  const projects = data?.length ? data : fallbackProjects
  const githubProfile = links.find(({ platform }) => platform === 'GitHub')

  return (
    <section id={SECTION_IDS.projects} className="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">{t('projects.title')}</h2>
      <ul>
        {projects.map((project) => {
          const url = ('demoUrl' in project && project.demoUrl) || project.githubUrl
          return (
            <li key={project.name}>
              {project.imageUrl && <ZoomableImage src={project.imageUrl} name={project.name} />}
              <div>
                <strong>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </strong>
                <p>{locale === 'fr' ? project.descriptionFr : project.descriptionEn}</p>
              </div>
            </li>
          )
        })}
      </ul>
      {githubProfile && (
        <a className="projects-more" href={githubProfile.url} target="_blank" rel="noopener noreferrer">
          {t('projects.others')}
          <ChevronRight aria-hidden="true" />
        </a>
      )}
    </section>
  )
}
