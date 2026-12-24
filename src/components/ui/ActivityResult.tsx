import type { ReactNode } from 'react'
import { CircleCheck, Sparkles } from 'lucide-react'
import { cx } from '../../lib/cx'

type ActivityResultProps = {
  title: string
  children: ReactNode
  action?: ReactNode
  tone?: 'success' | 'neutral'
}

export function ActivityResult({ title, children, action, tone = 'success' }: ActivityResultProps) {
  const Icon = tone === 'success' ? CircleCheck : Sparkles
  return (
    <div className={cx('result', `result--${tone}`)} role="status">
      <span className="result__icon" aria-hidden="true">
        <Icon size={20} />
      </span>
      <div className="result__body">
        <h3 className="result__title">{title}</h3>
        <p className="result__text">{children}</p>
        {action ? <div className="result__actions">{action}</div> : null}
      </div>
    </div>
  )
}
