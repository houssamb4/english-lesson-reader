import { useEffect, useRef } from 'react'
import { Play, Square } from 'lucide-react'
import type { Speaker } from '../../data/lesson'
import type { SpeechQueue } from '../../lib/speech'
import { cx } from '../../lib/cx'
import { IconButton } from './IconButton'

export type DialogueLine = {
  speaker: Speaker
  text: string
}

type DialogueChatProps = {
  lines: readonly DialogueLine[]
  speech: SpeechQueue
  label?: string
  keyPrefix?: string
}

export function DialogueChat({
  lines,
  speech,
  label = 'Conversation',
  keyPrefix = 'line',
}: DialogueChatProps) {
  const activeRef = useRef<HTMLLIElement | null>(null)

  useEffect(() => {
    if (!speech.activeKey) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    activeRef.current?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' })
  }, [speech.activeKey])

  return (
    <ol className="chat" aria-label={label}>
      {lines.map((line, index) => {
        const key = `${keyPrefix}-${index}`
        const active = speech.activeKey === key
        return (
          <li
            key={key}
            ref={active ? activeRef : null}
            className={cx('chat__row', `chat__row--${line.speaker.toLowerCase()}`, active && 'is-active')}
          >
            <span className="chat__avatar" aria-hidden="true">
              {line.speaker.charAt(0)}
            </span>
            <div className={cx('chat__bubble', active && 'is-speaking')}>
              <div className="chat__meta">
                <span className="chat__speaker">{line.speaker}</span>
                <span className="chat__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="chat__text">{line.text}</p>
              <IconButton
                label={active ? `Stop ${line.speaker} line ${index + 1}` : `Play ${line.speaker} line ${index + 1}`}
                size="sm"
                variant={active ? 'solid' : 'ghost'}
                className="chat__play"
                onClick={() => speech.play(key)}
              >
                {active ? <Square size={13} /> : <Play size={14} />}
              </IconButton>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
