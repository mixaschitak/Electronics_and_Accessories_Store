import { reviewsLabel } from '../api/api.ts'
import { StarIcon } from './Icons.tsx'

type Props = {
  value: number
  reviews?: number
  showValue?: boolean
  className?: string
}

export function Stars({ value, reviews, showValue = true, className }: Props) {
  const percent = Math.max(0, Math.min(100, (value / 5) * 100))
  return (
    <div className={`rating ${className ?? ''}`}>
      <span className="stars" aria-label={`Рейтинг ${value.toFixed(1)} из 5`}>
        <span className="stars-row stars-empty">
          {Array.from({ length: 5 }, (_, index) => <StarIcon key={index} />)}
        </span>
        <span className="stars-row stars-filled" style={{ width: `${percent}%` }}>
          {Array.from({ length: 5 }, (_, index) => <StarIcon key={index} />)}
        </span>
      </span>
      {showValue && <b className="rating-value">{value.toFixed(1)}</b>}
      {reviews !== undefined && <span className="rating-reviews">{reviewsLabel(reviews)}</span>}
    </div>
  )
}
