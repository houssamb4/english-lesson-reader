import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { course, slideOrder } from '../../data/lesson'
import { useSlideRoute } from '../../lib/route'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { slideComponents } from '../../slides'
import { ReaderHeader } from './ReaderHeader'
import { ReaderNav } from './ReaderNav'
import { SlideFrame } from './SlideFrame'
import { SlideIndex } from './SlideIndex'

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
}

export function LessonReader() {
  const { index, direction, goTo } = useSlideRoute(slideOrder)
  const compact = useMediaQuery('(max-width: 1023px)')
  const [indexOpen, setIndexOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [visited, setVisited] = useState<Set<string>>(() => {
    const first = slideOrder[index]
    return new Set(first ? [first.id] : [])
  })
  const stageRef = useRef<HTMLDivElement | null>(null)
  const menuRef = useRef<HTMLButtonElement | null>(null)
  const copyTimer = useRef<number | undefined>(undefined)

  const current = slideOrder[index] ?? slideOrder[0]

  useEffect(() => {
    const id = slideOrder[index]?.id
    if (!id) return
    setVisited((previous) => {
      if (previous.has(id)) return previous
      const next = new Set(previous)
      next.add(id)
      return next
    })
  }, [index])

  useEffect(() => {
    if (stageRef.current) stageRef.current.scrollTop = 0
  }, [index])

  useEffect(() => {
    if (!compact) setIndexOpen(false)
  }, [compact])

  useEffect(() => {
    if (!indexOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [indexOpen])

  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  const closeIndex = useCallback(() => {
    setIndexOpen(false)
    menuRef.current?.focus()
  }, [])

  const selectSlide = (nextIndex: number) => {
    goTo(nextIndex)
    setIndexOpen(false)
    menuRef.current?.focus()
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return
      if (isTypingTarget(event.target)) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setIndexOpen(false)
        goTo(index + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setIndexOpen(false)
        goTo(index - 1)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goTo, index])

  const share = async () => {
    if (!navigator.clipboard) return
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  if (!current) return null

  return (
    <div className="reader">
      <ReaderHeader
        indexOpen={indexOpen}
        onToggleIndex={() => (indexOpen ? closeIndex() : setIndexOpen(true))}
        onShare={share}
        copied={copied}
        menuRef={menuRef}
      />

      <div className="reader-shell">
        <ReaderNav
          index={index}
          total={slideOrder.length}
          onPrev={() => goTo(index - 1)}
          onNext={() => goTo(index + 1)}
        />

        <div className="reader-body">
          <main className="reader-content">
            <div className="lesson-heading">
              <nav className="lesson-heading__breadcrumb" aria-label="Breadcrumb">
                <ol className="breadcrumb">
                  {course.breadcrumb.map((crumb, crumbIndex) => (
                    <li
                      key={crumb}
                      className={crumbIndex === 1 ? 'breadcrumb__item--middle' : undefined}
                    >
                      {crumbIndex > 0 ? (
                        <ChevronRight className="breadcrumb__separator" size={11} aria-hidden="true" />
                      ) : null}
                      <span aria-current={crumbIndex === course.breadcrumb.length - 1 ? 'page' : undefined}>
                        {crumb}
                      </span>
                    </li>
                  ))}
                </ol>
              </nav>

              <span className="lesson-heading__rule" aria-hidden="true" />

              <h1 className="lesson-heading__title">{course.title}</h1>

              <p className="lesson-heading__meta">
                {course.lessonNumber.replace(/^lesson\s+/i, 'Lesson ')} · {course.level}
              </p>
            </div>

            <div className="stage">
              <div className="stage__scroll" ref={stageRef}>
                <div className="stage__canvas" data-direction={direction}>
                  {slideOrder.map((slide, slideIndex) => {
                    if (!visited.has(slide.id)) return null
                    const Slide = slideComponents[slide.id]
                    if (!Slide) return null
                    return (
                      <SlideFrame
                        key={slide.id}
                        visible={slideIndex === index}
                        label={slide.label}
                        title={slide.title}
                      >
                        <Slide
                          meta={slide}
                          active={slideIndex === index}
                          onGoToSlide={goTo}
                        />
                      </SlideFrame>
                    )
                  })}
                </div>
              </div>
            </div>
          </main>

          <SlideIndex
            slides={slideOrder}
            activeIndex={index}
            open={indexOpen}
            onSelect={selectSlide}
            onClose={closeIndex}
          />
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Slide {current.label} of {slideOrder.length}: {current.title}
      </p>
    </div>
  )
}
