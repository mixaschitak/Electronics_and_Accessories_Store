import { combineReducers, configureStore } from '@reduxjs/toolkit'

import { baseApi } from '@/shared/api'
import { saveJSON } from '@/shared/lib'

import { cartReducer } from '@/entities/cart'
import { compareReducer } from '@/entities/compare'
import { favoriteReducer } from '@/entities/favorite'
import { authReducer } from '@/entities/user'

import { uiReducer } from './ui.slice'

const rootReducer = combineReducers({
    [baseApi.reducerPath]: baseApi.reducer,
    auth: authReducer,
    cart: cartReducer,
    favorites: favoriteReducer,
    compare: compareReducer,
    ui: uiReducer,
})

export const store = configureStore({
    reducer: rootReducer,
    // middleware baseApi обязателен: он выполняет запросы и обновляет кэш
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
})

// Корзина, избранное и сравнение хранятся локально — сохраняем их после любого действия.
store.subscribe(() => {
    const state = store.getState()
    saveJSON('amarket:cart', state.cart.items)
    saveJSON('amarket:favorites', state.favorites.items)
    saveJSON('amarket:compare', state.compare.items)
})

declare global {
    // Тип состояния вычисляется из rootReducer — новые слайсы подхватятся сами.
    interface RootState extends ReturnType<typeof rootReducer> {}
    type AppDispatch = typeof store.dispatch
}
