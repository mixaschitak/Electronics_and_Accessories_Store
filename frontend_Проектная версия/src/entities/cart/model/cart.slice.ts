import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { loadJSON } from '@/shared/lib'

import type { Product } from '@/entities/product'
import type { CartItem } from '@/entities/cart'

interface CartState {
    items: CartItem[]
}

const initialState: CartState = {
    items: loadJSON<CartItem[]>('amarket:cart', []),
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(state, action: PayloadAction<{ product: Product; quantity?: number }>) {
            const { product, quantity = 1 } = action.payload
            const limit = Math.max(product.stock, 1)
            const existing = state.items.find((item) => item.id === product.id)

            if (existing) {
                existing.quantity = Math.min(existing.quantity + quantity, limit)
                return
            }

            state.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl,
                stock: product.stock,
                quantity: Math.min(quantity, limit),
            })
        },
        setCartItemQuantity(state, action: PayloadAction<{ id: number; quantity: number }>) {
            const item = state.items.find((line) => line.id === action.payload.id)
            if (item) {
                item.quantity = Math.min(Math.max(1, action.payload.quantity), Math.max(item.stock, 1))
            }
        },
        removeFromCart(state, action: PayloadAction<number>) {
            state.items = state.items.filter((item) => item.id !== action.payload)
        },
        clearCart(state) {
            state.items = []
        },
    },
})

export const { addToCart, setCartItemQuantity, removeFromCart, clearCart } = cartSlice.actions
export const cartReducer = cartSlice.reducer
