import type { SlideMeta } from '../data/lesson'

export type SlideProps = {
  meta: SlideMeta
  active: boolean
  onGoToSlide: (index: number) => void
}
