import type {Metadata} from 'next'
import {NotFoundContent} from '@/components/not-found-content'
import {SiteShell} from '@/components/site-shell'

export const metadata: Metadata = {title: 'Page not found'}

// Shown for URLs that match no route, so it has to bring its own header and footer.
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  )
}
