'use client'

import {useState, type ReactNode} from 'react'

export type FilterSection = {value: string; title: string; count: number; content: ReactNode}

export function ProjectFilter({sections}: {sections: FilterSection[]}) {
  const [selected, setSelected] = useState('all')
  const total = sections.reduce((sum, s) => sum + s.count, 0)
  const options = [{value: 'all', title: 'All', count: total}, ...sections]
  const visible = sections.filter((s) => selected === 'all' || s.value === selected)

  return (
    <>
      <div role="group" aria-label="Filter by category" className="mt-8 flex flex-wrap gap-x-6 border-b">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={selected === o.value}
            onClick={() => setSelected(o.value)}
            className="-mb-px cursor-pointer border-b-2 border-transparent pb-2.5 text-sm text-muted aria-pressed:border-accent aria-pressed:text-foreground"
          >
            {o.title} ({o.count})
          </button>
        ))}
      </div>
      {visible.map((s) => (
        <section key={s.value} className="mt-10" aria-labelledby={`${s.value}-heading`}>
          <h2 id={`${s.value}-heading`} className="text-2xl font-medium">
            {s.title}
          </h2>
          {s.content}
        </section>
      ))}
    </>
  )
}
