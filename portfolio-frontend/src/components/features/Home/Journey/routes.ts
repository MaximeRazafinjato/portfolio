import { DEFAULT_ROUTE_CURVATURE, ROUTE_CURVATURES, type MapCity } from '@/constants/journey'
import type { JourneyStep } from './useJourneySteps'

export interface JourneyRoute {
  id: string
  path: string
  stepIndex: number
}

function buildCurve(from: MapCity, to: MapCity): string {
  const curvature = ROUTE_CURVATURES[`${from.id}-${to.id}`] ?? DEFAULT_ROUTE_CURVATURE
  const controlX = (from.x + to.x) / 2 + (to.y - from.y) * curvature
  const controlY = (from.y + to.y) / 2 - (to.x - from.x) * curvature
  return `M${from.x},${from.y}Q${controlX},${controlY} ${to.x},${to.y}`
}

export function buildRoutes(steps: JourneyStep[]): JourneyRoute[] {
  const stops = steps.flatMap(({ cities }, stepIndex) => cities.map((city) => ({ city, stepIndex })))

  return stops.slice(1).flatMap(({ city, stepIndex }, index) => {
    const previousCity = stops[index].city
    if (previousCity.id === city.id) return []
    return [{ id: `${index}-${previousCity.id}-${city.id}`, path: buildCurve(previousCity, city), stepIndex }]
  })
}
