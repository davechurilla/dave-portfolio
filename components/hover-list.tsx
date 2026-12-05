'use client'

import type {FocusEvent, PointerEvent, ReactNode} from 'react'

// Marks the hovered item and the ones around it so cards can make room (see ProjectCard).
// The list items themselves never move, which keeps the hover target stable.
function mark(list: HTMLUListElement, active: HTMLElement | null) {
  for (const item of list.querySelectorAll<HTMLElement>(':scope > li')) {
    if (!active) delete item.dataset.hover
    else if (item === active) item.dataset.hover = 'active'
    else if (Math.abs(item.offsetTop - active.offsetTop) < 5) item.dataset.hover = 'row'
    else if (item.offsetTop < active.offsetTop) delete item.dataset.hover
    else if (Math.abs(item.offsetLeft - active.offsetLeft) < 5) item.dataset.hover = 'below-column'
    else item.dataset.hover = 'below'
  }
}

function itemFrom(list: HTMLUListElement, target: EventTarget) {
  const item = target instanceof Element ? target.closest('li[data-card]') : null
  return item instanceof HTMLElement && list.contains(item) ? item : null
}

export function HoverList({className, children}: {className: string; children: ReactNode}) {
  function onPointerOver(e: PointerEvent<HTMLUListElement>) {
    if (e.pointerType !== 'touch') mark(e.currentTarget, itemFrom(e.currentTarget, e.target))
  }

  function onFocus(e: FocusEvent<HTMLUListElement>) {
    if (e.target.matches(':focus-visible')) {
      mark(e.currentTarget, itemFrom(e.currentTarget, e.target))
    }
  }

  return (
    <ul
      className={className}
      onPointerOver={onPointerOver}
      onPointerLeave={(e) => mark(e.currentTarget, null)}
      onFocus={onFocus}
      onBlur={(e) => mark(e.currentTarget, null)}
    >
      {children}
    </ul>
  )
}
