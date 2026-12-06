import { baseApi } from '@/shared/api'
import type { CategoriesResponse } from '@/entities/category'

const categoryApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getCategories: build.query<CategoriesResponse, void>({
            query: () => '/categories',
            providesTags: ['Categories'],
        }),
    }),
})

export const { useGetCategoriesQuery } = categoryApi
