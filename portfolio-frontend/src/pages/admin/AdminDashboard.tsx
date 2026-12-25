import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { ADMIN_SECTION_GROUPS } from '@/constants/admin-sections'
import { useArticlesQuery } from '@/domains/blog'
import { useEducationQuery, useExperiencesQuery } from '@/domains/career'
import { useProjectsQuery, useSkillCategoriesQuery, useSkillsQuery, useSoftSkillsQuery } from '@/domains/portfolio'
import { useLanguagesQuery, useSocialLinksQuery } from '@/domains/profile'

export default function AdminDashboard() {
  const { data: socialLinks } = useSocialLinksQuery()
  const { data: languages } = useLanguagesQuery()
  const { data: experiences } = useExperiencesQuery()
  const { data: education } = useEducationQuery()
  const { data: skillCategories } = useSkillCategoriesQuery()
  const { data: skills } = useSkillsQuery()
  const { data: softSkills } = useSoftSkillsQuery()
  const { data: projects } = useProjectsQuery()
  const { data: articles } = useArticlesQuery({ includeUnpublished: true })

  const counts: Record<string, number | undefined> = {
    '/admin/social-links': socialLinks?.length,
    '/admin/languages': languages?.length,
    '/admin/experiences': experiences?.length,
    '/admin/education': education?.length,
    '/admin/skill-categories': skillCategories?.length,
    '/admin/skills': skills?.length,
    '/admin/soft-skills': softSkills?.length,
    '/admin/projects': projects?.length,
    '/admin/blog': articles?.totalCount,
  }

  return (
    <div className="space-y-10">
      <h1 className="font-display text-4xl font-bold">Contenu du site</h1>
      {ADMIN_SECTION_GROUPS.map(({ title, sections }) => (
        <section key={title}>
          <h2 className="mb-2 text-lg font-semibold">{title}</h2>
          <ul className="border-b">
            {sections.map(({ to, label, icon: Icon }) => (
              <li key={to} className="border-t">
                <Link to={to} className="flex min-h-14 items-center gap-4 px-2 hover:bg-muted">
                  <Icon className="size-5 text-bougainvillea" />
                  <span className="mr-auto font-medium">{label}</span>
                  <span className="tabular-nums text-muted-foreground">{counts[to]}</span>
                  <ChevronRight className="size-5 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
