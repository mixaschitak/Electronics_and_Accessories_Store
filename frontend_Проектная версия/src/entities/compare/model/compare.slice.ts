import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { loadJSON } from '@/shared/lib'

import type { Product } from '@/entities/product'

interface CompareState {
    items: Product[]
}

const MAX_COMPARE = 4

const initialState: CompareState = {
    items: loadJSON<Product[]>('amarket:compare', []),
}

const compareSlice = createSlice({
    name: 'compare',
    initialState,
    reducers: {
        toggleCompare(state, action: PayloadAction<Product>) {
            const index = state.items.findIndex((item) => item.id === action.payload.id)

            if (index >= 0) {
                state.items.splice(index, 1)
                return
            }

            // Больше четырёх товаров сравнивать неудобно — ограничиваем список.
            if (state.items.length >= MAX_COMPARE) return
            state.items.push(action.payload)
        },
        clearCompare(state) {
            state.items = []
        },
    },
})

export const { toggleCompare, clearCompare } = compareSlice.actions
export const compareReducer = compareSlice.reducer
