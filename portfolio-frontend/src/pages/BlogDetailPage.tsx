import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm'
import MarkdownLink from '@/components/common/MarkdownLink'
import ReadingProgressBar from '@/components/common/ReadingProgressBar'
import SEO from '@/components/common/SEO'
import { Skeleton } from '@/components/ui/skeleton'
import { useArticleBySlugQuery } from '@/domains/blog'
import { useLocale } from '@/hooks/useLocale'
import { estimateReadTime, formatLongDate } from '@/utils/formatters'

import 'highlight.js/styles/github-dark.css'

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { t } = useTranslation()
  const locale = useLocale()
  const { data: article, isLoading } = useArticleBySlugQuery(slug)

  const backLink = (
    <Link to="/blog" className="article-back">
      <ArrowLeft className="size-5" aria-hidden="true" />
      {t('blog.backToList')}
    </Link>
  )

  if (!article) {
    return (
      <div className="blog-page article">
        {backLink}
        {isLoading ? <Skeleton className="h-96 w-full" /> : <p>{t('common.error')}</p>}
      </div>
    )
  }

  const title = locale === 'fr' ? article.title : article.titleEn
  const content = locale === 'fr' ? article.content : article.contentEn
  const excerpt = locale === 'fr' ? article.excerpt : article.excerptEn
  const displayDate = article.publishedAt || article.createdAt
  const metadata = [
    formatLongDate(displayDate, locale),
    t('blog.readTime', { minutes: estimateReadTime(content) }),
    ...article.tags,
  ]

  return (
    <>
      <SEO
        title={title}
        description={excerpt || undefined}
        url={`/blog/${article.slug}`}
        image={article.coverImageUrl || undefined}
        type="article"
        publishedTime={article.publishedAt || undefined}
        modifiedTime={article.updatedAt}
        tags={article.tags}
      />
      <ReadingProgressBar />
      <article className="blog-page article">
        {backLink}
        <h1>{title}</h1>
        <p className="article-meta">{metadata.join(', ')}</p>
        {article.coverImageUrl && <img src={article.coverImageUrl} alt="" className="article-cover" />}
        <div className="article-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={{ a: MarkdownLink }}>
            {content}
          </ReactMarkdown>
        </div>
      </article>
    </>
  )
}
