import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { SlideMeta } from '../../data/lesson'
import { cx } from '../../lib/cx'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { IconButton } from '../ui/IconButton'

type SlideIndexProps = {
  slides: readonly SlideMeta[]
  activeIndex: number
  open: boolean
  onSelect: (index: number) => void
  onClose: () => void
}

export function SlideIndex({ slides, activeIndex, open, onSelect, onClose }: SlideIndexProps) {
  const compact = useMediaQuery('(max-width: 1023px)')
  const panelRef = useRef<HTMLElement | null>(null)
  const listRef = useRef<HTMLOListElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!compact || !open) return
    closeRef.current?.focus()
  }, [compact, open])

  useEffect(() => {
    if (!compact || !open) return
    const panel = panelRef.current
    if (!panel) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = panel.querySelectorAll<HTMLElement>('button:not([disabled])')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    panel.addEventListener('keydown', handleKeyDown)
    return () => panel.removeEventListener('keydown', handleKeyDown)
  }, [compact, open, onClose])

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const active = list.querySelector<HTMLElement>('[aria-current="step"]')
    if (!active) return

    const frame = window.requestAnimationFrame(() => {
      const listRect = list.getBoundingClientRect()
      const activeRect = active.getBoundingClientRect()
      const margin = 8
      if (activeRect.top < listRect.top + margin) {
        list.scrollTop -= listRect.top + margin - activeRect.top
      } else if (activeRect.bottom > listRect.bottom - margin) {
        list.scrollTop += activeRect.bottom - (listRect.bottom - margin)
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [activeIndex, compact, open])

  if (compact && !open) return null

  const groups: Array<{ label: string; items: Array<{ slide: SlideMeta; index: number }> }> = []
  slides.forEach((slide, index) => {
    let group = groups[groups.length - 1]
    if (!group || group.label !== slide.section) {
      group = { label: slide.section, items: [] }
      groups.push(group)
    }
    group.items.push({ slide, index })
  })

  return (
    <>
      {compact && open ? (
        <button
          type="button"
          className="drawer-backdrop"
          aria-label="Close slide index"
          onClick={onClose}
        />
      ) : null}

      <aside
        id="slide-index"
        ref={panelRef}
        className={cx('index-panel', open && 'is-open')}
        aria-label="Slide index"
        role={compact ? 'dialog' : undefined}
        aria-modal={compact ? true : undefined}
      >
        <div className="index-panel__head">
          <div>
            <p className="index-panel__eyebrow">Lesson contents</p>
            <p className="index-panel__count">{slides.length} slides</p>
          </div>
          <IconButton
            ref={closeRef}
            label="Close slide index"
            className="index-panel__close"
            onClick={onClose}
          >
            <X size={18} />
          </IconButton>
        </div>

        <ol className="index-list" ref={listRef}>
          {groups.map((group) => (
            <li key={group.label} className="index-group">
              <p className="index-group__label">{group.label}</p>
              <ol className="index-group__items">
                {group.items.map(({ slide, index }) => {
                  const active = index === activeIndex
                  return (
                    <li key={slide.id}>
                      <button
                        type="button"
                        className={cx('index-item', active && 'is-active')}
                        aria-current={active ? 'step' : undefined}
                        onClick={() => onSelect(index)}
                      >
                        <span className="index-item__number">{slide.label}</span>
                        <span className="index-item__title">{slide.indexTitle ?? slide.title}</span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </li>
          ))}
        </ol>

        <div className="index-panel__foot">
          <span>Use</span>
          <kbd>←</kbd>
          <kbd>→</kbd>
          <span>to move between slides</span>
        </div>
      </aside>
    </>
  )
}
