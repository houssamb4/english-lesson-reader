import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { quiz1, type QuizItem } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { ActivityResult } from '../components/ui/ActivityResult'
import { Button } from '../components/ui/Button'
import { Feedback } from '../components/ui/Feedback'
import { MultipleChoice } from '../components/ui/MultipleChoice'
import { isAnswerCorrect } from '../lib/answers'
import { cx } from '../lib/cx'
import type { SlideProps } from './types'

type Response = {
  correct: boolean
  selected?: number
  text?: string
}

function answerLabel(item: QuizItem): string {
  if (item.type === 'choice') return item.options[item.answer] ?? ''
  if (item.type === 'boolean') return item.answer ? 'True' : 'False'
  return item.answer
}

function typeLabel(item: QuizItem): string {
  if (item.type === 'choice') return 'Multiple choice'
  if (item.type === 'gap') return 'Gap fill'
  return 'True or false'
}

export function QuizSlide({ meta }: SlideProps) {
  const [responses, setResponses] = useState<Record<number, Response>>({})
  const [drafts, setDrafts] = useState<Record<number, string>>({})

  const answered = Object.keys(responses).length
  const complete = answered === quiz1.length
  const score = Object.values(responses).filter((response) => response.correct).length

  const reset = () => {
    setResponses({})
    setDrafts({})
  }

  const answerChoice = (index: number, item: QuizItem) => (selected: number) => {
    if (item.type === 'choice') {
      setResponses((current) => ({
        ...current,
        [index]: { correct: selected === item.answer, selected },
      }))
    } else if (item.type === 'boolean') {
      setResponses((current) => ({
        ...current,
        [index]: { correct: (selected === 0) === item.answer, selected },
      }))
    }
  }

  const checkGap = (index: number, item: QuizItem) => {
    if (item.type !== 'gap' || responses[index]) return
    const draft = drafts[index] ?? ''
    if (!draft.trim()) return
    setResponses((current) => ({
      ...current,
      [index]: { correct: isAnswerCorrect(draft, item.answer), text: draft },
    }))
  }

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title="Watch Again & Quiz"
        intro="Answer all seven questions. Each one gives feedback straight away."
        aside={
          <span className="head-chip" aria-live="polite">
            {answered} / {quiz1.length} answered
          </span>
        }
      />

      <ol className="quiz-list">
        {quiz1.map((item, index) => {
          const response = responses[index]
          const isBoolean = item.type === 'boolean'
          const options = item.type === 'choice' ? item.options : isBoolean ? ['True', 'False'] : []
          const correctIndex =
            item.type === 'choice'
              ? item.answer
              : item.type === 'boolean'
                ? item.answer
                  ? 0
                  : 1
                : null

          return (
            <li
              key={item.question}
              className={cx(
                'quiz-card',
                !response && 'is-unanswered',
                response?.correct && 'is-correct',
                response && !response.correct && 'is-incorrect',
              )}
            >
              <div className="quiz-card__top">
                <span className="quiz-card__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="quiz-card__type">{typeLabel(item)}</span>
                {!response ? <span className="quiz-card__state">Not answered</span> : null}
              </div>
              <h3 className="quiz-card__question">{item.question}</h3>

              {item.type === 'gap' ? (
                <form
                  className="gap-form"
                  onSubmit={(event) => {
                    event.preventDefault()
                    checkGap(index, item)
                  }}
                >
                  <label className="sr-only" htmlFor={`gap-answer-${index}`}>
                    Answer for question {index + 1}
                  </label>
                  <input
                    id={`gap-answer-${index}`}
                    className="text-input"
                    type="text"
                    value={drafts[index] ?? ''}
                    onChange={(event) =>
                      setDrafts((current) => ({ ...current, [index]: event.target.value }))
                    }
                    placeholder="Type the missing word"
                    autoComplete="off"
                    spellCheck={false}
                    disabled={Boolean(response)}
                  />
                  <Button
                    type="submit"
                    size="sm"
                    variant="outline"
                    disabled={Boolean(response) || !(drafts[index] ?? '').trim()}
                  >
                    Check
                  </Button>
                </form>
              ) : (
                <MultipleChoice
                  legend={`Question ${index + 1}`}
                  options={options}
                  selected={response?.selected ?? null}
                  correct={correctIndex ?? 0}
                  onSelect={answerChoice(index, item)}
                />
              )}

              {response ? (
                <Feedback tone={response.correct ? 'correct' : 'incorrect'}>
                  {response.correct ? (
                    'Correct.'
                  ) : (
                    <>
                      Not quite. The answer is <strong>{answerLabel(item)}</strong>.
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
          title={`${score} of ${quiz1.length} correct.`}
          tone={score === quiz1.length ? 'success' : 'neutral'}
          action={
            <Button variant="outline" size="sm" leadingIcon={<RotateCcw size={15} />} onClick={reset}>
              Try the quiz again
            </Button>
          }
        >
          {score === quiz1.length
            ? 'Full marks. You followed every detail of the conversation.'
            : score >= 5
              ? 'Close. Read the feedback once more, then try again.'
              : 'Look back at the dialogue, then run the quiz again.'}
        </ActivityResult>
      ) : null}
    </div>
  )
}
