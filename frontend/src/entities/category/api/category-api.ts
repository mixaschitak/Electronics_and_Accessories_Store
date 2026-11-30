import { baseApi } from "@/shared/api"
import type { Category } from "@/entities/category"

const categoryApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getCategories: build.query<Category[], void>({
            query: () => '/categories',
            providesTags: ['Categories']
        })
    })
})

export const { useGetCategoriesQuery } = categoryApi