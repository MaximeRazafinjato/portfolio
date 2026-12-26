import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowDown } from 'lucide-react'
import { SERVICE_SECTION_IDS } from '@/constants/services'

const AUDIENCES = ['training', 'automation'] as const

export default function ServicesHero() {
  const { t } = useTranslation()

  return (
    <section className="services-hero">
      <h1>{t('services.hero.title')}</h1>
      <ul>
        {AUDIENCES.map((audience) => (
          <li key={audience}>
            <Link to={`#${SERVICE_SECTION_IDS[audience]}`}>
              <span>
                {t(`services.hero.${audience}.audience`)}
                <strong>{t(`services.hero.${audience}.offer`)}</strong>
              </span>
              <ArrowDown aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <svg className="services-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path className="services-wave-edge" d="M0,40C260,95 520,80 780,42S1240,0 1440,46V90H0Z" />
        <path className="services-wave-ground" d="M0,54C260,109 520,94 780,56S1240,14 1440,60V90H0Z" />
      </svg>
    </section>
  )
}
