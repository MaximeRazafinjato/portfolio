import type { RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { MapPin } from 'lucide-react'
import type { JourneyStep } from '../../useJourneySteps'

interface JourneyStepsProps {
  steps: JourneyStep[]
  activeIndex: number
  scrollerRef: RefObject<HTMLOListElement | null>
  onSelect: (index: number) => void
  onScroll: () => void
}

export default function JourneySteps({ steps, activeIndex, scrollerRef, onSelect, onScroll }: JourneyStepsProps) {
  const { t } = useTranslation()

  return (
    <div className="journey-dock">
      <div className="journey-years" role="group" aria-label={t('journey.yearsLabel')}>
        {steps.map(({ year, title }, index) => (
          <button
            key={year}
            type="button"
            aria-label={`${year}, ${title}`}
            aria-current={index === activeIndex ? 'step' : undefined}
            onClick={() => onSelect(index)}
          >
            {year}
          </button>
        ))}
      </div>
      <ol ref={scrollerRef} className="journey-steps" onScroll={onScroll} aria-label={t('journey.stepsLabel')}>
        {steps.map(({ year, title, description }, index) => (
          <li key={year}>
            <button type="button" aria-pressed={index === activeIndex} onClick={() => onSelect(index)}>
              <time dateTime={year}>{year}</time>
              <span className="journey-step-title">{title}</span>
              <span className="journey-step-text">{description}</span>
              <MapPin className="journey-pin" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
