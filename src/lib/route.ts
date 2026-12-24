import { useCallback, useEffect, useRef, useState } from 'react'
import type { SlideMeta } from '../data/lesson'

export type SlideDirection = 'forward' | 'back'

function indexFromLocation(slides: SlideMeta[]): number {
  const params = new URLSearchParams(window.location.search)
  const requested = Number.parseInt(params.get('slide') ?? '', 10)
  if (Number.isInteger(requested) && requested >= 1 && requested <= slides.length) {
    return requested - 1
  }
  const hash = window.location.hash.replace(/^#/, '')
  const matched = slides.findIndex((slide) => slide.id === hash)
  return matched >= 0 ? matched : 0
}

function urlForSlide(slides: SlideMeta[], index: number): string {
  const id = slides[index]?.id
  return `${window.location.pathname}${window.location.search}${id ? `#${id}` : ''}`
}

export function useSlideRoute(slides: SlideMeta[]) {
  const [index, setIndex] = useState(() => indexFromLocation(slides))
  const [direction, setDirection] = useState<SlideDirection>('forward')
  const indexRef = useRef(index)

  useEffect(() => {
    indexRef.current = index
  }, [index])

  const goTo = useCallback(
    (nextIndex: number, options?: { replace?: boolean }) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, nextIndex))
      if (clamped === indexRef.current) return
      setDirection(clamped > indexRef.current ? 'forward' : 'back')
      setIndex(clamped)
      indexRef.current = clamped
      const nextUrl = urlForSlide(slides, clamped)
      if (options?.replace) {
        window.history.replaceState(null, '', nextUrl)
      } else {
        window.history.pushState(null, '', nextUrl)
      }
    },
    [slides],
  )

  useEffect(() => {
    const initial = indexFromLocation(slides)
    const id = slides[initial]?.id
    if (id && window.location.hash !== `#${id}`) {
      const params = new URLSearchParams(window.location.search)
      params.delete('slide')
      const query = params.toString()
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${query ? `?${query}` : ''}#${id}`,
      )
    }

    const syncFromUrl = () => {
      const next = indexFromLocation(slides)
      setIndex((current) => {
        if (next === current) return current
        setDirection(next > current ? 'forward' : 'back')
        indexRef.current = next
        return next
      })
    }

    window.addEventListener('popstate', syncFromUrl)
    window.addEventListener('hashchange', syncFromUrl)
    return () => {
      window.removeEventListener('popstate', syncFromUrl)
      window.removeEventListener('hashchange', syncFromUrl)
    }
  }, [slides])

  return { index, direction, goTo }
}
