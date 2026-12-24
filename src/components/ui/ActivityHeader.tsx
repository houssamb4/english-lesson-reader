import type { ReactNode } from 'react'

type ActivityHeaderProps = {
  label: string
  title: string
  intro?: string
  aside?: ReactNode
}

export function ActivityHeader({ label, title, intro, aside }: ActivityHeaderProps) {
  return (
    <header className="activity-head">
      <div className="activity-head__text">
        <p className="eyebrow">{label}</p>
        <h2 className="activity-head__title">{title}</h2>
        {intro ? <p className="activity-head__intro">{intro}</p> : null}
      </div>
      {aside ? <div className="activity-head__aside">{aside}</div> : null}
    </header>
  )
}
