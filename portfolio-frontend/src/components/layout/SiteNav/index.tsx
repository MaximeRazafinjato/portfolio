import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SECTION_IDS } from '@/constants/navigation'
import { useContactDetails } from '@/hooks/useContactDetails'
import { useHasArticles } from '@/hooks/useHasArticles'
import { useLocale } from '@/hooks/useLocale'

interface SiteNavProps {
  isHomePage: boolean
}

export default function SiteNav({ isHomePage }: SiteNavProps) {
  const { t, i18n } = useTranslation()
  const locale = useLocale()
  const { name, cvUrl } = useContactDetails()
  const hasArticles = useHasArticles()
  const otherLocale = locale === 'fr' ? 'en' : 'fr'

  const handleLanguageChange = () => {
    i18n.changeLanguage(otherLocale)
  }

  return (
    <header className={isHomePage ? 'site-nav site-nav-home' : 'site-nav site-nav-page'}>
      {!isHomePage && (
        <Link to="/" className="site-nav-name">
          {name}
        </Link>
      )}
      <nav aria-label={t('accessibility.mainNavigation')}>
        <Link to={`/#${SECTION_IDS.journey}`} className="max-lg:hidden">
          {t('nav.journey')}
        </Link>
        <Link to={`/#${SECTION_IDS.projects}`} className="max-lg:hidden">
          {t('nav.projects')}
        </Link>
        {hasArticles && (
          <Link to="/blog" className="max-lg:hidden">
            {t('nav.blog')}
          </Link>
        )}
        <Link to={`/#${SECTION_IDS.contact}`} className="max-lg:hidden">
          {t('nav.reach')}
        </Link>
        <a href={cvUrl} className={isHomePage ? undefined : 'max-lg:hidden'}>
          {t('nav.cv')}
        </a>
        <button type="button" lang={otherLocale} onClick={handleLanguageChange}>
          {t('nav.otherLanguage')}
        </button>
      </nav>
    </header>
  )
}
