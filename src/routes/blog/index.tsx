import { createFileRoute, Link } from '@tanstack/react-router'
import { usePosts } from '@/hooks/usePosts'
import { useQueryClient } from '@tanstack/react-query'
import { client } from '@/lib/sanity'
import { POST_BY_SLUG_QUERY } from '@/lib/queries'
import { SEO } from '@/components/SEO'

export const Route = createFileRoute('/blog/')({
  component: BlogList,
})

function BlogList() {
  const { data: posts, isLoading, isError } = usePosts()
  const queryClient = useQueryClient()

  function prefetchPost(slug: string) {
    queryClient.prefetchQuery({
      queryKey: ['post', slug],
      queryFn: () => client.fetch(POST_BY_SLUG_QUERY, { slug }),
      staleTime: 10 * 60 * 1000,
    })
  }

  if (isLoading) return <div className="state">Loading...</div>
  if (isError)   return <div className="state">Failed to load posts.</div>

  return (
    <>
      <SEO
        title="Blog — Victor Ambuyo"
        description="Writing on growth, brand, and building."
        url="https://ambuyo.com/blog"
      />
      <main className="page">
        <h1 className="blog-page-title">Writing</h1>
        <div>
          {posts?.map((post) => (
            <Link
              key={post._id}
              to="/blog/$slug"
              params={{ slug: post.slug.current }}
              className="post-row"
              onMouseEnter={() => prefetchPost(post.slug.current)}
            >
              <div>
                <div className="post-row-title">{post.title}</div>
                {post.excerpt && <div className="blog-excerpt">{post.excerpt}</div>}
                {post.tags?.length ? (
                  <div className="blog-tags">
                    {post.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                ) : null}
              </div>
              <span className="post-row-date">
                {new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  )
}
