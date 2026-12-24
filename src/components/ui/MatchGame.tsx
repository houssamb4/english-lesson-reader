import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { cx } from '../../lib/cx'
import { shuffle } from '../../lib/shuffle'
import { Button } from './Button'
import { Progress } from './Progress'
import { ActivityResult } from './ActivityResult'

export type MatchPair = {
  id: string
  left: ReactNode
  right: ReactNode
}

type MatchGameProps = {
  pairs: readonly MatchPair[]
  leftLabel: string
  rightLabel: string
}

const tones = ['pair-tone-0', 'pair-tone-1', 'pair-tone-2', 'pair-tone-3', 'pair-tone-4']

export function MatchGame({ pairs, leftLabel, rightLabel }: MatchGameProps) {
  const [rightOrder, setRightOrder] = useState(() => shuffle(pairs.map((pair) => pair.id)))
  const [matched, setMatched] = useState<string[]>([])
  const [selected, setSelected] = useState<{ side: 'left' | 'right'; id: string } | null>(null)
  const [wrong, setWrong] = useState<{ leftId: string; rightId: string } | null>(null)
  const [message, setMessage] = useState('')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const complete = matched.length === pairs.length

  const reset = () => {
    window.clearTimeout(timer.current)
    setRightOrder(shuffle(pairs.map((pair) => pair.id)))
    setMatched([])
    setSelected(null)
    setWrong(null)
    setMessage('Board reset. Pick a card to start again.')
  }

  const select = (side: 'left' | 'right', id: string) => {
    if (matched.includes(id) || wrong) return

    if (!selected) {
      setSelected({ side, id })
      setMessage('')
      return
    }

    if (selected.side === side) {
      setSelected({ side, id })
      return
    }

    const leftId = side === 'left' ? id : selected.id
    const rightId = side === 'right' ? id : selected.id

    if (leftId === rightId) {
      setMatched((current) => [...current, leftId])
      setSelected(null)
      setMessage('Pair matched.')
      return
    }

    setWrong({ leftId, rightId })
    setSelected(null)
    setMessage('Those two do not go together. Try again.')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setWrong(null), 500)
  }

  const rightPairs = rightOrder.flatMap((id) => {
    const pair = pairs.find((candidate) => candidate.id === id)
    return pair ? [pair] : []
  })

  const selectedComplaint =
    selected?.side === 'left'
      ? pairs.find((pair) => pair.id === selected.id) ?? null
      : null
  return (
    <div className="match">
      <div className="match__toolbar">
        <div className="match__meter">
          <p className="match__count" aria-live="polite">
            {matched.length} / {pairs.length} matched
          </p>
          <Progress value={matched.length} max={pairs.length} label="Pairs matched" size="sm" />
        </div>
        <Button
          variant="outline"
          size="sm"
          leadingIcon={<RotateCcw size={15} />}
          onClick={reset}
          disabled={matched.length === 0 && !selected && !wrong}
        >
          Reset
        </Button>
      </div>

      <p className="match__message" aria-live="polite">
        {message}
      </p>

      <div className="match__board">
        <section className="match__column" aria-label={leftLabel}>
          <h3 className="match__legend">{leftLabel}</h3>
          <div className="match__stack">
            {pairs.map((pair, index) => {
              const isMatched = matched.includes(pair.id)
              const isSelected = selected?.side === 'left' && selected.id === pair.id
              const isWrong = wrong?.leftId === pair.id
              return (
                <button
                  key={pair.id}
                  type="button"
                  className={cx(
                    'match-card',
                    isMatched && 'is-matched',
                    isMatched && tones[index % tones.length],
                    isSelected && 'is-selected',
                    isWrong && 'is-wrong',
                  )}
                  onClick={() => select('left', pair.id)}
                  disabled={isMatched}
                  aria-pressed={isSelected}
                >
                  <span className="match-card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="match-card__body">{pair.left}</span>
                  {isMatched ? <Check className="match-card__check" size={17} aria-hidden="true" /> : null}
                </button>
              )
            })}
          </div>
        </section>

        <div
          className={cx('match__pin', selectedComplaint && 'is-visible')}
          role="status"
          aria-live="polite"
        >
          <span className="match__pin-label">Selected complaint</span>
          <span className="match__pin-text">{selectedComplaint?.left}</span>
        </div>

        <section className="match__column" aria-label={rightLabel}>
          <h3 className="match__legend">{rightLabel}</h3>
          <div className="match__stack">
            {rightPairs.map((pair, index) => {
              const isMatched = matched.includes(pair.id)
              const toneIndex = pairs.findIndex((candidate) => candidate.id === pair.id)
              const isSelected = selected?.side === 'right' && selected.id === pair.id
              const isWrong = wrong?.rightId === pair.id
              return (
                <button
                  key={pair.id}
                  type="button"
                  className={cx(
                    'match-card',
                    isMatched && 'is-matched',
                    isMatched && tones[toneIndex % tones.length],
                    isSelected && 'is-selected',
                    isWrong && 'is-wrong',
                  )}
                  onClick={() => select('right', pair.id)}
                  disabled={isMatched}
                  aria-pressed={isSelected}
                >
                  <span className="match-card__index" aria-hidden="true">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="match-card__body">{pair.right}</span>
                  {isMatched ? <Check className="match-card__check" size={17} aria-hidden="true" /> : null}
                </button>
              )
            })}
          </div>
        </section>
      </div>

      {complete ? (
        <ActivityResult
          title="Every pair is matched."
          action={
            <Button variant="outline" size="sm" leadingIcon={<RotateCcw size={15} />} onClick={reset}>
              Shuffle and try again
            </Button>
          }
        >
          Read the pairs aloud once, then move to the next slide.
        </ActivityResult>
      ) : null}
    </div>
  )
}
