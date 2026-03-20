import { useQuery } from '@tanstack/react-query'
import { client } from '@/lib/sanity'
import { ALL_PROJECTS_QUERY, type Project } from '@/lib/queries'

export function useProjects() {
  return useQuery<Project[]>({
    queryKey: ['projects'],
    queryFn: () => client.fetch(ALL_PROJECTS_QUERY),
    staleTime: 15 * 60 * 1000,
  })
}
