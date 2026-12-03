import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchCategories, fetchProducts, productsLabel } from '../../../shared/api/api.ts'
import { useStore } from '../../../app/model/ui/store.tsx'
import type { Category, Page, Product } from '../../../entities/product/model/types.ts'
import { FilterIcon } from '../../../shared/ui/Icons.tsx'
import { CategoryBar } from '../../../widgets/product-list/ui/CategoryBar.tsx'
import { CartModal } from '../../../widgets/cart-panel/ui/cart-panel.tsx'
import { CheckoutModal } from '../../../features/checkout'
import { CompareModal } from '../../../widgets/comparison-panel/ui/CompareModal.tsx'
import { FavoritesModal } from '../../../widgets/favorites-panel/ui/favorites-panel.tsx'
import { Header } from '../../../widgets/header/ui/header.tsx'
import { Pagination } from '../../../widgets/product-list/ui/Pagination.tsx'
import { ProductCard } from '../../../widgets/product-list/ui/ProductCard.tsx'
import { ProductModal } from '../../../widgets/product-details/ui/product-details.tsx'
import { Sidebar } from '../../../widgets/catalog-sidebar/ui/catalog-sidebar.tsx'

const PAGE_SIZE = 12

const SKELETONS = Array.from({ length: PAGE_SIZE }, (_, index) => index)

export function CatalogPage() {
  const { favorites, compare, addToCart, toggleFavorite, toggleCompare } = useStore()

  const [categories, setCategories] = useState<Category[]>([])
  const [total, setTotal] = useState(0)
  const [data, setData] = useState<Page<Product> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState(0)
  const [minRating, setMinRating] = useState(0)
  const [minPrice, setMinPrice] = useState<number | undefined>(undefined)
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined)
  const [inStock, setInStock] = useState(false)
  const [page, setPage] = useState(1)

  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [favoritesOpen, setFavoritesOpen] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const catalogTop = useRef<HTMLDivElement>(null)
  const favoritesIds = new Set(favorites.map((product) => product.id))
  const compareIds = new Set(compare.map((product) => product.id))

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(searchInput.trim())
      setPage(1)
    }, 350)
    return () => window.clearTimeout(timer)
  }, [searchInput])

  useEffect(() => {
    const controller = new AbortController()
    fetchCategories(controller.signal)
      .then((result) => {
        setCategories(result.categories)
        setTotal(result.total)
      })
      .catch(() => undefined)
    return () => controller.abort()
  }, [])

  const load = useCallback((signal?: AbortSignal) => {
    setLoading(true)
    setError('')
    return fetchProducts(
      { search, categoryId, minPrice, maxPrice, minRating, inStock, page, pageSize: PAGE_SIZE },
      signal,
    )
      .then((result) => setData(result))
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === 'AbortError') return
        setError(reason instanceof Error ? reason.message : 'Не удалось загрузить каталог')
      })
      .finally(() => setLoading(false))
  }, [search, categoryId, minPrice, maxPrice, minRating, inStock, page])

  useEffect(() => {
    const controller = new AbortController()
    void load(controller.signal)
    return () => controller.abort()
  }, [load])

  const changePage = (next: number) => {
    setPage(next)
    catalogTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const resetFilters = () => {
    setCategoryId(0)
    setMinRating(0)
    setMinPrice(undefined)
    setMaxPrice(undefined)
    setInStock(false)
    setSearchInput('')
    setSearch('')
    setPage(1)
  }

  const products = data?.items ?? []
  const totalPages = data?.totalPages ?? 1
  const activeFilters =
    (categoryId ? 1 : 0) + (minRating ? 1 : 0) + (minPrice ? 1 : 0) + (maxPrice ? 1 : 0) + (inStock ? 1 : 0)

  return (
    <div className="page">
      <Header
        search={searchInput}
        onSearchChange={setSearchInput}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />
      <CategoryBar
        categories={categories}
        total={total}
        activeCategory={categoryId}
        onSelectCategory={(id) => { setCategoryId(id); setPage(1) }}
        inStock={inStock}
        onToggleInStock={(value) => { setInStock(value); setPage(1) }}
      />

      <div className="catalog" ref={catalogTop}>
        <div className="catalog-mobile-bar">
          <button
            type="button"
            className={`filters-toggle ${filtersOpen ? 'is-open' : ''}`}
            onClick={() => setFiltersOpen((value) => !value)}
          >
            <FilterIcon />
            Фильтры
            {activeFilters > 0 && <span>{activeFilters}</span>}
          </button>
          <span className="mobile-count">{productsLabel(data?.total ?? 0)}</span>
        </div>

        <div className={`sidebar-wrap ${filtersOpen ? 'is-open' : ''}`}>
          <Sidebar
            categories={categories}
            total={total}
            activeCategory={categoryId}
            onSelectCategory={(id) => { setCategoryId(id); setPage(1) }}
            minRating={minRating}
            onSelectRating={(value) => { setMinRating(value); setPage(1) }}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onApplyPrice={(from, to) => { setMinPrice(from); setMaxPrice(to); setPage(1) }}
            onReset={resetFilters}
          />
        </div>

        <main className="catalog-main">
          {search && (
            <p className="search-summary">
              Результаты поиска по запросу «{search}»
              <button type="button" onClick={() => setSearchInput('')}>Сбросить</button>
            </p>
          )}

          {error ? (
            <div className="state state-error">
              <b>Каталог недоступен</b>
              <p>{error}</p>
              <button type="button" className="primary-button" onClick={() => void load()}>Повторить</button>
            </div>
          ) : loading ? (
            <div className="product-grid" aria-busy="true">
              {SKELETONS.map((index) => (
                <div className="product-card skeleton" key={index}>
                  <div className="skeleton-media" />
                  <div className="skeleton-line" />
                  <div className="skeleton-line short" />
                  <div className="skeleton-button" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="state">
              <b>Ничего не найдено</b>
              <p>Попробуйте изменить категорию, цену или поисковый запрос.</p>
              <button type="button" className="primary-button" onClick={resetFilters}>Сбросить фильтры</button>
            </div>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={favoritesIds.has(product.id)}
                  isCompared={compareIds.has(product.id)}
                  onOpen={setSelected}
                  onAdd={addToCart}
                  onFavorite={toggleFavorite}
                  onCompare={toggleCompare}
                />
              ))}
            </div>
          )}

          {!error && !loading && products.length > 0 && (
            <Pagination page={data?.page ?? page} totalPages={totalPages} onChange={changePage} />
          )}
        </main>
      </div>

      <footer className="footer">
        <span>© 2026 А-маркет</span>
        <span>Техника и аксессуары с доставкой по России</span>
        <span>Поддержка: 8 800 000-00-00</span>
      </footer>

      <ProductModal
        product={selected}
        isFavorite={selected ? favoritesIds.has(selected.id) : false}
        isCompared={selected ? compareIds.has(selected.id) : false}
        onClose={() => setSelected(null)}
        onAdd={addToCart}
        onFavorite={toggleFavorite}
        onCompare={toggleCompare}
      />
      <CartModal
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true) }}
      />
      <FavoritesModal open={favoritesOpen} onClose={() => setFavoritesOpen(false)} />
      <CompareModal open={compareOpen} onClose={() => setCompareOpen(false)} />
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  )
}
