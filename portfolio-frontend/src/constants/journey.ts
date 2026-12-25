import { COUNTRY_PATHS } from './map-paths'

export type CountryKey = keyof typeof COUNTRY_PATHS

export interface MapCity {
  id: string
  country: CountryKey
  x: number
  y: number
  matches: string[]
  label: { fr: string; en: string }
  anchor: 'start' | 'middle' | 'end'
  mobileOffset: [number, number]
  desktopOffset: [number, number]
}

export const MAP_CITIES: MapCity[] = [
  {
    id: 'antananarivo',
    country: 'madagascar',
    x: 795.1,
    y: 946.9,
    matches: ['tananarive', 'antananarivo'],
    label: { fr: 'Tananarive', en: 'Antananarivo' },
    anchor: 'end',
    mobileOffset: [-34, -18],
    desktopOffset: [-18, 36],
  },
  {
    id: 'dakar',
    country: 'senegal',
    x: 145.3,
    y: 605.7,
    matches: ['dakar'],
    label: { fr: 'Dakar', en: 'Dakar' },
    anchor: 'start',
    mobileOffset: [34, -22],
    desktopOffset: [26, -20],
  },
  {
    id: 'mauritius',
    country: 'mauritius',
    x: 895.5,
    y: 961.4,
    matches: ['maurice', 'mauritius'],
    label: { fr: 'Maurice', en: 'Mauritius' },
    anchor: 'middle',
    mobileOffset: [10, 56],
    desktopOffset: [-4, 44],
  },
  {
    id: 'rouen',
    country: 'france',
    x: 331,
    y: 184.1,
    matches: ['rouen'],
    label: { fr: 'Rouen', en: 'Rouen' },
    anchor: 'start',
    mobileOffset: [36, -22],
    desktopOffset: [28, -20],
  },
]

export const ROUTE_CURVATURES: Record<string, number> = {
  'antananarivo-dakar': -0.16,
  'dakar-mauritius': -0.2,
  'mauritius-rouen': 0.14,
}

export const DEFAULT_ROUTE_CURVATURE = 0.12

export const fallbackEducation = [
  {
    periodStart: '2011-09-01T00:00:00+00:00',
    locationFr: 'Tananarive et Dakar',
    locationEn: 'Antananarivo and Dakar',
    descriptionFr: 'Collège, lycée, bac scientifique',
    descriptionEn: 'Middle school, high school, science baccalaureate',
    displayOrder: 0,
  },
  {
    periodStart: '2017-09-01T00:00:00+00:00',
    locationFr: 'Île Maurice',
    locationEn: 'Mauritius',
    descriptionFr: 'Bachelor à Supinfo, stages chez Accenture et Unicity',
    descriptionEn: "Bachelor's degree at Supinfo, internships at Accenture and Unicity",
    displayOrder: 1,
  },
  {
    periodStart: '2021-09-01T00:00:00+00:00',
    locationFr: 'Rouen, développeur',
    locationEn: 'Rouen, developer',
    descriptionFr: 'Alternance chez FTEL, master au CESI',
    descriptionEn: "Apprenticeship at FTEL, master's degree at CESI",
    displayOrder: 2,
  },
  {
    periodStart: '2023-09-01T00:00:00+00:00',
    locationFr: 'Rouen, responsable QA',
    locationEn: 'Rouen, QA lead',
    descriptionFr: 'Stratégie de test de FTEL bâtie de zéro, transition vers le code assisté par IA',
    descriptionEn: "FTEL's test strategy built from scratch, transition to AI-assisted coding",
    displayOrder: 3,
  },
]
