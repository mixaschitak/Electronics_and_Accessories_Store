import { reviewsLabel } from '@/shared/lib'
import { StarIcon } from '@/shared/ui/icons'

import './rating.css'

interface RatingProps {
    value: number
    reviews?: number
    showValue?: boolean
}

// Пять звёзд: серая подложка и оранжевая заливка на ширину рейтинга.
export function Rating({ value, reviews, showValue = true }: RatingProps) {
    const percent = Math.max(0, Math.min(100, (value / 5) * 100))

    return (
        <div className="rating">
            <span className="rating__stars" aria-label={`Рейтинг ${value.toFixed(1)} из 5`}>
                <span className="rating__row rating__row--empty">
                    {Array.from({ length: 5 }, (_, index) => (
                        <StarIcon key={index} />
                    ))}
                </span>
                <span className="rating__row rating__row--filled" style={{ width: `${percent}%` }}>
                    {Array.from({ length: 5 }, (_, index) => (
                        <StarIcon key={index} />
                    ))}
                </span>
            </span>
            {showValue && <b className="rating__value">{value.toFixed(1)}</b>}
            {reviews !== undefined && <span className="rating__reviews">{reviewsLabel(reviews)}</span>}
        </div>
    )
}
