import { toggleCompare } from '@/entities/compare'
import type { Product } from '@/entities/product'

import { showToast } from '@/app/model'
import { useAppDispatch, useAppSelector } from '@/shared/lib'

import './compare-button.css'

interface CompareButtonProps {
    product: Product
    withLabel?: boolean
}

export function CompareButton({ product, withLabel }: CompareButtonProps) {
    const dispatch = useAppDispatch()
    const active = useAppSelector((state) =>
        state.compare.items.some((item) => item.id === product.id),
    )
    const count = useAppSelector((state) => state.compare.items.length)

    const handleClick = () => {
        if (!active && count >= 4) {
            dispatch(showToast('Можно сравнить не более 4 товаров'))
            return
        }
        dispatch(toggleCompare(product))
        dispatch(showToast(active ? 'Удалено из сравнения' : 'Добавлено к сравнению'))
    }

    return (
        <button
            type="button"
            className={`compare-button ${active ? 'compare-button--active' : ''}`}
            aria-pressed={active}
            aria-label={active ? 'Убрать из сравнения' : 'Добавить к сравнению'}
            title={active ? 'Убрать из сравнения' : 'Сравнить'}
            onClick={handleClick}
        >
            <span aria-hidden="true">⇄</span>
            {withLabel && <span>{active ? 'В сравнении' : 'Сравнить'}</span>}
        </button>
    )
}
