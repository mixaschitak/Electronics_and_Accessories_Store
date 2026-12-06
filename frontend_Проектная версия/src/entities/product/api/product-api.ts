import { baseApi } from '@/shared/api'
import type { ProductFilters, ProductsPage } from '@/entities/product'

const productApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getProducts: build.query<ProductsPage, ProductFilters>({
            query: (filters) => {
                // Пустые фильтры в строку не попадают — бэкенд сам применит значения по умолчанию.
                const params = new URLSearchParams()
                Object.entries(filters).forEach(([key, value]) => {
                    if (value !== undefined && value !== '' && value !== false) {
                        params.set(key, String(value))
                    }
                })
                const query = params.toString()
                return query ? `/products?${query}` : '/products'
            },
            providesTags: ['Products'],
        }),
    }),
})

export const { useGetProductsQuery } = productApi
