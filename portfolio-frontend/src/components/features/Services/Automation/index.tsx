import { useTranslation } from 'react-i18next'
import AiTopics from '@/components/features/Services/_components/AiTopics'
import {
  AUTOMATION_SECTORS,
  AUTOMATION_STEPS,
  AUTOMATION_STOPS,
  SERVICE_SECTION_IDS,
} from '@/constants/services'

export default function Automation() {
  const { t } = useTranslation()

  return (
    <section
      id={SERVICE_SECTION_IDS.automation}
      className="services-section automation"
      aria-labelledby="automation-title"
    >
      <h2 id="automation-title">{t('services.automation.title')}</h2>
      <div className="services-columns">
        <p className="services-lead">{t('services.automation.lead')}</p>
        <div className="services-main">
          <h3>{t('services.automation.examplesTitle')}</h3>
          <ul className="automation-sectors">
            {AUTOMATION_SECTORS.map((sector) => (
              <li key={sector}>
                <strong>{t(`services.automation.sectors.${sector}.name`)}</strong>
                <ol>
                  {AUTOMATION_STOPS.map((stop) => (
                    <li key={stop}>{t(`services.automation.sectors.${sector}.${stop}`)}</li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </div>
        <div className="services-aside">
          <h3>{t('services.automation.stepsTitle')}</h3>
          <ol>
            {AUTOMATION_STEPS.map((step) => (
              <li key={step}>{t(`services.automation.steps.${step}`)}</li>
            ))}
          </ol>
          <p className="services-price">
            <strong>{t('services.automation.price')}</strong>
          </p>
          <p>{t('services.automation.priceDetails')}</p>
        </div>
      </div>
      <AiTopics service="automation" />
    </section>
  )
}
