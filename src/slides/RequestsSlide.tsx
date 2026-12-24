import { useState } from 'react'
import { Quote, Volume2 } from 'lucide-react'
import { politeRequests } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { Button } from '../components/ui/Button'
import { useSpeechQueue, type SpeechLine } from '../lib/speech'
import { cx } from '../lib/cx'
import type { SlideProps } from './types'

const lines: SpeechLine[] = politeRequests.items.flatMap((item, situationIndex) =>
  item.requests.map((request, requestIndex) => ({
    key: `request-${situationIndex}-${requestIndex}`,
    text: request,
  })),
)

export function RequestsSlide({ meta, active }: SlideProps) {
  const speech = useSpeechQueue(lines, active)
  const [selections, setSelections] = useState<Record<number, number>>({})

  const chosenCount = Object.keys(selections).length

  const choose = (situationIndex: number, requestIndex: number) => {
    setSelections((current) => ({ ...current, [situationIndex]: requestIndex }))
    const key = `request-${situationIndex}-${requestIndex}`
    if (speech.activeKey === key) {
      speech.stop()
    } else {
      speech.play(key)
    }
  }

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title="Polite Requests"
        intro={politeRequests.instruction}
        aside={
          <span className="head-chip" aria-live="polite">
            {chosenCount} / {politeRequests.items.length} chosen
          </span>
        }
      />

      <div className="request-grid">
        {politeRequests.items.map((item, situationIndex) => {
          const selected = selections[situationIndex]
          const chosenRequest = selected === undefined ? undefined : item.requests[selected]
          const chosenKey =
            selected === undefined ? null : `request-${situationIndex}-${selected}`
          return (
            <article key={item.situation} className="request-card">
              <div className="request-card__head">
                <span className="request-card__number" aria-hidden="true">
                  {String(situationIndex + 1).padStart(2, '0')}
                </span>
                <h3 className="request-card__situation">{item.situation}</h3>
              </div>

              <div
                className="request-card__options"
                role="group"
                aria-label={`Polite requests for: ${item.situation}`}
              >
                {item.requests.map((request, requestIndex) => {
                  const chosen = selected === requestIndex
                  const speaking = speech.activeKey === `request-${situationIndex}-${requestIndex}`
                  return (
                    <button
                      key={request}
                      type="button"
                      className={cx('request-option', chosen && 'is-chosen', speaking && 'is-speaking')}
                      aria-pressed={chosen}
                      onClick={() => choose(situationIndex, requestIndex)}
                    >
                      <span className="request-option__marker" aria-hidden="true">
                        {String.fromCharCode(65 + requestIndex)}
                      </span>
                      <span>{request}</span>
                      {chosen ? <Volume2 className="request-option__icon" size={15} aria-hidden="true" /> : null}
                    </button>
                  )
                })}
              </div>

              {chosenRequest ? (
                <div className="request-reveal" role="status">
                  <Quote size={17} aria-hidden="true" />
                  <div>
                    <p className="request-reveal__label">Say it like this</p>
                    <p className="request-reveal__text">{chosenRequest}</p>
                  </div>
                  {speech.available && chosenKey ? (
                    <Button
                      variant="quiet"
                      size="sm"
                      className="request-reveal__action"
                      leadingIcon={<Volume2 size={15} />}
                      onClick={() => speech.play(chosenKey)}
                    >
                      {speech.activeKey === chosenKey ? 'Stop' : 'Hear again'}
                    </Button>
                  ) : null}
                </div>
              ) : null}
            </article>
          )
        })}
      </div>
    </div>
  )
}
