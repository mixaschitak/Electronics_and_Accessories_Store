import { baseApi } from '@/shared/api'
import type { ProductFilters, ProductsPage } from '@/entities/product'

const productApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getProducts: build.query<ProductsPage, ProductFilters>({
            query: (filters) => {
                const params: string[] = []

                if (filters.search) params.push(`search=${encodeURIComponent(filters.search)}`)
                if (filters.categoryId !== undefined) params.push(`categoryId=${filters.categoryId}`)
                if (filters.minPrice !== undefined) params.push(`minPrice=${filters.minPrice}`)
                if (filters.maxPrice !== undefined) params.push(`maxPrice=${filters.maxPrice}`)
                if (filters.minRating !== undefined) params.push(`minRating=${filters.minRating}`)
                if (filters.inStock) params.push('inStock=true')
                if (filters.sort) params.push(`sort=${filters.sort}`)
                if (filters.page !== undefined) params.push(`page=${filters.page}`)
                if (filters.pageSize !== undefined) params.push(`pageSize=${filters.pageSize}`)

                return params.length > 0 ? `/products?${params.join('&')}` : '/products'
            },
            providesTags: ['Products'],
        }),
    }),
})

export const { useGetProductsQuery } = productApi
