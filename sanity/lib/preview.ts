import {cacheLife} from 'next/cache'

// Local dev shows unpublished drafts; every other environment shows published content only.
export const isPreview = process.env.NODE_ENV === 'development'
export const sitePerspective = isPreview ? 'drafts' : 'published'

// Call inside a 'use cache' scope. SanityLive doesn't watch drafts here, so expire them quickly.
export function cachePreviewBriefly() {
  if (isPreview) cacheLife({stale: 30, revalidate: 1, expire: 3600})
}
