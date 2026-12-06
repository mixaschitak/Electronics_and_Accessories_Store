import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { loadJSON } from '@/shared/lib'

import type { Product } from '@/entities/product'

interface FavoriteState {
    items: Product[]
}

const initialState: FavoriteState = {
    items: loadJSON<Product[]>('amarket:favorites', []),
}

const favoriteSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        toggleFavorite(state, action: PayloadAction<Product>) {
            const index = state.items.findIndex((item) => item.id === action.payload.id)
            if (index >= 0) {
                state.items.splice(index, 1)
            } else {
                state.items.push(action.payload)
            }
        },
    },
})

export const { toggleFavorite } = favoriteSlice.actions
export const favoriteReducer = favoriteSlice.reducer
