import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SEO from '@/components/common/SEO'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useArticlesQuery } from '@/domains/blog'
import { useLocale } from '@/hooks/useLocale'
import { formatLongDate } from '@/utils/formatters'

const PAGE_SIZE = 6

export default function BlogListPage() {
  const { t } = useTranslation()
  const locale = useLocale()
  const [page, setPage] = useState(1)
  const { data, isLoading, isError } = useArticlesQuery({ page, pageSize: PAGE_SIZE, includeUnpublished: false })
  const articles = data?.items ?? []
  const totalPages = data?.totalPages ?? 0

  const handlePreviousPage = () => setPage((currentPage) => Math.max(1, currentPage - 1))
  const handleNextPage = () => setPage((currentPage) => Math.min(totalPages, currentPage + 1))

  return (
    <div className="blog-page">
      <SEO title={t('seo.blogTitle')} description={t('seo.blogDescription')} url="/blog" />
      <h1>{t('blog.title')}</h1>

      {isLoading && <Skeleton className="mt-8 h-64 w-full" />}
      {isError && <p className="mt-6">{t('common.error')}</p>}
      {data && !articles.length && <p className="mt-6">{t('blog.noArticles')}</p>}

      {articles.length > 0 && (
        <ul className="blog-list">
          {articles.map((article) => (
            <li key={article.id}>
              <Link to={`/blog/${article.slug}`}>
                <time dateTime={article.publishedAt || article.createdAt}>
                  {formatLongDate(article.publishedAt || article.createdAt, locale)}
                </time>
                <h2>{locale === 'fr' ? article.title : article.titleEn}</h2>
                <p>{locale === 'fr' ? article.excerpt : article.excerptEn}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <div className="blog-pagination">
          <Button variant="outline" onClick={handlePreviousPage} disabled={page === 1}>
            {t('blog.previousPage')}
          </Button>
          <span>{`${page} / ${totalPages}`}</span>
          <Button variant="outline" onClick={handleNextPage} disabled={page >= totalPages}>
            {t('blog.nextPage')}
          </Button>
        </div>
      )}
    </div>
  )
}
