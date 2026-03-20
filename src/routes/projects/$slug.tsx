import { createFileRoute, Link } from '@tanstack/react-router'
import { useProject } from '@/hooks/useProject'
import { urlFor } from '@/lib/sanity'
import { SEO } from '@/components/SEO'

export const Route = createFileRoute('/projects/$slug')({
  component: ProjectDetail,
})

function ProjectDetail() {
  const { slug } = Route.useParams()
  const { data: project, isLoading, isError } = useProject(slug)

  if (isLoading) return <div className="state">Loading...</div>
  if (isError || !project) return <div className="state">Project not found.</div>

  return (
    <>
      <SEO
        title={`${project.title} — Victor Ambuyo`}
        description={project.summary}
        image={project.coverImage ? urlFor(project.coverImage).width(1200).url() : undefined}
        url={`https://ambuyo.com/projects/${project.slug.current}`}
      />
      <main className="page">
        <Link to="/projects" className="back-link">← Work</Link>

        <header className="project-header">
          <h1 className="project-title">{project.title}</h1>
          {project.featured && <span className="tag tag-featured">Featured</span>}
        </header>

        {project.coverImage && (
          <img
            className="project-cover"
            src={urlFor(project.coverImage).width(1440).url()}
            alt={project.coverImage.alt ?? project.title}
          />
        )}

        <p className="project-summary">{project.summary}</p>

        {project.stack?.length ? (
          <div className="project-meta">
            <p className="project-meta-label">Stack</p>
            <div className="project-card-stack">
              {project.stack.map((tech: string) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
            </div>
          </div>
        ) : null}

        {project.outcomes && (
          <div className="project-outcomes">{project.outcomes}</div>
        )}

        {project.externalUrl && (
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            View project →
          </a>
        )}
      </main>
    </>
  )
}
