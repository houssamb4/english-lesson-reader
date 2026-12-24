import { ActivityHeader } from '../components/ui/ActivityHeader'
import { VocabDeck } from '../components/ui/VocabDeck'
import type { SlideProps } from './types'

type VocabularySlideProps = SlideProps & {
  intro: string
  words: readonly { word: string; meaning: string }[]
  title: string
}

export function VocabularySlide({ meta, intro, words, title }: VocabularySlideProps) {
  return (
    <div className="slide-stack">
      <ActivityHeader
        label={meta.section}
        title={title}
        intro={intro}
        aside={<span className="head-chip">{words.length} words</span>}
      />
      <VocabDeck words={words} />
    </div>
  )
}
