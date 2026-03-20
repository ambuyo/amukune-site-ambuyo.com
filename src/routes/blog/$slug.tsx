import { createFileRoute, Link } from '@tanstack/react-router'
import { usePost } from '@/hooks/usePost'
import { urlFor } from '@/lib/sanity'
import { PortableText } from '@portabletext/react'
import { SEO } from '@/components/SEO'

export const Route = createFileRoute('/blog/$slug')({
  component: BlogPost,
})

function BlogPost() {
  const { slug } = Route.useParams()
  const { data: post, isLoading, isError } = usePost(slug)

  if (isLoading) return <div className="state">Loading...</div>
  if (isError || !post) return <div className="state">Post not found.</div>

  return (
    <>
      <SEO
        title={post.seo?.metaTitle ?? post.title}
        description={post.seo?.metaDescription ?? post.excerpt ?? ''}
        image={
          post.seo?.ogImage
            ? urlFor(post.seo.ogImage).width(1200).url()
            : post.coverImage
              ? urlFor(post.coverImage).width(1200).url()
              : undefined
        }
        url={`https://ambuyo.com/blog/${post.slug.current}`}
      />
      <main className="page">
        <Link to="/blog" className="back-link">← Writing</Link>

        <header className="post-header">
          <h1 className="post-title">{post.title}</h1>
          <div className="post-byline">
            <time>
              {new Date(post.publishedAt).toLocaleDateString('en-GB', {
                day: 'numeric', month: 'long', year: 'numeric',
              })}
            </time>
            {post.tags?.length ? (
              <>
                <span>·</span>
                <span>{post.tags.join(', ')}</span>
              </>
            ) : null}
          </div>
        </header>

        {post.coverImage && (
          <img
            className="post-cover"
            src={urlFor(post.coverImage).width(1440).url()}
            alt={post.coverImage.alt ?? post.title}
          />
        )}

        {post.body && (
          <div className="prose">
            <PortableText value={post.body as Parameters<typeof PortableText>[0]['value']} />
          </div>
        )}
      </main>
    </>
  )
}
