import { useTranslation } from 'react-i18next'
import AiTopics from '@/components/features/Services/_components/AiTopics'
import { SERVICE_SECTION_IDS, TRAINING_STEPS } from '@/constants/services'

export default function Training() {
  const { t } = useTranslation()

  return (
    <section id={SERVICE_SECTION_IDS.training} className="services-section" aria-labelledby="training-title">
      <h2 id="training-title">{t('services.training.title')}</h2>
      <div className="services-columns">
        <p className="services-lead">{t('services.training.lead')}</p>
        <ol className="services-main training-steps">
          {TRAINING_STEPS.map((step) => (
            <li key={step}>
              <span>{t(`services.training.steps.${step}.when`)}</span>
              <div>
                <h3>{t(`services.training.steps.${step}.title`)}</h3>
                <p>{t(`services.training.steps.${step}.text`)}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="services-aside">
          <p className="services-price">
            <strong>{t('services.training.dayPrice')}</strong>
            {t('services.training.dayUnit')}
          </p>
          <p>{t('services.training.priceDetails')}</p>
        </div>
      </div>
      <AiTopics service="training" />
    </section>
  )
}
