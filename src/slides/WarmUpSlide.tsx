import { warmUp } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { MatchGame, type MatchPair } from '../components/ui/MatchGame'
import type { SlideProps } from './types'

const pairs: MatchPair[] = warmUp.pairs.map((pair, index) => ({
  id: `neighbour-${index}`,
  left: pair.complaint,
  right: pair.response,
}))

export function WarmUpSlide({ meta }: SlideProps) {
  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title={warmUp.heading}
        intro={warmUp.instruction}
      />
      <MatchGame pairs={pairs} leftLabel="Complaint" rightLabel="Response" />
    </div>
  )
}
