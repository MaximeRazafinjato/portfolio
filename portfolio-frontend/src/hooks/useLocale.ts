import { useTranslation } from 'react-i18next'

export type Locale = 'fr' | 'en'

export function useLocale(): Locale {
  const { i18n } = useTranslation()
  return i18n.resolvedLanguage === 'en' ? 'en' : 'fr'
}
