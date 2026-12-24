import { useState } from 'react'
import { Eye, EyeOff, Headphones, Play, RotateCcw, Square } from 'lucide-react'
import { listening } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { ActivityResult } from '../components/ui/ActivityResult'
import { Button } from '../components/ui/Button'
import { DialogueChat } from '../components/ui/DialogueChat'
import { Feedback } from '../components/ui/Feedback'
import { MultipleChoice } from '../components/ui/MultipleChoice'
import { useSpeechQueue, type SpeechLine } from '../lib/speech'
import { cx } from '../lib/cx'
import type { SlideProps } from './types'

const lines: SpeechLine[] = listening.lines.map((line, index) => ({
  key: `steak-${index}`,
  text: line.text,
}))

export function ListeningSlide({ meta, active }: SlideProps) {
  const speech = useSpeechQueue(lines, active)
  const [transcriptOpen, setTranscriptOpen] = useState(false)
  const [answers, setAnswers] = useState<Record<number, number>>({})

  const answered = Object.keys(answers).length
  const complete = answered === listening.questions.length
  const score = listening.questions.reduce(
    (total, question, index) => (answers[index] === question.answer ? total + 1 : total),
    0,
  )

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title={listening.title}
        intro={listening.instruction}
        aside={
          <span className="head-chip" aria-live="polite">
            {answered} / {listening.questions.length} answered
          </span>
        }
      />

      <div className="listening-player">
        <span className="listening-player__icon" aria-hidden="true">
          <Headphones size={20} />
        </span>
        <div className="listening-player__meta">
          <p className="listening-player__title">{listening.title}</p>
          <p className="listening-player__sub">
            {lines.length} lines ·{' '}
            {speech.autoPlaying
              ? 'Playing'
              : 'Ready to listen'}
          </p>
        </div>

        <span className={cx('waveform', speech.autoPlaying && 'is-playing')} aria-hidden="true">
          {Array.from({ length: 14 }, (_, index) => (
            <span key={index} style={{ animationDelay: `${index * 70}ms` }} />
          ))}
        </span>

        <div className="listening-player__actions">
          <Button
            variant={speech.autoPlaying || speech.activeKey ? 'outline' : 'primary'}
            size="sm"
            leadingIcon={
              speech.autoPlaying || speech.activeKey ? <Square size={15} /> : <Play size={15} />
            }
            onClick={() => {
              if (speech.autoPlaying || speech.activeKey) {
                speech.stop()
              } else {
                speech.playAll()
              }
            }}
          >
            {speech.autoPlaying || speech.activeKey ? 'Stop audio' : 'Play conversation'}
          </Button>
          <Button
            variant="quiet"
            size="sm"
            leadingIcon={transcriptOpen ? <EyeOff size={15} /> : <Eye size={15} />}
            aria-expanded={transcriptOpen}
            aria-controls="steak-transcript"
            onClick={() => setTranscriptOpen((open) => !open)}
          >
            {transcriptOpen ? 'Hide transcript' : 'Show transcript'}
          </Button>
        </div>

        {speech.available ? null : (
          <p className="audio-note">
            No speech voices in this browser — read the transcript instead.
          </p>
        )}
      </div>

      {transcriptOpen ? (
        <div id="steak-transcript" className="transcript">
          <p className="transcript__label">Transcript</p>
          <DialogueChat
            lines={listening.lines}
            speech={speech}
            keyPrefix="steak"
            label="Steak conversation transcript"
          />
        </div>
      ) : null}

      <ol className="quiz-list">
        {listening.questions.map((question, index) => {
          const selected = answers[index]
          const locked = selected !== undefined
          const correct = selected === question.answer
          return (
            <li
              key={question.question}
              className={cx(
                'quiz-card',
                !locked && 'is-unanswered',
                locked && correct && 'is-correct',
                locked && !correct && 'is-incorrect',
              )}
            >
              <div className="quiz-card__top">
                <span className="quiz-card__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="quiz-card__type">Listening question</span>
                {!locked ? <span className="quiz-card__state">Not answered</span> : null}
              </div>
              <h3 className="quiz-card__question">{question.question}</h3>
              <MultipleChoice
                legend={`Question ${index + 1}`}
                options={question.options}
                selected={selected ?? null}
                correct={question.answer}
                onSelect={(choice) =>
                  setAnswers((current) => ({ ...current, [index]: choice }))
                }
              />
              {locked ? (
                <Feedback tone={correct ? 'correct' : 'incorrect'}>
                  {correct ? (
                    'Correct.'
                  ) : (
                    <>
                      Not quite. The answer is{' '}
                      <strong>{question.options[question.answer]}</strong>.
                    </>
                  )}
                </Feedback>
              ) : null}
            </li>
          )
        })}
      </ol>

      {complete ? (
        <ActivityResult
          title={`${score} of ${listening.questions.length} correct.`}
          tone={score === listening.questions.length ? 'success' : 'neutral'}
          action={
            <Button
              variant="outline"
              size="sm"
              leadingIcon={<RotateCcw size={15} />}
              onClick={() => setAnswers({})}
            >
              Try the questions again
            </Button>
          }
        >
          {score === listening.questions.length
            ? 'You caught every detail of the steak order.'
            : 'Listen once more, then check the questions you missed.'}
        </ActivityResult>
      ) : null}
    </div>
  )
}
