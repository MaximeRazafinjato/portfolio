import type { Locale } from '@/hooks/useLocale'

const WORDS_PER_MINUTE = 200

export function getYearFromDate(dateString: string): string {
  return new Date(dateString).getUTCFullYear().toString()
}

export function formatLongDate(dateString: string, locale: Locale): string {
  return new Date(dateString).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function estimateReadTime(content: string): number {
  const wordCount = content.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE))
}
