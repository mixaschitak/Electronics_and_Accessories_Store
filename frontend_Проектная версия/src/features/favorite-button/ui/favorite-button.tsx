import { toggleFavorite } from '@/entities/favorite'
import type { Product } from '@/entities/product'

import { showToast } from '@/app/model'
import { useAppDispatch, useAppSelector } from '@/shared/lib'

import './favorite-button.css'

interface FavoriteButtonProps {
    product: Product
    withLabel?: boolean
}

export function FavoriteButton({ product, withLabel }: FavoriteButtonProps) {
    const dispatch = useAppDispatch()
    const active = useAppSelector((state) =>
        state.favorites.items.some((item) => item.id === product.id),
    )

    const handleClick = () => {
        dispatch(toggleFavorite(product))
        dispatch(showToast(active ? 'Удалено из избранного' : 'Добавлено в избранное'))
    }

    return (
        <button
            type="button"
            className={`favorite-button ${active ? 'favorite-button--active' : ''}`}
            aria-pressed={active}
            aria-label={active ? 'Убрать из избранного' : 'Добавить в избранное'}
            title={active ? 'Убрать из избранного' : 'В избранное'}
            onClick={handleClick}
        >
            <span aria-hidden="true">{active ? '♥' : '♡'}</span>
            {withLabel && <span>{active ? 'В избранном' : 'В избранное'}</span>}
        </button>
    )
}
