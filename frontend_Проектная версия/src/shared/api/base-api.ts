import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { getAuthToken } from '@/shared/lib'

// Единая точка входа в API. Vite проксирует /api на бэкенд (порт 5000).
export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: '/api',
        prepareHeaders: (headers) => {
            const token = getAuthToken()
            if (token) {
                headers.set('Authorization', `Bearer ${token}`)
            }
            return headers
        },
    }),
    tagTypes: ['Products', 'Categories', 'User'],
    endpoints: () => ({}),
})
