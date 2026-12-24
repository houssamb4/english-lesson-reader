import { useEffect, useRef, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { sorting } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { ActivityResult } from '../components/ui/ActivityResult'
import { Button } from '../components/ui/Button'
import { Chip } from '../components/ui/Chip'
import { Progress } from '../components/ui/Progress'
import { shuffle } from '../lib/shuffle'
import { cx } from '../lib/cx'
import type { SlideProps } from './types'

type Phrase = { id: string; text: string; group: number }

const phrases: Phrase[] = sorting.groups.flatMap((group, groupIndex) =>
  group.items.map((text, itemIndex) => ({
    id: `g${groupIndex}-${itemIndex}`,
    text,
    group: groupIndex,
  })),
)

const groupTotals = sorting.groups.map((group) => group.items.length)

export function SortingSlide({ meta }: SlideProps) {
  const [bankOrder, setBankOrder] = useState(() => shuffle(phrases.map((phrase) => phrase.id)))
  const [placements, setPlacements] = useState<Record<string, number>>({})
  const [selected, setSelected] = useState<string | null>(null)
  const [wrong, setWrong] = useState<{ id: string; group: number } | null>(null)
  const [overGroup, setOverGroup] = useState<number | null>(null)
  const [message, setMessage] = useState('')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const placedCount = Object.keys(placements).length
  const complete = placedCount === phrases.length
  const selectedPhrase = selected ? phrases.find((phrase) => phrase.id === selected) : undefined

  const reset = () => {
    window.clearTimeout(timer.current)
    setBankOrder(shuffle(phrases.map((phrase) => phrase.id)))
    setPlacements({})
    setSelected(null)
    setWrong(null)
    setMessage('')
  }

  const choose = (id: string) => {
    setSelected((current) => (current === id ? null : id))
    setWrong(null)
    setMessage('')
  }

  const attempt = (id: string, groupIndex: number) => {
    const phrase = phrases.find((candidate) => candidate.id === id)
    if (!phrase || placements[id] !== undefined) return

    if (phrase.group === groupIndex) {
      setPlacements((current) => ({ ...current, [id]: groupIndex }))
      setSelected(null)
      setWrong(null)
      setMessage(`Added to “${sorting.groups[groupIndex]?.title ?? ''}”.`)
      return
    }

    setWrong({ id, group: groupIndex })
    setSelected(null)
    setMessage('That sentence belongs in a different group. Try again.')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setWrong(null), 520)
  }

  const bank = bankOrder.flatMap((id) => {
    const phrase = phrases.find((candidate) => candidate.id === id)
    return phrase && placements[phrase.id] === undefined ? [phrase] : []
  })

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title="Sort the Sentences"
        intro={`${sorting.instruction} Drag a phrase or select one.`}
        aside={
          <span className="head-chip" aria-live="polite">
            {placedCount} / {phrases.length} sorted
          </span>
        }
      />

      <div className="sort__meter">
        <Progress value={placedCount} max={phrases.length} label="Sentences sorted" size="sm" />
      </div>

      <section className="sort-bank" aria-label="Sentences to sort">
        <div className="sort-bank__head">
          <h3 className="sort-bank__label">Phrases to sort</h3>
          <Button
            variant="quiet"
            size="sm"
            leadingIcon={<RotateCcw size={15} />}
            onClick={reset}
            disabled={placedCount === 0 && !selected}
          >
            Reset
          </Button>
        </div>
        <div className="sort-bank__chips">
          {bank.map((phrase) => (
            <Chip
              key={phrase.id}
              active={selected === phrase.id}
              className={cx(wrong?.id === phrase.id && 'is-bouncing')}
              draggable
              aria-pressed={selected === phrase.id}
              onClick={() => choose(phrase.id)}
              onDragStart={(event) => {
                setSelected(phrase.id)
                setMessage('')
                event.dataTransfer.setData('text/plain', phrase.id)
                event.dataTransfer.effectAllowed = 'move'
              }}
            >
              {phrase.text}
            </Chip>
          ))}
          {bank.length === 0 ? <p className="sort-bank__empty">Every phrase has a group.</p> : null}
        </div>
        <p className="sort__status" aria-live="polite">
          {message ||
            (selectedPhrase ? `Selected: “${selectedPhrase.text}”. Now choose a group.` : '')}
        </p>
      </section>

      <div className="sort-groups">
        {sorting.groups.map((group, groupIndex) => {
          const placedHere = phrases.filter(
            (phrase) => phrase.group === groupIndex && placements[phrase.id] !== undefined,
          )
          const total = groupTotals[groupIndex] ?? group.items.length
          const groupComplete = placedHere.length === total
          return (
            <section
              key={group.title}
              className={cx('sort-group', groupComplete && 'is-complete')}
              aria-labelledby={`sort-heading-${groupIndex}`}
            >
              <div className="sort-group__head">
                <h3 id={`sort-heading-${groupIndex}`} className="sort-group__title">
                  {group.title}
                </h3>
                <span className="sort-group__count">
                  {placedHere.length} / {total}
                  {groupComplete ? <Check size={14} aria-hidden="true" /> : null}
                </span>
              </div>

              <ul className="sort-group__items">
                {placedHere.map((phrase) => (
                  <li key={phrase.id} className="sort-group__item">
                    <Check size={13} aria-hidden="true" />
                    {phrase.text}
                  </li>
                ))}
              </ul>

              {!groupComplete ? (
                <button
                  type="button"
                  className={cx(
                    'sort-group__zone',
                    selected && 'is-ready',
                    overGroup === groupIndex && 'is-over',
                    wrong?.group === groupIndex && 'is-wrong',
                  )}
                  onClick={() => {
                    if (selected) attempt(selected, groupIndex)
                  }}
                  onDragOver={(event) => {
                    event.preventDefault()
                    setOverGroup(groupIndex)
                  }}
                  onDragLeave={() =>
                    setOverGroup((current) => (current === groupIndex ? null : current))
                  }
                  onDrop={(event) => {
                    event.preventDefault()
                    setOverGroup(null)
                    const id = event.dataTransfer.getData('text/plain') || selected
                    if (id) attempt(id, groupIndex)
                  }}
                >
                  {selected ? 'Place the selected phrase here' : 'Drop or choose a phrase'}
                </button>
              ) : (
                <p className="sort-group__done">
                  <Check size={13} aria-hidden="true" /> Group complete
                </p>
              )}
            </section>
          )
        })}
      </div>

      {complete ? (
        <ActivityResult
          title="Every sentence is in the right group."
          action={
            <Button
              variant="outline"
              size="sm"
              leadingIcon={<RotateCcw size={15} />}
              onClick={reset}
            >
              Sort again
            </Button>
          }
        >
          Read the four groups aloud and notice how each one changes the tone.
        </ActivityResult>
      ) : null}
    </div>
  )
}
