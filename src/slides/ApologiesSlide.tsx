import { Quote, Square, Volume2 } from 'lucide-react'
import { apologyLanguage } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { Chip, type ChipTone } from '../components/ui/Chip'
import { useSpeechQueue, type SpeechLine } from '../lib/speech'
import type { SlideProps } from './types'

const toneByColumn: Record<string, ChipTone> = {
  apologize: 'indigo',
  accept: 'teal',
  refuse: 'rose',
}

const lines: SpeechLine[] = apologyLanguage.columns.flatMap((column, columnIndex) =>
  column.expressions.map((expression, expressionIndex) => ({
    key: `apology-${columnIndex}-${expressionIndex}`,
    text: expression,
  })),
)

export function ApologiesSlide({ meta, active }: SlideProps) {
  const speech = useSpeechQueue(lines, active)

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title={apologyLanguage.title}
        intro={
          speech.available
            ? 'Three ways a complaint can end. Select an expression to hear it spoken.'
            : 'Three ways a complaint can end. Read each expression and notice its tone.'
        }
      />

      {speech.available ? null : (
        <p className="audio-note">
          No speech voices in this browser — read the expressions instead.
        </p>
      )}

      <div className="apology-grid">
        {apologyLanguage.columns.map((column, columnIndex) => {
          const tone = toneByColumn[column.tone] ?? 'neutral'
          return (
            <article
              key={column.heading}
              className={`apology-column apology-column--${tone}`}
              aria-labelledby={`apology-heading-${columnIndex}`}
            >
              <div className="apology-column__head">
                <span className="apology-column__step" aria-hidden="true">
                  {column.step}
                </span>
                <h3 id={`apology-heading-${columnIndex}`} className="apology-column__title">
                  {column.heading}
                </h3>
              </div>

              <blockquote className="apology-quote">
                <Quote size={17} aria-hidden="true" />
                <p>{column.quote}</p>
              </blockquote>
              <p className="apology-column__explanation">{column.explanation}</p>

              <div className="apology-column__expressions">
                <p className="apology-column__label">Useful expressions</p>
                <div className="chip-row">
                  {column.expressions.map((expression, expressionIndex) => {
                    const key = `apology-${columnIndex}-${expressionIndex}`
                    const speaking = speech.activeKey === key
                    return (
                      <Chip
                        key={key}
                        tone={tone}
                        active={speaking}
                        icon={speaking ? <Square size={11} /> : <Volume2 size={13} />}
                        onClick={() => speech.play(key)}
                      >
                        {expression}
                      </Chip>
                    )
                  })}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
