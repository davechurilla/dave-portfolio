export function ProjectSkeleton() {
  return (
    <div className="animate-pulse motion-reduce:animate-none">
      <p className="sr-only">Loading project…</p>
      <div className="h-10 w-2/3 rounded bg-foreground/10" />
      <div className="mt-3 h-5 w-1/3 rounded bg-foreground/10" />
      <div className="mt-8 aspect-video w-full rounded-lg bg-foreground/10" />
    </div>
  )
}
