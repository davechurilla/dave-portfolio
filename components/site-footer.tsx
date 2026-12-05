import {SocialLinks} from '@/components/social-links'

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-6 py-5 sm:flex-row sm:items-center sm:gap-6">
        <p className="text-sm text-muted">Dave Churilla · Senior Web Developer</p>
        <SocialLinks />
      </div>
    </footer>
  )
}
