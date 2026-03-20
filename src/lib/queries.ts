const groq = String.raw

// ─── Types ───────────────────────────────────────────────────────────────────

export interface SanityImage {
  _type: 'image'
  asset: { _ref: string; _type: 'reference' }
  alt?: string
  hotspot?: { x: number; y: number }
}

export interface Post {
  _id: string
  _type: 'blogPost'
  title: string
  slug: { current: string }
  publishedAt: string
  excerpt?: string
  coverImage?: SanityImage
  tags?: string[]
  body?: unknown[]
  seo?: {
    metaTitle?: string
    metaDescription?: string
    ogImage?: SanityImage
  }
}

export interface Project {
  _id: string
  _type: 'project'
  title: string
  slug: { current: string }
  summary: string
  stack?: string[]
  outcomes?: string
  coverImage?: SanityImage
  externalUrl?: string
  featured?: boolean
}

// ─── Queries ─────────────────────────────────────────────────────────────────

export const ALL_POSTS_QUERY = groq`
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    publishedAt,
    excerpt,
    coverImage,
    tags
  }
`

export const POST_BY_SLUG_QUERY = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    publishedAt,
    excerpt,
    coverImage,
    tags,
    body,
    seo
  }
`

export const ALL_PROJECTS_QUERY = groq`
  *[_type == "project"] | order(featured desc, title asc) {
    _id,
    title,
    slug,
    summary,
    stack,
    coverImage,
    externalUrl,
    featured
  }
`

export const PROJECT_BY_SLUG_QUERY = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    summary,
    stack,
    outcomes,
    coverImage,
    externalUrl,
    featured
  }
`
