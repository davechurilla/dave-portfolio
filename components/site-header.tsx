import Link from 'next/link'
import {ThemeToggle} from '@/components/theme-toggle'

const links = [
  {href: '/projects', label: 'Work'},
  {href: '/about', label: 'About'},
  {href: '/contact', label: 'Contact'},
]

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="whitespace-nowrap font-semibold">
          Dave Churilla
        </Link>
        <div className="flex items-center gap-3 sm:gap-6">
          <nav aria-label="Primary">
            <ul className="flex gap-3 text-sm sm:gap-5">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
