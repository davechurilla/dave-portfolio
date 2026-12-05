'use client'

// Runs during HTML parsing, before paint. The type swap avoids React's dev warning about
// script tags (see node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md).
export function InlineScript({html}: {html: string}) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{__html: html}}
    />
  )
}
