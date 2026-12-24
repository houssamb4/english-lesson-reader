import { useState } from 'react'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { discussion } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { cx } from '../lib/cx'
import type { SlideProps } from './types'

const hints = [
  'Think about food, service, waiting time and the bill.',
  'Tell your partner what happened, and what you did next.',
  'Walk through it: who did you speak to, and what did they offer?',
  'Think of one waiter who made a meal better. What exactly did they do?',
  'Suggest two changes a restaurant could make after a complaint.',
]

export function DiscussionSlide({ meta }: SlideProps) {
  const [opened, setOpened] = useState<number[]>([])

  const toggle = (index: number) => {
    setOpened((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    )
  }

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title={discussion.heading}
        intro="Open a question, then talk it through with a partner. There is no single answer."
        aside={
          <span className="head-chip" aria-live="polite">
            {opened.length} / {discussion.questions.length} opened
          </span>
        }
      />

      <div className="discussion-grid">
        {discussion.questions.map((question, index) => {
          const open = opened.includes(index)
          return (
            <button
              key={question}
              type="button"
              className={cx('discussion-card', open && 'is-open')}
              aria-expanded={open}
              onClick={() => toggle(index)}
            >
              <span className="discussion-card__top">
                <span className="discussion-card__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <ChevronDown className="discussion-card__chevron" size={18} aria-hidden="true" />
              </span>
              <span className="discussion-card__question">{question}</span>
              <span className="discussion-card__hint">
                <span className="discussion-card__tag">
                  <MessageCircle size={13} aria-hidden="true" />
                  Talk to your partner
                </span>
                <span className="discussion-card__prompt">{hints[index]}</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
