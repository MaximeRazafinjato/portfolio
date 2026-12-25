export const SECTION_IDS = {
  profile: 'profil',
  journey: 'parcours',
  projects: 'projets',
  contact: 'contact',
} as const

export const HOME_SECTION_IDS: string[] = Object.values(SECTION_IDS)
