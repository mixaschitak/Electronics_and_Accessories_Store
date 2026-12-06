import { useEffect, useState } from 'react'

import type { Category } from '@/entities/category'

import './catalog-sidebar.css'

interface CatalogSidebarProps {
    categories: Category[]
    total: number
    activeCategory?: number
    onSelectCategory: (id?: number) => void
    minRating: number
    onSelectRating: (value: number) => void
    minPrice?: number
    maxPrice?: number
    onApplyPrice: (min?: number, max?: number) => void
    onReset: () => void
}

const RATINGS = [5, 4, 3, 2, 1]

export function CatalogSidebar({
    categories,
    total,
    activeCategory,
    onSelectCategory,
    minRating,
    onSelectRating,
    minPrice,
    maxPrice,
    onApplyPrice,
    onReset,
}: CatalogSidebarProps) {
    const [priceFrom, setPriceFrom] = useState(minPrice ? String(minPrice) : '')
    const [priceTo, setPriceTo] = useState(maxPrice ? String(maxPrice) : '')

    // Если фильтры сбросили снаружи — приводим поля к тому же состоянию.
    useEffect(() => setPriceFrom(minPrice ? String(minPrice) : ''), [minPrice])
    useEffect(() => setPriceTo(maxPrice ? String(maxPrice) : ''), [maxPrice])

    const applyPrice = () => {
        const from = Number(priceFrom.replace(/\D/g, ''))
        const to = Number(priceTo.replace(/\D/g, ''))
        onApplyPrice(from || undefined, to || undefined)
    }

    const filtersActive =
        activeCategory !== undefined || minRating > 0 || Boolean(minPrice) || Boolean(maxPrice)

    return (
        <aside className="catalog-sidebar">
            <div className="catalog-sidebar__head">
                <h2>Фильтры</h2>
                <button type="button" className="catalog-sidebar__reset" onClick={onReset} disabled={!filtersActive}>
                    Сбросить
                </button>
            </div>

            <section className="catalog-sidebar__section">
                <h3>Категории</h3>
                <div className="catalog-sidebar__list">
                    <button
                        type="button"
                        className={`catalog-sidebar__pill ${activeCategory === undefined ? 'catalog-sidebar__pill--active' : ''}`}
                        onClick={() => onSelectCategory(undefined)}
                    >
                        <span>Все товары</span>
                        <span className="catalog-sidebar__count">{total}</span>
                    </button>
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            type="button"
                            className={`catalog-sidebar__pill ${activeCategory === category.id ? 'catalog-sidebar__pill--active' : ''}`}
                            onClick={() => onSelectCategory(activeCategory === category.id ? undefined : category.id)}
                        >
                            <span>{category.name}</span>
                            <span className="catalog-sidebar__count">{category.count}</span>
                        </button>
                    ))}
                </div>
            </section>

            <section className="catalog-sidebar__section">
                <h3>Рейтинг</h3>
                <div className="catalog-sidebar__list">
                    {RATINGS.map((value) => (
                        <button
                            key={value}
                            type="button"
                            className={`catalog-sidebar__rating ${minRating === value ? 'catalog-sidebar__rating--active' : ''}`}
                            onClick={() => onSelectRating(minRating === value ? 0 : value)}
                        >
                            <span className="catalog-sidebar__stars" aria-hidden="true">
                                {'★'.repeat(value)}
                                <i>{'★'.repeat(5 - value)}</i>
                            </span>
                            <span>{value}.0+</span>
                        </button>
                    ))}
                </div>
            </section>

            <section className="catalog-sidebar__section">
                <h3>Диапазон цены</h3>
                <div className="catalog-sidebar__price">
                    <label>
                        <span>от</span>
                        <input
                            inputMode="numeric"
                            value={priceFrom}
                            onChange={(event) => setPriceFrom(event.target.value.replace(/\D/g, ''))}
                            onBlur={applyPrice}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') applyPrice()
                            }}
                            placeholder="5 399"
                            aria-label="Цена от"
                        />
                    </label>
                    <span className="catalog-sidebar__dash">—</span>
                    <label>
                        <span>до</span>
                        <input
                            inputMode="numeric"
                            value={priceTo}
                            onChange={(event) => setPriceTo(event.target.value.replace(/\D/g, ''))}
                            onBlur={applyPrice}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') applyPrice()
                            }}
                            placeholder="1 000 000"
                            aria-label="Цена до"
                        />
                    </label>
                </div>
            </section>
        </aside>
    )
}
