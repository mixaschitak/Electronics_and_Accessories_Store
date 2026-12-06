import { useState } from 'react'

import type { Product } from '@/entities/product'
import { toggleFavorite } from '@/entities/favorite'

import { AddToCartButton } from '@/features/add-to-cart'

import { closePanel, showToast } from '@/app/model'
import { formatPrice, useAppDispatch, useAppSelector } from '@/shared/lib'
import { Modal, Rating } from '@/shared/ui'
import { HeartIcon, TrashIcon } from '@/shared/ui/icons'

import './favorites-panel.css'

function FavoriteThumb({ product }: { product: Product }) {
    const [failed, setFailed] = useState(false)

    if (!product.imageUrl || failed) {
        return (
            <span className="favorites-panel__thumb favorites-panel__thumb--placeholder" aria-hidden="true">
                📦
            </span>
        )
    }

    return (
        <img
            className="favorites-panel__thumb"
            src={product.imageUrl}
            alt={product.name}
            onError={() => setFailed(true)}
        />
    )
}

export function FavoritesPanel() {
    const dispatch = useAppDispatch()

    const panel = useAppSelector((state) => state.ui.panel)
    const favorites = useAppSelector((state) => state.favorites.items)

    const remove = (product: Product) => {
        dispatch(toggleFavorite(product))
        dispatch(showToast('Удалено из избранного'))
    }

    if (panel !== 'favorites') return null

    return (
        <Modal title={`Избранное (${favorites.length})`} onClose={() => dispatch(closePanel())}>
            {favorites.length === 0 ? (
                <div className="favorites-panel__empty">
                    <HeartIcon className="favorites-panel__empty-icon" />
                    <b>Здесь пока пусто</b>
                    <p>Нажимайте на сердечко в карточке товара, чтобы сохранить его.</p>
                    <button type="button" className="btn btn--primary" onClick={() => dispatch(closePanel())}>
                        Перейти к покупкам
                    </button>
                </div>
            ) : (
                <ul className="favorites-panel__list">
                    {favorites.map((product) => (
                        <li className="favorites-panel__item" key={product.id}>
                            <FavoriteThumb product={product} />
                            <div className="favorites-panel__info">
                                <b>{product.name}</b>
                                <Rating value={product.rating} reviews={product.reviewsCount} />
                                <span>{formatPrice(product.price)}</span>
                            </div>
                            <AddToCartButton product={product} className="favorites-panel__add" />
                            <button
                                type="button"
                                className="favorites-panel__remove"
                                onClick={() => remove(product)}
                                aria-label={`Убрать «${product.name}» из избранного`}
                            >
                                <TrashIcon />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </Modal>
    )
}
