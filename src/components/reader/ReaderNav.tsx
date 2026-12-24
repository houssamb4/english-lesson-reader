import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Progress } from '../ui/Progress'

type ReaderNavProps = {
  index: number
  total: number
  onPrev: () => void
  onNext: () => void
}

export function ReaderNav({ index, total, onPrev, onNext }: ReaderNavProps) {
  const current = String(index + 1).padStart(2, '0')
  const last = String(total).padStart(2, '0')

  return (
    <nav className="reader-nav" aria-label="Slide navigation">
      <div className="reader-nav__row">
        <button
          type="button"
          className="nav-pill nav-pill--prev"
          onClick={onPrev}
          disabled={index === 0}
          aria-label="Previous slide"
        >
          <ChevronLeft size={17} aria-hidden="true" />
          <span>Previous</span>
        </button>

        <p className="nav-position">
          <span className="sr-only">Slide </span>
          <span className="nav-position__current">{current}</span>
          <span className="nav-position__slash" aria-hidden="true">
            /
          </span>
          <span className="nav-position__total">{last}</span>
        </p>

        <button
          type="button"
          className="nav-pill nav-pill--next"
          onClick={onNext}
          disabled={index === total - 1}
          aria-label="Next slide"
        >
          <span>Next slide</span>
          <ChevronRight size={17} aria-hidden="true" />
        </button>
      </div>
      <Progress
        value={index + 1}
        max={total}
        label={`Slide ${index + 1} of ${total}`}
        size="sm"
        className="reader-nav__progress"
      />
    </nav>
  )
}
