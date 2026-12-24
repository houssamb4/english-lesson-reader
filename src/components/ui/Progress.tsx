import { cx } from '../../lib/cx'

type ProgressProps = {
  value: number
  max: number
  label: string
  tone?: 'indigo' | 'teal' | 'amber'
  size?: 'sm' | 'md'
  className?: string
}

export function Progress({
  value,
  max,
  label,
  tone = 'indigo',
  size = 'md',
  className,
}: ProgressProps) {
  const safeMax = Math.max(1, max)
  const clamped = Math.max(0, Math.min(safeMax, value))
  const percent = (clamped / safeMax) * 100

  return (
    <div
      className={cx('progress', `progress--${tone}`, `progress--${size}`, className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
    >
      <span className="progress__fill" style={{ width: `${percent}%` }} />
    </div>
  )
}
