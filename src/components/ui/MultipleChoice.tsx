import { Check, X } from 'lucide-react'
import { cx } from '../../lib/cx'

type MultipleChoiceProps = {
  legend: string
  options: readonly string[]
  selected: number | null
  correct: number
  onSelect: (index: number) => void
}

const letters = ['A', 'B', 'C', 'D', 'E']

export function MultipleChoice({ legend, options, selected, correct, onSelect }: MultipleChoiceProps) {
  const answered = selected !== null

  return (
    <div className="choice-list" role="group" aria-label={legend} data-answered={answered}>
      {options.map((option, index) => {
        const isCorrect = answered && index === correct
        const isWrong = answered && index === selected && index !== correct
        return (
          <button
            key={option}
            type="button"
            className={cx('choice', isCorrect && 'is-correct', isWrong && 'is-wrong')}
            onClick={() => onSelect(index)}
            disabled={answered}
            aria-pressed={selected === index}
          >
            <span className="choice__letter" aria-hidden="true">
              {letters[index] ?? index + 1}
            </span>
            <span className="choice__text">{option}</span>
            {isCorrect ? <Check className="choice__mark" size={18} aria-hidden="true" /> : null}
            {isWrong ? <X className="choice__mark" size={18} aria-hidden="true" /> : null}
          </button>
        )
      })}
    </div>
  )
}
