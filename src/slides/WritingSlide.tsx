import { useRef, useState } from 'react'
import { Check, PenLine, Plus } from 'lucide-react'
import { writing } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { Chip } from '../components/ui/Chip'
import { countWords } from '../lib/answers'
import { useStoredText } from '../lib/persistence'
import { cx } from '../lib/cx'
import type { SlideProps } from './types'

const STORAGE_KEY = 'bec-u4-l2-complaint-email'

export function WritingSlide({ meta }: SlideProps) {
  const [text, setText] = useStoredText(STORAGE_KEY)
  const [checked, setChecked] = useState<boolean[]>(() => writing.checklist.map(() => false))
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  const count = countWords(text)
  const [minWords, maxWords] = writing.wordRange
  const rangeState = count > maxWords ? 'high' : count >= minWords ? 'in' : 'low'

  const insertExpression = (expression: string) => {
    const textarea = textareaRef.current
    const start = textarea?.selectionStart ?? text.length
    const end = textarea?.selectionEnd ?? start
    const before = text.slice(0, start)
    const after = text.slice(end)
    const lead = before && !/\s$/.test(before) ? ' ' : ''
    const trail = /^\s/.test(after) ? '' : ' '
    const insertion = `${lead}${expression}${trail}`
    setText(`${before}${insertion}${after}`)
    const cursor = start + insertion.length
    window.requestAnimationFrame(() => {
      const field = textareaRef.current
      if (!field) return
      field.focus()
      field.setSelectionRange(cursor, cursor)
    })
  }

  const toggleCheck = (index: number) => {
    setChecked((current) =>
      current.map((value, itemIndex) => (itemIndex === index ? !value : value)),
    )
  }

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title={writing.title}
        intro="Plan with the checklist, then write your email in the editor."
        aside={
          <span className="head-chip">
            {minWords}–{maxWords} words
          </span>
        }
      />

      <div className="writing-layout">
        <div className="writing-side">
          <div className="writing-task">
            <span className="writing-task__icon" aria-hidden="true">
              <PenLine size={19} />
            </span>
            <div>
              <p className="writing-task__label">Your task</p>
              <p className="writing-task__text">{writing.task}</p>
            </div>
          </div>

          <section className="checklist" aria-labelledby="checklist-title">
            <div className="checklist__head">
              <h3 id="checklist-title" className="checklist__title">
                Checklist
              </h3>
              <span className="checklist__count" aria-live="polite">
                {checked.filter(Boolean).length} / {checked.length}
              </span>
            </div>
            <div className="checklist__items">
              {writing.checklist.map((item, index) => (
                <button
                  key={item}
                  type="button"
                  className={cx('check-item', checked[index] && 'is-checked')}
                  aria-pressed={checked[index] ?? false}
                  onClick={() => toggleCheck(index)}
                >
                  <span className="check-item__box" aria-hidden="true">
                    {checked[index] ? <Check size={13} /> : null}
                  </span>
                  <span>{item}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <section className="writing-editor" aria-labelledby="writing-editor-title">
          <div className="writing-editor__head">
            <label id="writing-editor-title" htmlFor="complaint-email" className="writing-editor__label">
              Your complaint email
            </label>
            <p className={cx('word-count', `word-count--${rangeState}`)} id="writing-count">
              <span className="word-count__dot" aria-hidden="true" />
              {count === 0
                ? `Target ${minWords}–${maxWords} words`
                : rangeState === 'low'
                  ? `${count} words · ${minWords - count} more to reach the target`
                  : rangeState === 'high'
                    ? `${count} words · ${count - maxWords} over the target`
                    : `${count} words · inside the target`}
            </p>
          </div>

          <textarea
            ref={textareaRef}
            id="complaint-email"
            className="writing-textarea"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Write your email here."
            rows={9}
            aria-describedby="writing-count writing-saved"
          />

          <div className="writing-editor__foot">
            <p className="writing-saved" id="writing-saved">
              <Check size={13} aria-hidden="true" />
              {text.trim() ? 'Draft saved in this browser' : 'Your draft stays in this browser'}
            </p>
          </div>

          <div className="writing-expressions">
            <p className="writing-expressions__label">Useful language</p>
            <div className="chip-row">
              {writing.usefulLanguage.map((expression) => (
                <Chip
                  key={expression}
                  icon={<Plus size={13} />}
                  onClick={() => insertExpression(expression)}
                >
                  {expression}
                </Chip>
              ))}
            </div>
            <p className="writing-expressions__hint">Insert at the cursor, then finish the sentence.</p>
          </div>
        </section>
      </div>
    </div>
  )
}
