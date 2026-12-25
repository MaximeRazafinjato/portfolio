import { useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SECTION_IDS } from '@/constants/navigation'
import JourneyMap from './_components/JourneyMap'
import JourneySteps from './_components/JourneySteps'
import { buildRoutes } from './routes'
import { useJourneySteps } from './useJourneySteps'

const DESKTOP_QUERY = '(min-width: 1024px)'

export default function Journey() {
  const { t } = useTranslation()
  const steps = useJourneySteps()
  const routes = useMemo(() => buildRoutes(steps), [steps])
  const scrollerRef = useRef<HTMLOListElement>(null)
  const lastIndex = steps.length - 1
  const [selectedIndex, setSelectedIndex] = useState(() =>
    window.matchMedia(DESKTOP_QUERY).matches ? Number.MAX_SAFE_INTEGER : 0,
  )
  const activeIndex = Math.min(selectedIndex, lastIndex)

  const getScrollRange = () => {
    const scroller = scrollerRef.current
    return scroller ? scroller.scrollWidth - scroller.clientWidth : 0
  }

  const handleScroll = () => {
    const range = getScrollRange()
    if (scrollerRef.current && range > 0) {
      setSelectedIndex(Math.round((scrollerRef.current.scrollLeft / range) * lastIndex))
    }
  }

  const handleSelect = (index: number) => {
    const range = getScrollRange()
    if (range > 0) {
      scrollerRef.current?.scrollTo({ left: (range * index) / lastIndex })
      return
    }
    setSelectedIndex(index)
  }

  const handleSelectCity = (cityId: string) => {
    const matchingIndexes = steps.flatMap(({ cities }, index) => (cities.some(({ id }) => id === cityId) ? [index] : []))
    const targetIndex = matchingIndexes[matchingIndexes.length - 1]
    if (targetIndex !== undefined) handleSelect(targetIndex)
  }

  return (
    <section id={SECTION_IDS.journey} className="journey" aria-labelledby="journey-title">
      <h2 id="journey-title">{t('nav.journey')}</h2>
      <JourneyMap
        routes={routes}
        activeIndex={activeIndex}
        activeCities={steps[activeIndex].cities}
        onSelectCity={handleSelectCity}
      />
      <JourneySteps
        steps={steps}
        activeIndex={activeIndex}
        scrollerRef={scrollerRef}
        onSelect={handleSelect}
        onScroll={handleScroll}
      />
    </section>
  )
}
