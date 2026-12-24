import { useState, type DragEvent } from 'react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import { unjumble } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { ActivityResult } from '../components/ui/ActivityResult'
import { Button } from '../components/ui/Button'
import { Chip } from '../components/ui/Chip'
import { Feedback } from '../components/ui/Feedback'
import { isAnswerCorrect } from '../lib/answers'
import { shuffleAwayFromOrder } from '../lib/shuffle'
import { cx } from '../lib/cx'
import type { SlideProps } from './types'

type Token = { id: number; word: string }
type JumbleState = { placed: number[]; status: 'editing' | 'wrong' | 'solved' }

function tokenize(sentence: string): Token[] {
  return sentence.split(/\s+/).map((word, id) => ({ id, word }))
}

const tokenSets: Token[][] = unjumble.sentences.map(tokenize)
const bankSets: Token[][] = tokenSets.map((tokens) =>
  shuffleAwayFromOrder(tokens, (candidate) =>
    candidate.every((token, index) => token.word === tokens[index]?.word),
  ),
)

const emptyStates = (): JumbleState[] =>
  unjumble.sentences.map(() => ({ placed: [], status: 'editing' }))

export function UnjumbleSlide({ meta }: SlideProps) {
  const [sentenceIndex, setSentenceIndex] = useState(0)
  const [states, setStates] = useState<JumbleState[]>(emptyStates)
  const [dragId, setDragId] = useState<number | null>(null)
  const [over, setOver] = useState<'answer' | 'bank' | null>(null)

  const sentence = unjumble.sentences[sentenceIndex] ?? ''
  const tokens = tokenSets[sentenceIndex] ?? []
  const bank = bankSets[sentenceIndex] ?? []
  const current = states[sentenceIndex] ?? { placed: [], status: 'editing' as const }

  const placedTokens = current.placed.flatMap((id) => {
    const token = tokens.find((candidate) => candidate.id === id)
    return token ? [token] : []
  })
  const bankTokens = bank.filter((token) => !current.placed.includes(token.id))
  const allPlaced = current.placed.length === tokens.length
  const solved = current.status === 'solved'
  const allSolved = states.every((state) => state.status === 'solved')
  const solvedCount = states.filter((state) => state.status === 'solved').length

  const updateCurrent = (next: JumbleState) => {
    setStates((statesNow) =>
      statesNow.map((state, index) => (index === sentenceIndex ? next : state)),
    )
  }

  const place = (id: number) => {
    if (solved) return
    updateCurrent({ placed: [...current.placed, id], status: 'editing' })
  }

  const remove = (id: number) => {
    if (solved) return
    updateCurrent({ placed: current.placed.filter((item) => item !== id), status: 'editing' })
  }

  const check = () => {
    if (!allPlaced || solved) return
    const attempt = placedTokens.map((token) => token.word).join(' ')
    updateCurrent({
      placed: current.placed,
      status: isAnswerCorrect(attempt, sentence) ? 'solved' : 'wrong',
    })
  }

  const resetSentence = () => updateCurrent({ placed: [], status: 'editing' })

  const dragIdFrom = (event: DragEvent<HTMLElement>): number | null => {
    const raw = event.dataTransfer.getData('text/plain')
    const parsed = Number(raw)
    return Number.isFinite(parsed) ? parsed : dragId
  }

  const dropOnAnswer = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const id = dragIdFrom(event)
    setOver(null)
    if (id !== null && !current.placed.includes(id) && !solved) place(id)
    setDragId(null)
  }

  const dropOnBank = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const id = dragIdFrom(event)
    setOver(null)
    if (id !== null && current.placed.includes(id) && !solved) remove(id)
    setDragId(null)
  }

  const restart = () => {
    setStates(emptyStates())
    setSentenceIndex(0)
  }

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title="Unjumble the Complaint"
        intro={unjumble.instruction}
        aside={
          <span className="head-chip" aria-live="polite">
            {solvedCount} / {unjumble.sentences.length} solved
          </span>
        }
      />

      <ol className="step-dots" aria-label="Sentences">
        {unjumble.sentences.map((item, index) => (
          <li
            key={item}
            className={cx(
              'step-dot',
              index === sentenceIndex && 'is-active',
              states[index]?.status === 'solved' && 'is-done',
            )}
            aria-current={index === sentenceIndex ? 'step' : undefined}
          >
            <span className="sr-only">Sentence {index + 1}</span>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          </li>
        ))}
      </ol>

      <div key={sentenceIndex} className="jumble">
        <div className="jumble__meta">
          <p className="jumble__counter">
            Sentence {sentenceIndex + 1} of {unjumble.sentences.length}
          </p>
          <p className="jumble__placed">
            {current.placed.length} / {tokens.length} words placed
          </p>
        </div>

        <div
          className={cx(
            'jumble__answer',
            current.status === 'wrong' && 'is-wrong',
            solved && 'is-solved',
            over === 'answer' && 'is-over',
          )}
          aria-label="Your sentence"
          onDragOver={(event) => {
            event.preventDefault()
            if (!solved) setOver('answer')
          }}
          onDragLeave={() => setOver((currentOver) => (currentOver === 'answer' ? null : currentOver))}
          onDrop={dropOnAnswer}
        >
          {placedTokens.length === 0 ? (
            <span className="jumble__placeholder">Tap or drag the words below in order.</span>
          ) : (
            placedTokens.map((token) => (
              <Chip
                key={token.id}
                tone="indigo"
                disabled={solved}
                draggable={!solved}
                onDragStart={(event) => {
                  setDragId(token.id)
                  event.dataTransfer.setData('text/plain', String(token.id))
                  event.dataTransfer.effectAllowed = 'move'
                }}
                onDragEnd={() => setDragId(null)}
                aria-label={`Remove ${token.word}`}
                onClick={() => remove(token.id)}
              >
                {token.word}
              </Chip>
            ))
          )}
        </div>

        <div
          className={cx('jumble__bank', over === 'bank' && 'is-over')}
          aria-label="Word bank"
          onDragOver={(event) => {
            event.preventDefault()
            if (!solved) setOver('bank')
          }}
          onDragLeave={() => setOver((currentOver) => (currentOver === 'bank' ? null : currentOver))}
          onDrop={dropOnBank}
        >
          {bankTokens.map((token) => (
            <Chip
              key={token.id}
              disabled={solved}
              draggable={!solved}
              onDragStart={(event) => {
                setDragId(token.id)
                event.dataTransfer.setData('text/plain', String(token.id))
                event.dataTransfer.effectAllowed = 'move'
              }}
              onDragEnd={() => setDragId(null)}
              onClick={() => place(token.id)}
              aria-label={`Add ${token.word}`}
            >
              {token.word}
            </Chip>
          ))}
        </div>

        <div className="jumble__actions">
          <Button
            size="sm"
            leadingIcon={<Check size={15} />}
            onClick={check}
            disabled={!allPlaced || solved}
          >
            Check sentence
          </Button>
          <Button
            variant="outline"
            size="sm"
            leadingIcon={<RotateCcw size={15} />}
            onClick={resetSentence}
            disabled={current.placed.length === 0 || solved}
          >
            Reset
          </Button>
        </div>

        {current.status === 'wrong' ? (
          <Feedback tone="incorrect">Not quite. Move a word and try the order again.</Feedback>
        ) : null}

        {solved && !allSolved ? (
          <ActivityResult
            title="Sentence in order."
            action={
              <Button
                variant="outline"
                size="sm"
                trailingIcon={<ArrowRight size={15} />}
                onClick={() => setSentenceIndex(sentenceIndex + 1)}
              >
                Next sentence
              </Button>
            }
          >
            Read it once more before you move on.
          </ActivityResult>
        ) : null}

        {allSolved ? (
          <ActivityResult
            title="All seven sentences are in order."
            action={
              <Button
                variant="outline"
                size="sm"
                leadingIcon={<RotateCcw size={15} />}
                onClick={restart}
              >
                Start again
              </Button>
            }
          >
            You have practised seven different ways to make a complaint.
          </ActivityResult>
        ) : null}
      </div>
    </div>
  )
}
