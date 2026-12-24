import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { cx } from '../../lib/cx'

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  variant?: 'ghost' | 'outline' | 'solid'
  size?: 'sm' | 'md'
  ref?: Ref<HTMLButtonElement>
  children: ReactNode
}

export function IconButton({
  label,
  variant = 'ghost',
  size = 'md',
  className,
  children,
  type = 'button',
  ref,
  ...rest
}: IconButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={cx('icon-btn', `icon-btn--${variant}`, `icon-btn--${size}`, className)}
      {...rest}
    >
      <span aria-hidden="true">{children}</span>
    </button>
  )
}
