import { useTranslation } from 'react-i18next'
import { AI_TOPICS, type SERVICE_SECTION_IDS } from '@/constants/services'

interface AiTopicsProps {
  service: keyof typeof SERVICE_SECTION_IDS
}

export default function AiTopics({ service }: AiTopicsProps) {
  const { t } = useTranslation()

  return (
    <div className="ai-topics">
      <h3>{t(`services.${service}.topicsTitle`)}</h3>
      <ul>
        {AI_TOPICS.map((topic) => (
          <li key={topic}>
            <strong>{t(`services.${service}.topics.${topic}.title`)}</strong>
            <p>{t(`services.${service}.topics.${topic}.text`)}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
