import { useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { cx } from '../../lib/cx'
import { Button } from './Button'
import { Progress } from './Progress'

type VocabDeckProps = {
  words: readonly { word: string; meaning: string }[]
}

export function VocabDeck({ words }: VocabDeckProps) {
  const [flipped, setFlipped] = useState<number[]>([])
  const [learned, setLearned] = useState<number[]>([])
  const [announcement, setAnnouncement] = useState('')

  const toggleFlip = (index: number) => {
    const word = words[index]
    if (!word) return
    const showing = flipped.includes(index)
    setFlipped((current) =>
      showing ? current.filter((item) => item !== index) : [...current, index],
    )
    setAnnouncement(showing ? '' : `${word.word}: ${word.meaning}`)
  }

  const toggleLearned = (index: number) => {
    setLearned((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    )
  }

  const reset = () => {
    setFlipped([])
    setLearned([])
    setAnnouncement('')
  }

  return (
    <div className="vocab-deck">
      <div className="vocab-deck__toolbar">
        <div className="vocab-deck__meter">
          <p className="vocab-deck__count" aria-live="polite">
            {learned.length} of {words.length} learned
          </p>
          <Progress value={learned.length} max={words.length} label="Words marked as learned" size="sm" />
        </div>
        <Button
          variant="outline"
          size="sm"
          leadingIcon={<RotateCcw size={15} />}
          onClick={reset}
          disabled={flipped.length === 0 && learned.length === 0}
        >
          Reset cards
        </Button>
      </div>

      <p className="vocab-deck__help">Tap a card to turn it over. Mark the words you can use.</p>

      <ul className="vocab-grid">
        {words.map((item, index) => {
          const isFlipped = flipped.includes(index)
          const isLearned = learned.includes(index)
          return (
            <li
              key={`${item.word}-${index}`}
              className={cx('vocab-card', isFlipped && 'is-flipped', isLearned && 'is-learned')}
            >
              <button
                type="button"
                className="vocab-card__flip"
                aria-expanded={isFlipped}
                aria-label={`${isFlipped ? 'Hide' : 'Show'} meaning of ${item.word}`}
                onClick={() => toggleFlip(index)}
              >
                <span className="vocab-card__inner">
                  <span className="vocab-card__face vocab-card__face--front" aria-hidden={isFlipped}>
                    <span className="vocab-card__number" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="vocab-card__word">{item.word}</span>
                    <span className="vocab-card__hint">Show meaning</span>
                  </span>
                  <span className="vocab-card__face vocab-card__face--back" aria-hidden={!isFlipped}>
                    <span className="vocab-card__label">Meaning</span>
                    <span className="vocab-card__meaning">{item.meaning}</span>
                  </span>
                </span>
              </button>
              <button
                type="button"
                className="vocab-card__learn"
                aria-pressed={isLearned}
                aria-label={`${isLearned ? 'Remove' : 'Mark'} ${item.word} ${isLearned ? 'from' : 'as'} learned`}
                onClick={() => toggleLearned(index)}
              >
                <Check size={16} aria-hidden="true" />
              </button>
            </li>
          )
        })}
      </ul>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  )
}
