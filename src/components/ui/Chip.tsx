import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '../../lib/cx'

export type ChipTone = 'neutral' | 'indigo' | 'teal' | 'amber' | 'rose'

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: ChipTone
  active?: boolean
  icon?: ReactNode
}

export function Chip({
  tone = 'neutral',
  active = false,
  icon,
  className,
  children,
  type = 'button',
  ...rest
}: ChipProps) {
  return (
    <button
      type={type}
      className={cx('chip', `chip--${tone}`, active && 'is-active', className)}
      {...rest}
    >
      {icon ? (
        <span className="chip__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </button>
  )
}
