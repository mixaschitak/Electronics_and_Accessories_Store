import { useEffect, useState } from 'react'
import type { Category } from '../../../entities/product/model/types.ts'
import { StarIcon } from '../../../shared/ui/Icons.tsx'

type Props = {
  categories: Category[]
  total: number
  activeCategory: number
  onSelectCategory: (id: number) => void
  minRating: number
  onSelectRating: (value: number) => void
  minPrice?: number
  maxPrice?: number
  onApplyPrice: (min?: number, max?: number) => void
  onReset: () => void
}

const RATINGS = [5, 4, 3, 2, 1]

export function Sidebar({
  categories, total, activeCategory, onSelectCategory,
  minRating, onSelectRating, minPrice, maxPrice, onApplyPrice, onReset,
}: Props) {
  const [priceFrom, setPriceFrom] = useState(minPrice ? String(minPrice) : '')
  const [priceTo, setPriceTo] = useState(maxPrice ? String(maxPrice) : '')

  useEffect(() => setPriceFrom(minPrice ? String(minPrice) : ''), [minPrice])
  useEffect(() => setPriceTo(maxPrice ? String(maxPrice) : ''), [maxPrice])

  const applyPrice = () => {
    const from = Number(priceFrom.replace(/\D/g, ''))
    const to = Number(priceTo.replace(/\D/g, ''))
    onApplyPrice(from || undefined, to || undefined)
  }

  const filtersActive = activeCategory !== 0 || minRating > 0 || Boolean(minPrice) || Boolean(maxPrice)

  return (
    <aside className="sidebar">
      <div className="sidebar-head">
        <h2>Фильтры</h2>
        <button type="button" className="link-button" onClick={onReset} disabled={!filtersActive}>
          Сбросить
        </button>
      </div>

      <section className="filter-section">
        <h3>Категории</h3>
        <div className="filter-list">
          <button
            type="button"
            className={`filter-pill ${activeCategory === 0 ? 'is-active' : ''}`}
            onClick={() => onSelectCategory(0)}
          >
            <span>Все товары</span>
            <span className="filter-count">{total}</span>
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`filter-pill ${activeCategory === category.id ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(activeCategory === category.id ? 0 : category.id)}
            >
              <span>{category.name}</span>
              <span className="filter-count">{category.count}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="filter-section">
        <h3>Рейтинг</h3>
        <div className="filter-list">
          {RATINGS.map((value) => (
            <button
              key={value}
              type="button"
              className={`rating-pill ${minRating === value ? 'is-active' : ''}`}
              onClick={() => onSelectRating(minRating === value ? 0 : value)}
            >
              <span className="rating-pill-stars" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <StarIcon key={index} className={index < value ? 'is-on' : ''} />
                ))}
              </span>
              <span className="rating-pill-value">{value}.0+</span>
              <span className="radio" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      <section className="filter-section">
        <h3>Диапазон цены</h3>
        <div className="price-row">
          <label className="price-field">
            <span>от</span>
            <input
              inputMode="numeric"
              value={priceFrom}
              onChange={(event) => setPriceFrom(event.target.value.replace(/\D/g, ''))}
              onBlur={applyPrice}
              onKeyDown={(event) => { if (event.key === 'Enter') applyPrice() }}
              placeholder="5 399"
              aria-label="Цена от"
            />
          </label>
          <span className="price-dash">—</span>
          <label className="price-field">
            <span>до</span>
            <input
              inputMode="numeric"
              value={priceTo}
              onChange={(event) => setPriceTo(event.target.value.replace(/\D/g, ''))}
              onBlur={applyPrice}
              onKeyDown={(event) => { if (event.key === 'Enter') applyPrice() }}
              placeholder="1 000 000"
              aria-label="Цена до"
            />
          </label>
        </div>
      </section>
    </aside>
  )
}
