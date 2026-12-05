import {SanityLive} from '@/sanity/lib/live'
import {SiteShell} from '@/components/site-shell'

export default function WebsiteLayout({children}: LayoutProps<'/'>) {
  return (
    <>
      <SiteShell>{children}</SiteShell>
      <SanityLive includeDrafts={false} />
    </>
  )
}
