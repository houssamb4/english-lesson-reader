import { objectives } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import type { SlideProps } from './types'

export function ObjectivesSlide({ meta }: SlideProps) {
  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title="Learning Objectives"
        intro="In this lesson you will:"
      />

      <div className="objectives-layout">
        <ol className="objective-list">
          {objectives.map((objective, index) => (
            <li key={objective} className="objective-item">
              <span className="objective-item__number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="objective-item__text">{objective}</span>
            </li>
          ))}
        </ol>

        <aside className="objectives-aside" aria-label="Lesson details">
          <span className="objectives-aside__count">05</span>
          <p className="objectives-aside__label">things to practise</p>
        </aside>
      </div>
    </div>
  )
}
