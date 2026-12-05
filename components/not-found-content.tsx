import Link from 'next/link'
import {PinnedAvatar} from '@/components/pinned-avatar'

export function NotFoundContent() {
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-6 pt-16 pb-32 sm:pb-52 lg:pb-72">
      <p className="font-mono text-sm text-accent">Error 404</p>
      <h1 className="mt-3 text-4xl font-medium sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-lg text-muted">
        The page you’re looking for has moved or doesn’t exist.
      </p>
      <p className="mt-8 flex flex-wrap gap-4">
        <Link href="/projects" className="rounded bg-foreground px-5 py-2 text-background">
          View my work
        </Link>
        <Link href="/" className="rounded border px-5 py-2">
          Go home
        </Link>
      </p>
      <PinnedAvatar />
    </main>
  )
}
