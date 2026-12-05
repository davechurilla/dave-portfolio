// Typographic stand-in for work that has no presentable screenshot.
export function TextCover({
  title,
  detail,
  className = '',
}: {
  title: string
  detail?: string | null
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex aspect-video flex-col justify-end bg-[#10233f] bg-[linear-gradient(rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.07)_1px,transparent_1px)] bg-size-[28px_28px] p-6 text-white ${className}`}
    >
      <span className="font-serif text-4xl sm:text-5xl">{title}</span>
      {detail && <span className="mt-2 font-mono text-xs text-white/75">{detail}</span>}
    </div>
  )
}
