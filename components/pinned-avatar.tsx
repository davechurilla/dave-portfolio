import Image from 'next/image'
import avatar from '@/public/dave-avatar.png'

export function PinnedAvatar() {
  return (
    <div className="pointer-events-none fixed right-4 bottom-0 z-20 w-24 sm:right-8 sm:w-52 lg:right-12 lg:w-80">
      <Image
        src={avatar}
        alt="Illustrated portrait of Dave Churilla"
        sizes="(min-width: 1024px) 320px, (min-width: 640px) 208px, 96px"
        loading="eager"
        className="h-auto w-full"
      />
    </div>
  )
}
