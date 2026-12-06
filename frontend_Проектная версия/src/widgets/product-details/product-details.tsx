import { useEffect, useState } from 'react'

import type { Product } from '@/entities/product'

import { AddToCartButton } from '@/features/add-to-cart'
import { CompareButton } from '@/features/compare-button'
import { FavoriteButton } from '@/features/favorite-button'

import { formatPrice } from '@/shared/lib'
import { Modal, Rating } from '@/shared/ui'
import { MinusIcon, PlusIcon } from '@/shared/ui/icons'

import './product-details.css'

interface ProductDetailsProps {
    product: Product | null
    onClose: () => void
}

type Tab = 'description' | 'specs' | 'reviews'

const TABS: { id: Tab; label: string }[] = [
    { id: 'description', label: 'Описание' },
    { id: 'specs', label: 'Характеристики' },
    { id: 'reviews', label: 'Отзывы' },
]

export function ProductDetails({ product, onClose }: ProductDetailsProps) {
    const [quantity, setQuantity] = useState(1)
    const [tab, setTab] = useState<Tab>('description')
    const [failed, setFailed] = useState(false)

    // При открытии нового товара сбрасываем количество, вкладку и ошибку картинки.
    useEffect(() => {
        setQuantity(1)
        setTab('description')
        setFailed(false)
    }, [product?.id])

    if (!product) return null

    const maxQuantity = Math.max(product.stock, 1)
    const available = product.stock > 0
    const showImage = Boolean(product.imageUrl) && !failed

    const specs: [string, string | undefined][] = [
        ['Производитель', product.manufacturer?.name],
        ['Категория', product.category?.name],
        ['Цвет', product.color?.name],
        ['Память', product.storage?.name],
        ['Оперативная память', product.ram?.name],
        ['Процессор', product.processor?.name],
        ['Экран', product.screenType?.name],
        ['Материал', product.material?.name],
        ['Состояние', product.condition?.name],
        ['Год выпуска', product.releaseDate?.name],
        ...Object.entries(product.specifications ?? {}),
        ['Наличие', available ? `${product.stock} шт.` : 'Нет в наличии'],
    ]

    // Убираем пустые строки и повторы одинаковых характеристик.
    const allSpecs = Array.from(new Map(specs).entries()).filter(([, value]) =>
        Boolean(value && value.trim() && value !== '—' && value !== '-'),
    )

    return (
        <Modal title={product.name} onClose={onClose} wide>
            <div className="product-details">
                <div className="product-details__media">
                    {showImage ? (
                        <img src={product.imageUrl} alt={product.name} onError={() => setFailed(true)} />
                    ) : (
                        <span className="product-details__placeholder" aria-hidden="true">
                            📦
                        </span>
                    )}
                </div>

                <div className="product-details__info">
                    <p className="product-details__eyebrow">{product.category?.name ?? 'Каталог'}</p>
                    <Rating value={product.rating} reviews={product.reviewsCount} />
                    <p className="product-details__price">{formatPrice(product.price)}</p>
                    <p className={`product-details__stock ${available ? '' : 'product-details__stock--out'}`}>
                        {available ? `В наличии: ${product.stock} шт.` : 'Товара нет в наличии'}
                    </p>

                    <div className="product-details__buy-row">
                        <div className="product-details__stepper">
                            <button
                                type="button"
                                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                                aria-label="Меньше"
                            >
                                <MinusIcon />
                            </button>
                            <span>{quantity}</span>
                            <button
                                type="button"
                                onClick={() => setQuantity((value) => Math.min(maxQuantity, value + 1))}
                                aria-label="Больше"
                            >
                                <PlusIcon />
                            </button>
                        </div>
                        <AddToCartButton
                            product={product}
                            quantity={quantity}
                            className="product-details__buy"
                            onAdded={onClose}
                        />
                    </div>

                    <div className="product-details__secondary">
                        <FavoriteButton product={product} withLabel />
                        <CompareButton product={product} withLabel />
                    </div>

                    <div className="product-details__tabs" role="tablist">
                        {TABS.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={tab === item.id}
                                className={`product-details__tab ${tab === item.id ? 'product-details__tab--active' : ''}`}
                                onClick={() => setTab(item.id)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <div className="product-details__tab-body">
                        {tab === 'description' && <p>{product.description}</p>}

                        {tab === 'specs' && (
                            <dl className="product-details__specs">
                                {allSpecs.map(([label, value]) => (
                                    <div key={label}>
                                        <dt>{label}</dt>
                                        <dd>{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}

                        {tab === 'reviews' && (
                            <div className="product-details__reviews">
                                <div className="product-details__review-mark">
                                    <b>{product.rating.toFixed(1)}</b>
                                    <Rating value={product.rating} reviews={product.reviewsCount} showValue={false} />
                                </div>
                                <p>
                                    {product.reviewsCount > 0
                                        ? `Средняя оценка рассчитана на основе ${product.reviewsCount} отзывов покупателей.`
                                        : 'Пока нет отзывов об этом товаре.'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Modal>
    )
}
