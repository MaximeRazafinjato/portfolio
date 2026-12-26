import { useTranslation } from 'react-i18next'
import portrait from '@/assets/portrait.webp'
import { useContactDetails } from '@/hooks/useContactDetails'

export default function About() {
  const { t } = useTranslation()
  const { name } = useContactDetails()

  return (
    <section className="services-section services-about" aria-labelledby="about-title">
      <div className="services-portrait">
        <img src={portrait} alt={t('intro.photoAlt', { name })} width={720} height={1111} loading="lazy" />
      </div>
      <div>
        <h2 id="about-title">{t('services.about.title')}</h2>
        <p>{t('services.about.text')}</p>
      </div>
    </section>
  )
}
