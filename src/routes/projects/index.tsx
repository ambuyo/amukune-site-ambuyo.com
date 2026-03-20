import { createFileRoute, Link } from '@tanstack/react-router'
import { useProjects } from '@/hooks/useProjects'
import { useQueryClient } from '@tanstack/react-query'
import { client } from '@/lib/sanity'
import { PROJECT_BY_SLUG_QUERY } from '@/lib/queries'
import { SEO } from '@/components/SEO'

export const Route = createFileRoute('/projects/')({
  component: ProjectsList,
})

function ProjectsList() {
  const { data: projects, isLoading, isError } = useProjects()
  const queryClient = useQueryClient()

  function prefetchProject(slug: string) {
    queryClient.prefetchQuery({
      queryKey: ['project', slug],
      queryFn: () => client.fetch(PROJECT_BY_SLUG_QUERY, { slug }),
      staleTime: 10 * 60 * 1000,
    })
  }

  if (isLoading) return <div className="state">Loading...</div>
  if (isError)   return <div className="state">Failed to load projects.</div>

  return (
    <>
      <SEO
        title="Projects — Victor Ambuyo"
        description="Selected work and case studies by Victor Ambuyo."
        url="https://ambuyo.com/projects"
      />
      <main className="page">
        <h1 className="blog-page-title">Work</h1>
        <div>
          {projects?.map((project) => (
            <Link
              key={project._id}
              to="/projects/$slug"
              params={{ slug: project.slug.current }}
              className="project-card"
              onMouseEnter={() => prefetchProject(project.slug.current)}
            >
              <h2 className="project-card-title">{project.title}</h2>
              <p className="project-card-summary">{project.summary}</p>
              {(project.stack?.length || project.featured) && (
                <div className="project-card-stack">
                  {project.featured && <span className="tag tag-featured">Featured</span>}
                  {project.stack?.map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      </main>
    </>
  )
}
