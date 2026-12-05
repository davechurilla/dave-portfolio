import type {Metadata} from 'next'
import {Suspense} from 'react'
import {sanityFetch} from '@/sanity/lib/live'
import {PROJECTS_QUERY} from '@/sanity/lib/queries'
import {cachePreviewBriefly, sitePerspective} from '@/sanity/lib/preview'
import {ProjectFilter} from '@/components/project-filter'
import {ProjectGrid} from '@/components/project-grid'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Case studies of websites and CRM email campaigns.',
}

const CATEGORIES = [
  {value: 'pennymac', title: 'Pennymac'},
  {value: 'websites', title: 'Websites'},
  {value: 'crm-emails', title: 'CRM Emails'},
]

export default function ProjectsPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-medium">Work</h1>
      <p className="mt-3 max-w-2xl opacity-80">
        Much of this work is under NDA or from campaigns that have since ended, so these are
        written case studies rather than live links.
      </p>
      {/* Needed in dev, where the short preview cache life keeps the list out of the shell. */}
      <Suspense fallback={<p className="mt-12 opacity-70">Loading projects…</p>}>
        <ProjectSections />
      </Suspense>
    </main>
  )
}

async function ProjectSections() {
  'use cache'
  cachePreviewBriefly()
  const {data: projects} = await sanityFetch({
    query: PROJECTS_QUERY,
    perspective: sitePerspective,
    stega: false,
  })

  if (!projects.length) return <p className="mt-12">Case studies are coming soon.</p>

  // Pennymac sits on its own, whether or not its category has been set in the Studio.
  const categoryOf = (p: (typeof projects)[number]) =>
    p.category ?? (p.client === 'Pennymac' ? 'pennymac' : null)

  // Anything without a known category still gets listed.
  const other = projects.filter((p) => !CATEGORIES.some((c) => c.value === categoryOf(p)))
  const sections = [
    ...CATEGORIES.map((c) => ({...c, items: projects.filter((p) => categoryOf(p) === c.value)})),
    {value: 'other', title: 'Other work', items: other},
  ]

  return (
    <ProjectFilter
      sections={sections
        .filter((s) => s.items.length)
        .map(({value, title, items}) => ({
          value,
          title,
          count: items.length,
          content: <ProjectGrid projects={items} wide={value === 'pennymac'} />,
        }))}
    />
  )
}
