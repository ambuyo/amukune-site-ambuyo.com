import { createFileRoute, Link } from '@tanstack/react-router'
import { SEO } from '@/components/SEO'
import { usePosts } from '@/hooks/usePosts'
import { useProjects } from '@/hooks/useProjects'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const { data: posts } = usePosts()
  const { data: projects } = useProjects()

  const recentPosts = posts?.slice(0, 4) ?? []
  const featuredProjects = projects?.filter((p) => p.featured).slice(0, 3) ?? projects?.slice(0, 3) ?? []

  return (
    <>
      <SEO
        title="Victor Ambuyo — Brand & Growth Lead"
        description="Personal portfolio and thought leadership by Victor Ambuyo, Growth Lead and Founder based in Nairobi."
        url="https://ambuyo.com"
      />
      <main className="page">
        {/* Hero */}
        <section className="home-hero">
          <h1 className="home-name">Victor<br />Ambuyo</h1>
          <p className="home-meta">Brand &amp; Growth Lead · Nairobi, Kenya</p>
          <p className="home-bio">
            Founder of Madavi Agency. I write about growth, brand, and building companies in Africa.
            Fifteen years at the intersection of strategy, technology, and storytelling.
          </p>
        </section>

        {/* Recent Writing */}
        {recentPosts.length > 0 && (
          <section className="home-section">
            <div className="home-section-header">
              <h2 className="home-section-title">Recent Writing</h2>
              <Link to="/blog" className="home-section-link">All posts →</Link>
            </div>
            <div>
              {recentPosts.map((post) => (
                <Link
                  key={post._id}
                  to="/blog/$slug"
                  params={{ slug: post.slug.current }}
                  className="post-row"
                >
                  <span className="post-row-title">{post.title}</span>
                  <span className="post-row-date">
                    {new Date(post.publishedAt).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Selected Work */}
        {featuredProjects.length > 0 && (
          <section className="home-section">
            <div className="home-section-header">
              <h2 className="home-section-title">Selected Work</h2>
              <Link to="/projects" className="home-section-link">All projects →</Link>
            </div>
            <div>
              {featuredProjects.map((project) => (
                <Link
                  key={project._id}
                  to="/projects/$slug"
                  params={{ slug: project.slug.current }}
                  className="project-card"
                >
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-summary">{project.summary}</p>
                  {project.stack?.length ? (
                    <div className="project-card-stack">
                      {project.featured && <span className="tag tag-featured">Featured</span>}
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag">{tech}</span>
                      ))}
                    </div>
                  ) : null}
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  )
}
