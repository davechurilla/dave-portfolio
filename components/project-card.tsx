import Image from 'next/image'
import Link from 'next/link'
import {TextCover} from '@/components/text-cover'
import {imageSize, urlFor} from '@/sanity/lib/image'
import {cardTags, usesTextCover} from '@/sanity/lib/project-display'
import type {PROJECTS_QUERY_RESULT} from '@/sanity.types'

export type CardProject = PROJECTS_QUERY_RESULT[number]

// The data-hover values are set on the parent list item by HoverList.
const motion = {
  base: 'transition-[translate,scale,box-shadow,border-color] duration-400 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none motion-safe:group-data-[hover=row]/item:translate-y-2.25 motion-safe:group-data-[hover=below]/item:translate-y-3.25 motion-safe:group-data-[hover=below-column]/item:translate-y-8',
  grid: 'motion-safe:group-data-[hover=active]/item:-translate-y-3.5 motion-safe:group-data-[hover=active]/item:scale-110',
  wide: 'motion-safe:group-data-[hover=active]/item:-translate-y-1.5 motion-safe:group-data-[hover=active]/item:scale-[1.03]',
}

export function ProjectCard({project, wide = false}: {project: CardProject; wide?: boolean}) {
  const {coverImage} = project
  const size = imageSize(800, project.coverDimensions, coverImage?.crop)
  const tags = cardTags(project.technologies)

  return (
    <article
      className={`relative flex w-full flex-col overflow-hidden rounded-lg border bg-surface group-data-[hover=active]/item:border-accent group-data-[hover=active]/item:shadow-2xl focus-within:border-accent ${motion.base} ${wide ? `${motion.wide} md:flex-row` : motion.grid}`}
    >
      {usesTextCover(project.slug, Boolean(coverImage?.asset)) ? (
        <TextCover
          title={project.client ?? project.title ?? ''}
          detail={project.role}
          className={wide ? 'md:w-1/2' : ''}
        />
      ) : (
        coverImage?.asset && (
          <Image
            src={urlFor(coverImage).width(size.width).url()}
            alt={coverImage.alt ?? ''}
            width={size.width}
            height={size.height}
            sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
            className={`h-auto w-full ${wide ? 'self-start md:w-1/2' : ''}`}
          />
        )
      )}
      <div className={`flex flex-1 flex-col gap-2 p-4 ${wide ? 'md:justify-center md:p-8' : ''}`}>
        <p className="text-sm text-muted">
          {[project.client, project.year].filter(Boolean).join(' · ')}
        </p>
        <h3 className="text-xl font-medium">
          {/* The pseudo-element makes the whole card clickable. */}
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        {project.summary && <p className="line-clamp-3 text-sm">{project.summary}</p>}
        {tags.length > 0 && (
          <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded border px-1.5 py-0.5 font-mono text-xs text-accent">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
