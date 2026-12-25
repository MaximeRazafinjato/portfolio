import { useTranslation } from 'react-i18next'
import portrait from '@/assets/portrait.webp'
import { SECTION_IDS } from '@/constants/navigation'
import { useContactDetails } from '@/hooks/useContactDetails'

const KEYWORDS = ['strategy', 'automation', 'training'] as const

export default function Intro() {
  const { t } = useTranslation()
  const { name } = useContactDetails()

  return (
    <section id={SECTION_IDS.profile} className="intro">
      <svg className="intro-sky" viewBox="0 0 390 310" preserveAspectRatio="none" aria-hidden="true">
        <path className="intro-sky-edge" d="M0,0H390V237C330,302 270,304 200,274S60,227 0,280Z" />
        <g clipPath="url(#intro-wave)">
          <rect className="intro-sky-sea" width="390" height="310" />
          <use href="#map-land" className="map-land" transform="translate(-60,-20) scale(.5)" />
        </g>
      </svg>
      <div className="intro-photo">
        <img src={portrait} alt={t('intro.photoAlt', { name })} width={720} height={1111} fetchPriority="high" />
      </div>
      <div className="intro-identity">
        <h1>{name}</h1>
        <p>{t('intro.lead')}</p>
      </div>
      <ul className="intro-keywords">
        {KEYWORDS.map((keyword) => (
          <li key={keyword}>
            <strong>{t(`intro.keywords.${keyword}.title`)}</strong>
            <span className="lg:hidden">{t(`intro.keywords.${keyword}.short`)}</span>
            <span className="hidden lg:inline">{t(`intro.keywords.${keyword}.full`)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
