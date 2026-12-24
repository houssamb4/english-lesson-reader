import type { RefObject } from 'react'
import { Check, Menu, Share2, X } from 'lucide-react'
import { course } from '../../data/lesson'

type ReaderHeaderProps = {
  indexOpen: boolean
  onToggleIndex: () => void
  onShare: () => void
  copied: boolean
  menuRef: RefObject<HTMLButtonElement | null>
}

export function ReaderHeader({ indexOpen, onToggleIndex, onShare, copied, menuRef }: ReaderHeaderProps) {
  return (
    <header className="reader-header">
      <div className="reader-header__inner">
        <div className="brand">
          <span className="brand__mark" aria-hidden="true">
            B
          </span>
          <span className="brand__text">
            <span className="brand__name">{course.brand}</span>
            <span className="brand__sub">Lesson reader</span>
          </span>
        </div>

        <div className="reader-header__tools">
          <span className="header-level">
            <span className="header-level__dot" aria-hidden="true" />
            {course.level}
          </span>

          <button
            type="button"
            className="share-button"
            onClick={onShare}
            aria-label="Copy a link to this slide"
          >
            {copied ? <Check size={16} aria-hidden="true" /> : <Share2 size={16} aria-hidden="true" />}
            <span className="share-button__text" aria-live="polite">
              {copied ? 'Link copied' : 'Share'}
            </span>
          </button>

          <button
            ref={menuRef}
            type="button"
            className="header-index-button"
            onClick={onToggleIndex}
            aria-expanded={indexOpen}
            aria-controls="slide-index"
            aria-label={indexOpen ? 'Close slide index' : 'Open slide index'}
          >
            {indexOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            <span className="sr-only">Slide index</span>
          </button>
        </div>
      </div>
    </header>
  )
}
