// Pennymac's only artwork is a logo, so it gets a typographic cover for now.
export function usesTextCover(slug: string | null, hasImage: boolean) {
  return slug === 'pennymac' || !hasImage
}

const GENERIC_TAGS = ['HTML5', 'CSS3', 'SCSS', 'JavaScript', 'Javascript', 'JSON', 'jQuery']

// Distinctive technologies first, generic ones last, without repeated names.
export function cardTags(technologies: ReadonlyArray<{name: string | null}> | null, limit = 3) {
  const names = [...new Set((technologies ?? []).flatMap((t) => (t.name ? [t.name] : [])))]
  return names
    .sort((a, b) => Number(GENERIC_TAGS.includes(a)) - Number(GENERIC_TAGS.includes(b)))
    .slice(0, limit)
}
