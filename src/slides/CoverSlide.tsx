import { ArrowRight } from 'lucide-react'
import { course, slideOrder } from '../data/lesson'
import type { SlideProps } from './types'

const coverLine = course.subtitle.split(': ')[1] ?? course.subtitle

export function CoverSlide({ onGoToSlide }: SlideProps) {
  return (
    <div className="cover">
      <div className="cover__main">
        <div className="cover__body">
          <p className="cover__kicker">
            {course.lessonNumber} <span aria-hidden="true">·</span> {course.level}
          </p>
          <h2 className="cover__title">{course.title}</h2>
          <p className="cover__subtitle">{coverLine}</p>

          <div className="cover__actions">
            <button type="button" className="cover__start" onClick={() => onGoToSlide(1)}>
              <span>Begin the lesson</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <span className="cover__hint">Learning objectives first</span>
          </div>
        </div>

        <div className="cover__art" aria-hidden="true">
          <div className="cover__rings" />
        </div>
      </div>

      <p className="cover__foot">
        {course.brand} <span aria-hidden="true">·</span> {slideOrder.length} slides
      </p>
    </div>
  )
}
