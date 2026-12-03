import { imageUrl, money } from '../../../shared/api/api.ts'
import type { Product } from '../../../entities/product/model/types.ts'
import { BoxIcon, CartIcon, CompareIcon, HeartIcon } from '../../../shared/ui/Icons.tsx'
import { Stars } from '../../../shared/ui/Rating.tsx'

type Props = {
  product: Product
  isFavorite: boolean
  isCompared: boolean
  onOpen: (product: Product) => void
  onAdd: (product: Product) => void
  onFavorite: (product: Product) => void
  onCompare: (product: Product) => void
}

export function ProductCard({ product, isFavorite, isCompared, onOpen, onAdd, onFavorite, onCompare }: Props) {
  const available = product.stock > 0

  return (
    <article className="product-card">
      <div className="product-media" onClick={() => onOpen(product)}>
        {product.imageUrl ? (
          <img src={imageUrl(product.imageUrl, product.name)} alt={product.name} loading="lazy" />
        ) : (
          <BoxIcon className="product-placeholder" />
        )}
        <div className="card-tools">
          <button
            type="button"
            className={`card-tool ${isFavorite ? 'is-active' : ''}`}
            onClick={(event) => { event.stopPropagation(); onFavorite(product) }}
            aria-label="Добавить в избранное"
            title="В избранное"
          >
            <HeartIcon filled={isFavorite} />
          </button>
          <button
            type="button"
            className={`card-tool ${isCompared ? 'is-active' : ''}`}
            onClick={(event) => { event.stopPropagation(); onCompare(product) }}
            aria-label="Добавить к сравнению"
            title="Сравнить"
          >
            <CompareIcon />
          </button>
        </div>
        {!available && <span className="card-badge">Нет в наличии</span>}
      </div>

      <div className="product-body">
        <p className="product-brand">{product.manufacturer?.name ?? 'А-маркет'}</p>
        <button type="button" className="product-title" onClick={() => onOpen(product)}>
          {product.name}
        </button>
        <Stars value={product.rating} reviews={product.reviewsCount} />
        <p className="product-price">{money(product.price)}</p>
        <button
          type="button"
          className={`add-button ${available ? '' : 'is-disabled'}`}
          disabled={!available}
          onClick={() => onAdd(product)}
        >
          <CartIcon />
          <span>{available ? 'В корзину' : 'Нет в наличии'}</span>
        </button>
      </div>
    </article>
  )
}
