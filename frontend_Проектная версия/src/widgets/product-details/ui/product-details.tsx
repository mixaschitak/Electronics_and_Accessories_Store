import { useEffect, useState } from 'react'
import { imageUrl, money } from '../../../shared/api/api.ts'
import type { Product } from '../../../entities/product/model/types.ts'
import { BoxIcon, CartIcon, CompareIcon, HeartIcon, MinusIcon, PlusIcon } from '../../../shared/ui/Icons.tsx'
import { Modal } from '../../../shared/ui/Modal.tsx'
import { Stars } from '../../../shared/ui/Rating.tsx'

type Props = {
  product: Product | null
  isFavorite: boolean
  isCompared: boolean
  onClose: () => void
  onAdd: (product: Product, quantity: number) => void
  onFavorite: (product: Product) => void
  onCompare: (product: Product) => void
}

type Tab = 'description' | 'specs' | 'reviews'

const TABS: { id: Tab; label: string }[] = [
  { id: 'description', label: 'Описание' },
  { id: 'specs', label: 'Характеристики' },
  { id: 'reviews', label: 'Отзывы' },
]

export function ProductModal({ product, isFavorite, isCompared, onClose, onAdd, onFavorite, onCompare }: Props) {
  const [quantity, setQuantity] = useState(1)
  const [tab, setTab] = useState<Tab>('description')

  useEffect(() => {
    setQuantity(1)
    setTab('description')
  }, [product?.id])

  if (!product) return null

  const maxQuantity = Math.max(product.stock, 1)
  const available = product.stock > 0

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

  const allSpecs = Array.from(new Map(specs).entries()).filter(
    ([, value]) => Boolean(value && value.trim() && value !== '—' && value !== '-'),
  )

  return (
    <Modal open={Boolean(product)} onClose={onClose} className="modal-product" label={product.name}>
      <div className="product-modal">
        <div className="product-modal-media">
          {imageUrl(product.imageUrl, product.name) ? (
            <img src={imageUrl(product.imageUrl, product.name)} alt={product.name} />
          ) : (
            <BoxIcon className="product-placeholder" />
          )}
        </div>

        <div className="product-modal-info">
          <p className="eyebrow">{product.category?.name ?? 'Каталог'}</p>
          <h2>{product.name}</h2>
          <Stars value={product.rating} reviews={product.reviewsCount} />
          <p className="product-modal-price">{money(product.price)}</p>
          <p className={`stock-note ${available ? '' : 'is-out'}`}>
            {available ? `В наличии: ${product.stock} шт.` : 'Товара нет в наличии'}
          </p>

          <div className="buy-row">
            <div className="stepper">
              <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Меньше">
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
            <button
              type="button"
              className="buy-button"
              disabled={!available}
              onClick={() => { onAdd(product, quantity); onClose() }}
            >
              <CartIcon />
              В корзину
            </button>
          </div>

          <div className="secondary-row">
            <button
              type="button"
              className={`ghost-button ${isFavorite ? 'is-active' : ''}`}
              onClick={() => onFavorite(product)}
            >
              <HeartIcon filled={isFavorite} />
              {isFavorite ? 'В избранном' : 'В избранное'}
            </button>
            <button
              type="button"
              className={`ghost-button ${isCompared ? 'is-active' : ''}`}
              onClick={() => onCompare(product)}
            >
              <CompareIcon />
              {isCompared ? 'В сравнении' : 'Добавить к сравнению'}
            </button>
          </div>

          <div className="tabs" role="tablist">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={`tab ${tab === item.id ? 'is-active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="tab-body">
            {tab === 'description' && <p>{product.description}</p>}
            {tab === 'specs' && (
              <dl className="spec-list">
                {allSpecs.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {tab === 'reviews' && (
              <div className="reviews">
                <div className="review-summary">
                  <b>{product.rating.toFixed(1)}</b>
                  <Stars value={product.rating} showValue={false} reviews={product.reviewsCount} />
                </div>
                <p className="review-text">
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
