import { useQuery } from '@tanstack/react-query'
import { client } from '@/lib/sanity'
import { ALL_POSTS_QUERY, type Post } from '@/lib/queries'

export function usePosts() {
  return useQuery<Post[]>({
    queryKey: ['posts'],
    queryFn: () => client.fetch(ALL_POSTS_QUERY),
    staleTime: 5 * 60 * 1000,
  })
}
