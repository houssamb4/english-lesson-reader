import { Play, Square } from 'lucide-react'
import { dialogue1 } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { Button } from '../components/ui/Button'
import { DialogueChat } from '../components/ui/DialogueChat'
import { VideoEmbed } from '../components/ui/VideoEmbed'
import { useSpeechQueue, type SpeechLine } from '../lib/speech'
import type { SlideProps } from './types'

const lines: SpeechLine[] = dialogue1.lines.map((line, index) => ({
  key: `line-${index}`,
  text: line.text,
}))

export function WatchSlide({ meta, active }: SlideProps) {
  const speech = useSpeechQueue(lines, active)

  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title={dialogue1.title}
        intro={dialogue1.videoLabel}
        aside={
          <div className="audio-bar">
            <span className="audio-bar__count" aria-live="polite">
              {speech.autoPlaying ? 'Playing conversation' : `${lines.length} lines`}
            </span>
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
              {speech.autoPlaying || speech.activeKey ? 'Stop audio' : 'Play all'}
            </Button>
            {speech.available ? null : (
              <p className="audio-note">
                No speech voices in this browser — read the transcript instead.
              </p>
            )}
          </div>
        }
      />

      <VideoEmbed
        video={dialogue1.video}
        caption="The video is the listening source for this conversation. If it will not play, use the speech player or read the transcript below."
      />

      <DialogueChat lines={dialogue1.lines} speech={speech} label="Restaurant complaints conversation" />
    </div>
  )
}
