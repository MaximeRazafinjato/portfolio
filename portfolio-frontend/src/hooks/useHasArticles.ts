import { useArticlesQuery } from '@/domains/blog'

export function useHasArticles(): boolean {
  const { data } = useArticlesQuery({ page: 1, pageSize: 1 })
  return Boolean(data?.totalCount)
}
