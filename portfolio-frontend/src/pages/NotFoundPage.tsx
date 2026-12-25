import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SEO from '@/components/common/SEO'
import { Button } from '@/components/ui/button'

export default function NotFoundPage() {
  const { t } = useTranslation()

  const handleGoBack = () => window.history.back()

  return (
    <main className="grid min-h-svh place-content-center gap-5 bg-night px-6 text-white">
      <SEO title={t('seo.notFoundTitle')} description={t('seo.notFoundDescription')} noIndex />
      <p className="font-display text-8xl font-bold text-sun">404</p>
      <h1 className="font-display text-4xl font-bold">{t('notFound.title')}</h1>
      <p className="max-w-md text-lg">{t('notFound.description')}</p>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg" className="bg-sun text-night hover:bg-white">
          <Link to="/">{t('notFound.backHome')}</Link>
        </Button>
        <Button size="lg" variant="outline" className="bg-transparent" onClick={handleGoBack}>
          {t('notFound.goBack')}
        </Button>
      </div>
    </main>
  )
}
