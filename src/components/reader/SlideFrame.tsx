import type { ReactNode } from 'react'

type SlideFrameProps = {
  visible: boolean
  label: string
  title: string
  children: ReactNode
}

export function SlideFrame({ visible, label, title, children }: SlideFrameProps) {
  return (
    <section
      className={visible ? 'slide-page is-active' : 'slide-page'}
      hidden={!visible}
      aria-label={`Slide ${label}: ${title}`}
    >
      {children}
    </section>
  )
}
