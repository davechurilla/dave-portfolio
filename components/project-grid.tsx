import {HoverList} from '@/components/hover-list'
import {ProjectCard, type CardProject} from '@/components/project-card'

export function ProjectGrid({projects, wide = false}: {projects: CardProject[]; wide?: boolean}) {
  return (
    <HoverList className={`mt-6 grid gap-5 ${wide ? '' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
      {projects.map((p) => (
        <li key={p._id} data-card className="group/item relative flex data-[hover=active]:z-10">
          <ProjectCard project={p} wide={wide} />
        </li>
      ))}
    </HoverList>
  )
}
