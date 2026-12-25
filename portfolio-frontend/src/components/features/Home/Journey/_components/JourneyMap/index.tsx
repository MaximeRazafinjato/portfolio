import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { MAP_CITIES, type CountryKey, type MapCity } from '@/constants/journey'
import { COUNTRY_PATHS } from '@/constants/map-paths'
import { useLocale } from '@/hooks/useLocale'
import { cn } from '@/lib/utils'
import type { JourneyRoute } from '../../routes'

const PIN_PATH =
  'M0 0C-5-12-18-22-18-36a18 18 0 1 1 36 0C18-22 5-12 0 0ZM0-43a7 7 0 1 0 0 14a7 7 0 1 0 0-14Z'

interface JourneyMapProps {
  routes: JourneyRoute[]
  activeIndex: number
  activeCities: MapCity[]
  onSelectCity: (cityId: string) => void
}

function getLabelStyle({ mobileOffset, desktopOffset }: MapCity): CSSProperties {
  return {
    '--mobile-x': `${mobileOffset[0]}px`,
    '--mobile-y': `${mobileOffset[1]}px`,
    '--desktop-x': `${desktopOffset[0]}px`,
    '--desktop-y': `${desktopOffset[1]}px`,
  } as CSSProperties
}

export default function JourneyMap({ routes, activeIndex, activeCities, onSelectCity }: JourneyMapProps) {
  const { t } = useTranslation()
  const locale = useLocale()
  const countries = Object.entries(COUNTRY_PATHS) as [CountryKey, string][]

  return (
    <div className="journey-map">
      <svg viewBox="95 70 900 1010" preserveAspectRatio="xMaxYMax meet" role="img" aria-label={t('journey.mapLabel')}>
        <use href="#map-land" className="map-land" />
        {countries.map(([country, path]) => (
          <path
            key={country}
            d={path}
            className={cn('map-country', activeCities.some((city) => city.country === country) && 'is-active')}
          />
        ))}
        <text className="map-sea" x="785" y="760">
          {t('journey.indianOcean')}
        </text>
        {routes.map(({ id, path, stepIndex }) => (
          <path key={id} d={path} pathLength={1} className={cn('map-route', stepIndex <= activeIndex && 'is-active')} />
        ))}
        {MAP_CITIES.map((city) => (
          <g
            key={city.id}
            className={cn('map-city', activeCities.includes(city) && 'is-active')}
            transform={`translate(${city.x},${city.y})`}
            onClick={() => onSelectCity(city.id)}
          >
            {activeCities.includes(city) ? <path className="map-pin" d={PIN_PATH} /> : <circle />}
            <text textAnchor={city.anchor} style={getLabelStyle(city)}>
              {city.label[locale]}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
