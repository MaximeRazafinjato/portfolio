import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CodeXml, Mail, MapPin, Newspaper, UserRound } from 'lucide-react'
import { HOME_SECTION_IDS, SECTION_IDS } from '@/constants/navigation'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useHasArticles } from '@/hooks/useHasArticles'

const BLOG_TAB_ID = 'blog'

interface TabBarProps {
  isHomePage: boolean
}

export default function TabBar({ isHomePage }: TabBarProps) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const hasArticles = useHasArticles()
  const activeSection = useActiveSection(HOME_SECTION_IDS)
  const activeTab = isHomePage ? activeSection : pathname.split('/')[1]

  const tabs = [
    { id: SECTION_IDS.profile, to: `/#${SECTION_IDS.profile}`, label: t('nav.me'), icon: UserRound },
    { id: SECTION_IDS.journey, to: `/#${SECTION_IDS.journey}`, label: t('nav.journey'), icon: MapPin },
    { id: SECTION_IDS.projects, to: `/#${SECTION_IDS.projects}`, label: t('nav.projects'), icon: CodeXml },
    ...(hasArticles ? [{ id: BLOG_TAB_ID, to: '/blog', label: t('nav.blog'), icon: Newspaper }] : []),
    { id: SECTION_IDS.contact, to: `/#${SECTION_IDS.contact}`, label: t('nav.contact'), icon: Mail },
  ]

  return (
    <nav className="tab-bar" aria-label={t('accessibility.tabNavigation')}>
      {tabs.map(({ id, to, label, icon: Icon }) => (
        <Link key={id} to={to} aria-current={id === activeTab ? 'true' : undefined}>
          <Icon aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  )
}
