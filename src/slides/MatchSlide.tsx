import { vocabMatch } from '../data/lesson'
import { ActivityHeader } from '../components/ui/ActivityHeader'
import { MatchGame, type MatchPair } from '../components/ui/MatchGame'
import type { SlideProps } from './types'

const pairs: MatchPair[] = vocabMatch.words.map((word, wordIndex) => {
  const definitionIndex = vocabMatch.answers[wordIndex]
  const definition = definitionIndex === undefined ? '' : vocabMatch.definitions[definitionIndex] ?? ''
  return {
    id: `word-${wordIndex}`,
    left: word,
    right: definition,
  }
})

export function MatchSlide({ meta }: SlideProps) {
  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title={vocabMatch.title}
        intro="Choose a word, then the definition that fits it."
      />
      <MatchGame pairs={pairs} leftLabel="Word" rightLabel="Definition" />
    </div>
  )
}
