import { useState } from 'react'
import { ArrowLeft, NotebookPen } from 'lucide-react'
import { course, wrapUp } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { Button } from '../components/ui/Button'
import type { SlideProps } from './types'

export function WrapUpSlide({ meta, onGoToSlide }: SlideProps) {
  const [word, setWord] = useState('')

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title={wrapUp.title}
        intro="One last question before you close the lesson."
      />

      <div className="wrap-grid">
        <section className="wrap-reflection" aria-labelledby="reflection-question">
          <span className="wrap-reflection__icon" aria-hidden="true">
            <NotebookPen size={20} />
          </span>
          <h3 id="reflection-question" className="wrap-reflection__question">
            {wrapUp.question}
          </h3>
          <label className="wrap-reflection__label" htmlFor="new-word">
            New word or expression
          </label>
          <input
            id="new-word"
            className="text-input wrap-reflection__input"
            type="text"
            value={word}
            onChange={(event) => setWord(event.target.value)}
            placeholder="Write it here"
            autoComplete="off"
          />
        </section>

        <section className="wrap-thanks" aria-labelledby="thanks-title">
          <span className="wrap-thanks__mark" aria-hidden="true">
            B
          </span>
          <p className="wrap-thanks__eyebrow">
            {course.unit} · {course.lessonNumber}
          </p>
          <h3 id="thanks-title" className="wrap-thanks__title">
            {wrapUp.closing}
          </h3>
          <p className="wrap-thanks__text">
            {word.trim()
              ? `You are leaving with “${word.trim()}”. Keep it close the next time you eat out.`
              : 'You reached the end of the lesson. Revisit any slide from the index whenever you need it.'}
          </p>
          <div className="wrap-thanks__foot">
            <span>{course.brand}</span>
            <Button
              variant="light"
              size="sm"
              leadingIcon={<ArrowLeft size={15} />}
              onClick={() => onGoToSlide(0)}
            >
              Review from the start
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
