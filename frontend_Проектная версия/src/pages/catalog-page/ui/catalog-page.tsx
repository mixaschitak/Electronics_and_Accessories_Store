import { useEffect, useRef, useState } from 'react'

import { useGetCategoriesQuery } from '@/entities/category'
import { useGetProductsQuery, type Product } from '@/entities/product'

import { setSearch } from '@/app/model'
import { getErrorMessage, productsLabel, useAppDispatch, useAppSelector } from '@/shared/lib'
import { Button, Spinner } from '@/shared/ui'
import { FilterIcon } from '@/shared/ui/icons'

import { CatalogSidebar } from '@/widgets/catalog-sidebar'
import { Pagination } from '@/widgets/pagination'
import { ProductDetails } from '@/widgets/product-details'
import { ProductList } from '@/widgets/product-list'

import { CategoryChips } from './category-chips'

import './catalog-page.css'

const PAGE_SIZE = 12

export function CatalogPage() {
    const dispatch = useAppDispatch()

    const search = useAppSelector((state) => state.ui.search)
    const [query, setQuery] = useState(search.trim())

    const [categoryId, setCategoryId] = useState<number | undefined>(undefined)
    const [minRating, setMinRating] = useState(0)
    const [minPrice, setMinPrice] = useState<number | undefined>(undefined)
    const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined)
    const [inStock, setInStock] = useState(false)
    const [page, setPage] = useState(1)

    const [filtersOpen, setFiltersOpen] = useState(false)
    const [selected, setSelected] = useState<Product | null>(null)

    const catalogTop = useRef<HTMLDivElement>(null)

    // Поле поиска в шапке обновляется на каждый символ,
    // а запрос отправляем с задержкой — чтобы не дёргать сервер зря.
    useEffect(() => {
        const timer = window.setTimeout(() => {
            setQuery(search.trim())
            setPage(1)
        }, 350)
        return () => window.clearTimeout(timer)
    }, [search])

    const { data: categoriesData } = useGetCategoriesQuery()
    const { data, isLoading, isError, error, refetch } = useGetProductsQuery({
        search: query || undefined,
        categoryId,
        minPrice,
        maxPrice,
        minRating: minRating || undefined,
        inStock,
        page,
        pageSize: PAGE_SIZE,
    })

    const categories = categoriesData?.categories ?? []
    const products = data?.items ?? []
    const totalPages = data?.totalPages ?? 1

    const selectCategory = (id?: number) => {
        setCategoryId(id)
        setPage(1)
    }

    const selectRating = (value: number) => {
        setMinRating(value)
        setPage(1)
    }

    const applyPrice = (from?: number, to?: number) => {
        setMinPrice(from)
        setMaxPrice(to)
        setPage(1)
    }

    const toggleStock = (value: boolean) => {
        setInStock(value)
        setPage(1)
    }

    const resetFilters = () => {
        setCategoryId(undefined)
        setMinRating(0)
        setMinPrice(undefined)
        setMaxPrice(undefined)
        setInStock(false)
        dispatch(setSearch(''))
        setQuery('')
        setPage(1)
    }

    const changePage = (next: number) => {
        setPage(next)
        catalogTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const activeFilters =
        (categoryId !== undefined ? 1 : 0) +
        (minRating ? 1 : 0) +
        (minPrice ? 1 : 0) +
        (maxPrice ? 1 : 0) +
        (inStock ? 1 : 0)

    return (
        <div className="catalog-page" ref={catalogTop}>
            <CategoryChips
                categories={categories}
                total={categoriesData?.total ?? 0}
                selectedId={categoryId}
                onSelect={selectCategory}
                inStock={inStock}
                onToggleInStock={toggleStock}
            />

            <div className="catalog-page__layout">
                <div className={`catalog-page__sidebar ${filtersOpen ? 'catalog-page__sidebar--open' : ''}`}>
                    <CatalogSidebar
                        categories={categories}
                        total={categoriesData?.total ?? 0}
                        activeCategory={categoryId}
                        onSelectCategory={selectCategory}
                        minRating={minRating}
                        onSelectRating={selectRating}
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        onApplyPrice={applyPrice}
                        onReset={resetFilters}
                    />
                </div>

                <section className="catalog-page__main">
                    <div className="catalog-page__mobile-bar">
                        <button
                            type="button"
                            className={`catalog-page__filters ${filtersOpen ? 'catalog-page__filters--open' : ''}`}
                            onClick={() => setFiltersOpen((value) => !value)}
                        >
                            <FilterIcon />
                            Фильтры
                            {activeFilters > 0 && <span>{activeFilters}</span>}
                        </button>
                        <span>{productsLabel(data?.total ?? 0)}</span>
                    </div>

                    {query && (
                        <p className="catalog-page__search">
                            Результаты поиска по запросу «{query}»
                            <button type="button" onClick={resetFilters}>
                                Сбросить
                            </button>
                        </p>
                    )}

                    {isError ? (
                        <div className="catalog-page__state catalog-page__state--error">
                            <b>Каталог недоступен</b>
                            <p>{getErrorMessage(error)}</p>
                            <Button variant="ghost" onClick={() => void refetch()}>
                                Повторить
                            </Button>
                        </div>
                    ) : isLoading ? (
                        <Spinner />
                    ) : products.length === 0 ? (
                        <div className="catalog-page__state">
                            <b>Ничего не найдено</b>
                            <p>Попробуйте изменить категорию, цену или поисковый запрос.</p>
                            <Button variant="ghost" onClick={resetFilters}>
                                Сбросить фильтры
                            </Button>
                        </div>
                    ) : (
                        <>
                            <ProductList products={products} onOpen={setSelected} />
                            <Pagination page={data?.page ?? page} totalPages={totalPages} onChange={changePage} />
                        </>
                    )}
                </section>
            </div>

            <ProductDetails product={selected} onClose={() => setSelected(null)} />
        </div>
    )
}
