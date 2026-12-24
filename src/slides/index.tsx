import type { ComponentType } from 'react'
import { vocab1, vocab2 } from '../data/lesson'
import { CoverSlide } from './CoverSlide'
import { ObjectivesSlide } from './ObjectivesSlide'
import { WarmUpSlide } from './WarmUpSlide'
import { DiscussionSlide } from './DiscussionSlide'
import { WatchSlide } from './WatchSlide'
import { VocabularySlide } from './VocabularySlide'
import { QuizSlide } from './QuizSlide'
import { MatchSlide } from './MatchSlide'
import { RoleplaySlide } from './RoleplaySlide'
import { ListeningSlide } from './ListeningSlide'
import { ApologiesSlide } from './ApologiesSlide'
import { UnjumbleSlide } from './UnjumbleSlide'
import { SortingSlide } from './SortingSlide'
import { RequestsSlide } from './RequestsSlide'
import { WritingSlide } from './WritingSlide'
import { WrapUpSlide } from './WrapUpSlide'
import type { SlideProps } from './types'

function VocabOneSlide(props: SlideProps) {
  return (
    <VocabularySlide
      {...props}
      intro="Turn each card over, read the meaning, then mark the words you can use."
      words={vocab1.words}
      title={vocab1.title}
    />
  )
}

function VocabTwoSlide(props: SlideProps) {
  return (
    <VocabularySlide
      {...props}
      intro="These words come from the steak dialogue. Turn each card over and mark the ones you know."
      words={vocab2.words}
      title={vocab2.title}
    />
  )
}

export const slideComponents: Record<string, ComponentType<SlideProps>> = {
  cover: CoverSlide,
  objectives: ObjectivesSlide,
  'warm-up': WarmUpSlide,
  discussion: DiscussionSlide,
  watch: WatchSlide,
  'vocab-1': VocabOneSlide,
  quiz: QuizSlide,
  match: MatchSlide,
  roleplay: RoleplaySlide,
  listening: ListeningSlide,
  'vocab-2': VocabTwoSlide,
  apologies: ApologiesSlide,
  unjumble: UnjumbleSlide,
  sorting: SortingSlide,
  requests: RequestsSlide,
  writing: WritingSlide,
  'wrap-up': WrapUpSlide,
}
