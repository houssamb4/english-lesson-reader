import { useState } from 'react'
import { ConciergeBell, Play, Square, UserRound } from 'lucide-react'
import { dialogue2, type Speaker } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { Button } from '../components/ui/Button'
import { IconButton } from '../components/ui/IconButton'
import { VideoEmbed } from '../components/ui/VideoEmbed'
import { useSpeechQueue, type SpeechLine } from '../lib/speech'
import { cx } from '../lib/cx'
import type { SlideProps } from './types'

const lines: SpeechLine[] = dialogue2.lines.map((line, index) => ({
  key: `role-${index}`,
  text: line.text,
}))

const roles: Array<{ value: Speaker; icon: typeof UserRound }> = [
  { value: 'Customer', icon: UserRound },
  { value: 'Waiter', icon: ConciergeBell },
]

export function RoleplaySlide({ meta, active }: SlideProps) {
  const [role, setRole] = useState<Speaker>('Customer')
  const speech = useSpeechQueue(lines, active)

  const myKeys = dialogue2.lines.flatMap((line, index) =>
    line.speaker === role ? [`role-${index}`] : [],
  )

  const chooseRole = (nextRole: Speaker) => {
    if (nextRole === role) return
    speech.stop()
    setRole(nextRole)
  }

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title={dialogue2.title}
        intro={dialogue2.note}
      />

      <div className="roleplay-toolbar">
        <div className="role-switch" role="group" aria-label="Choose your role">
          <span className="role-switch__label">I am the</span>
          {roles.map(({ value, icon: Icon }) => (
            <button
              key={value}
              type="button"
              className={cx('role-switch__button', role === value && 'is-active')}
              aria-pressed={role === value}
              onClick={() => chooseRole(value)}
            >
              <Icon size={15} aria-hidden="true" />
              {value}
            </button>
          ))}
        </div>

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
              speech.playAll(myKeys)
            }
          }}
        >
          {speech.autoPlaying || speech.activeKey ? 'Stop audio' : 'Play my lines'}
        </Button>
      </div>

      {speech.available ? null : (
        <p className="audio-note">No speech voices in this browser — read the script instead.</p>
      )}

      <div className="roleplay-layout">
        <VideoEmbed
          video={dialogue2.video}
          caption="The Short is the listening source for this dialogue. If it will not play, use the speech player or read the script beside it."
        />

        <div className="roleplay-layout__script">
          <ol className="roleplay-script" aria-label="Handling complaints dialogue">
            {dialogue2.lines.map((line, index) => {
              const key = `role-${index}`
              const mine = line.speaker === role
              const speaking = speech.activeKey === key
              return (
                <li
                  key={key}
                  className={cx(
                    'roleplay-line',
                    mine ? 'is-mine' : 'is-partner',
                    speaking && 'is-speaking',
                  )}
                >
                  <span
                    className={cx('roleplay-line__avatar', `roleplay-line__avatar--${line.speaker.toLowerCase()}`)}
                    aria-hidden="true"
                  >
                    {line.speaker.charAt(0)}
                  </span>
                  <div className="roleplay-line__body">
                    <div className="roleplay-line__meta">
                      <span className="roleplay-line__speaker">{line.speaker}</span>
                      <span className="roleplay-line__tag">{mine ? 'Your line' : 'Partner'}</span>
                    </div>
                    <p className="roleplay-line__text">{line.text}</p>
                  </div>
                  <IconButton
                    label={speaking ? `Stop line ${index + 1}` : `Play line ${index + 1}`}
                    size="sm"
                    variant={speaking ? 'solid' : 'ghost'}
                    className="roleplay-line__play"
                    onClick={() => speech.play(key)}
                  >
                    {speaking ? <Square size={13} /> : <Play size={14} />}
                  </IconButton>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </div>
  )
}
