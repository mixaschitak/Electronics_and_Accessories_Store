import { useState, type ReactNode } from 'react'

import { formatPrice } from '@/shared/lib'
import { Rating } from '@/shared/ui'

import type { Product } from '@/entities/product'

import './product-card.css'

interface ProductCardProps {
    product: Product
    onOpen: (product: Product) => void
    actions?: ReactNode
    tools?: ReactNode
}

export function ProductCard({ product, onOpen, actions, tools }: ProductCardProps) {
    const [failed, setFailed] = useState(false)

    const imageUrl = typeof product.imageUrl === 'string' ? product.imageUrl.trim() : ''
    const showPlaceholder = imageUrl === '' || failed

    return (
        <article className="product-card">
            <div className="product-card__media" onClick={() => onOpen(product)}>
                {showPlaceholder ? (
                    <div className="product-card__placeholder" aria-hidden="true">
                        📦
                    </div>
                ) : (
                    <img
                        className="product-card__image"
                        src={imageUrl}
                        alt={product.name}
                        loading="lazy"
                        onError={() => setFailed(true)}
                    />
                )}

                {/* Кнопки избранного и сравнения приходят из widget-слоя */}
                {tools && (
                    <div className="product-card__tools" onClick={(event) => event.stopPropagation()}>
                        {tools}
                    </div>
                )}

                {product.stock <= 0 && <span className="product-card__badge">Нет в наличии</span>}
            </div>

            <div className="product-card__body">
                <p className="product-card__brand">{product.manufacturer?.name ?? 'А-маркет'}</p>
                <button type="button" className="product-card__name" onClick={() => onOpen(product)}>
                    {product.name}
                </button>
                <Rating value={product.rating} reviews={product.reviewsCount} />
                <p className="product-card__price">{formatPrice(product.price)}</p>
                {actions && <div className="product-card__actions">{actions}</div>}
            </div>
        </article>
    )
}
