import type { Category } from '@/entities/category'

import './category-chips.css'

interface CategoryChipsProps {
    categories: Category[]
    total: number
    selectedId?: number
    onSelect: (categoryId?: number) => void
    inStock: boolean
    onToggleInStock: (value: boolean) => void
}

// Верхняя строка категорий и переключатель «Есть в наличии».
export function CategoryChips({
    categories,
    total,
    selectedId,
    onSelect,
    inStock,
    onToggleInStock,
}: CategoryChipsProps) {
    return (
        <div className="category-chips">
            <div className="category-chips__list" role="group" aria-label="Фильтр по категориям">
                <button
                    type="button"
                    className={`category-chips__chip ${selectedId === undefined ? 'category-chips__chip--active' : ''}`}
                    aria-pressed={selectedId === undefined}
                    onClick={() => onSelect(undefined)}
                >
                    Все товары <span>{total}</span>
                </button>
                {categories.map((category) => (
                    <button
                        key={category.id}
                        type="button"
                        className={`category-chips__chip ${selectedId === category.id ? 'category-chips__chip--active' : ''}`}
                        aria-pressed={selectedId === category.id}
                        onClick={() => onSelect(category.id)}
                    >
                        {category.name} <span>{category.count}</span>
                    </button>
                ))}
            </div>

            <label className="category-chips__stock">
                <span>Есть в наличии</span>
                <input
                    type="checkbox"
                    checked={inStock}
                    onChange={(event) => onToggleInStock(event.target.checked)}
                />
                <span className="category-chips__switch" aria-hidden="true">
                    <span />
                </span>
            </label>
        </div>
    )
}
