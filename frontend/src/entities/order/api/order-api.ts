import { baseApi } from '@/shared/api'
import type { CheckoutDto, Order } from '../model/order-types'

const orderApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    checkout: build.mutation<Order, CheckoutDto>({
      query: (body) => ({ url: '/cart/checkout', method: 'POST', body }),
      invalidatesTags: ['Cart', 'Orders'],
    }),
    getOrderById: build.query<Order, number>({
      query: (id) => `/orders/${id}`,
      providesTags: ['Orders'],
    }),
  }),
})

export const { useCheckoutMutation, useLazyGetOrderByIdQuery } = orderApi
