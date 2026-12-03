import type { Category } from '../../../entities/product/model/types.ts'

type Props = {
  categories: Category[]
  total: number
  activeCategory: number
  onSelectCategory: (id: number) => void
  inStock: boolean
  onToggleInStock: (value: boolean) => void
}

export function CategoryBar({ categories, total, activeCategory, onSelectCategory, inStock, onToggleInStock }: Props) {
  return (
    <nav className="category-bar" aria-label="Категории товаров">
      <div className="category-bar-inner">
        <div className="category-tabs">
          <button
            type="button"
            className={`category-tab ${activeCategory === 0 ? 'is-active' : ''}`}
            onClick={() => onSelectCategory(0)}
          >
            Все товары
            <span>{total}</span>
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`category-tab ${activeCategory === category.id ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(category.id)}
            >
              {category.name}
              <span>{category.count}</span>
            </button>
          ))}
        </div>

        <label className="stock-switch">
          <span>Есть в наличии</span>
          <input
            type="checkbox"
            checked={inStock}
            onChange={(event) => onToggleInStock(event.target.checked)}
          />
          <span className="switch" aria-hidden="true"><span /></span>
        </label>
      </div>
    </nav>
  )
}
