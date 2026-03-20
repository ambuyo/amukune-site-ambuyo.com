import { useQuery } from '@tanstack/react-query'
import { client } from '@/lib/sanity'
import { PROJECT_BY_SLUG_QUERY, type Project } from '@/lib/queries'

export function useProject(slug: string) {
  return useQuery<Project>({
    queryKey: ['project', slug],
    queryFn: () => client.fetch(PROJECT_BY_SLUG_QUERY, { slug }),
    enabled: !!slug,
    staleTime: 10 * 60 * 1000,
  })
}
