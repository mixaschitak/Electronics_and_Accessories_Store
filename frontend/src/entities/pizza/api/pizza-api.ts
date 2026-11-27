import { baseApi } from "@/shared/api"
import type { Pizza } from '@/entities/pizza'

const pizzaApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getPizzas: build.query<Pizza[], void>({
            query: () => '/pizzas',
            providesTags: ['Pizzas']
        })
    })
})

export const { useGetPizzasQuery } = pizzaApi