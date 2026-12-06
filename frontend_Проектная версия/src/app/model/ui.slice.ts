import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// Всплывающие панели и тосты — общий UI-стейт приложения.
export type Panel = 'cart' | 'favorites' | 'compare'

interface UiState {
    panel: Panel | null
    search: string
    toast: string
    toastId: number
}

const initialState: UiState = {
    panel: null,
    search: '',
    toast: '',
    toastId: 0,
}

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        openPanel(state, action: PayloadAction<Panel>) {
            state.panel = action.payload
        },
        closePanel(state) {
            state.panel = null
        },
        setSearch(state, action: PayloadAction<string>) {
            state.search = action.payload
        },
        showToast(state, action: PayloadAction<string>) {
            state.toast = action.payload
            state.toastId += 1
        },
        hideToast(state) {
            state.toast = ''
        },
    },
})

export const { openPanel, closePanel, setSearch, showToast, hideToast } = uiSlice.actions
export const uiReducer = uiSlice.reducer
