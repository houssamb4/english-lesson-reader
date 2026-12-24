import type { ReactNode } from 'react'
import { CircleAlert, CircleCheck, Info } from 'lucide-react'
import { cx } from '../../lib/cx'

type FeedbackProps = {
  tone: 'correct' | 'incorrect' | 'note'
  children: ReactNode
  className?: string
}

const icons = {
  correct: CircleCheck,
  incorrect: CircleAlert,
  note: Info,
}

export function Feedback({ tone, children, className }: FeedbackProps) {
  const Icon = icons[tone]
  return (
    <div className={cx('feedback', `feedback--${tone}`, className)} role="status">
      <Icon size={16} aria-hidden="true" />
      <p>{children}</p>
    </div>
  )
}
