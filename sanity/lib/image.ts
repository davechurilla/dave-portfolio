import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

type Crop = {top?: number; bottom?: number; left?: number; right?: number}

// Display size at a given width that keeps the image's own proportions (after any Studio crop).
export function imageSize(
  width: number,
  dimensions?: {width?: number; height?: number} | null,
  crop?: Crop | null,
) {
  if (!dimensions?.width || !dimensions.height) return {width, height: Math.round((width * 9) / 16)}
  const sourceWidth = dimensions.width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0))
  const sourceHeight = dimensions.height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0))
  return {width, height: Math.round((width * sourceHeight) / sourceWidth)}
}
