import { useQuery } from '@tanstack/react-query'
import { client } from '@/lib/sanity'
import { POST_BY_SLUG_QUERY, type Post } from '@/lib/queries'

export function usePost(slug: string) {
  return useQuery<Post>({
    queryKey: ['post', slug],
    queryFn: () => client.fetch(POST_BY_SLUG_QUERY, { slug }),
    enabled: !!slug,
    staleTime: 10 * 60 * 1000,
  })
}
