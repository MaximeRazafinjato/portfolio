import { MAP_CITIES, fallbackEducation, type MapCity } from '@/constants/journey'
import { useEducationQuery } from '@/domains/career'
import { useLocale } from '@/hooks/useLocale'
import { getYearFromDate } from '@/utils/formatters'

export interface JourneyStep {
  year: string
  title: string
  description: string
  cities: MapCity[]
}

function findCities(location: string): MapCity[] {
  const normalizedLocation = location.toLowerCase()
  return MAP_CITIES.filter(({ matches }) => matches.some((match) => normalizedLocation.includes(match)))
}

export function useJourneySteps(): JourneyStep[] {
  const locale = useLocale()
  const { data } = useEducationQuery()
  const education = data?.length ? data : fallbackEducation

  return [...education]
    .sort((first, second) => first.displayOrder - second.displayOrder)
    .map((item) => ({
      year: getYearFromDate(item.periodStart),
      title: locale === 'fr' ? item.locationFr : item.locationEn,
      description: locale === 'fr' ? item.descriptionFr : item.descriptionEn,
      cities: findCities(item.locationFr),
    }))
}
