import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { CartLine, Product } from '../../../entities/product/model/types.ts'

const CART_KEY = 'amarket:cart'
const FAVORITES_KEY = 'amarket:favorites'
const COMPARE_KEY = 'amarket:compare'

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

type StoreValue = {
  cart: CartLine[]
  favorites: Product[]
  compare: Product[]
  cartCount: number
  cartTotal: number
  addToCart: (product: Product, quantity?: number) => void
  setQuantity: (productId: number, quantity: number) => void
  removeFromCart: (productId: number) => void
  clearCart: () => void
  toggleFavorite: (product: Product) => void
  toggleCompare: (product: Product) => void
  clearCompare: () => void
  toast: string
  notify: (message: string) => void
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => readStored<CartLine[]>(CART_KEY, []))
  const [favorites, setFavorites] = useState<Product[]>(() => readStored<Product[]>(FAVORITES_KEY, []))
  const [compare, setCompare] = useState<Product[]>(() => readStored<Product[]>(COMPARE_KEY, []))
  const [toast, setToast] = useState('')
  const toastTimer = useRef<number | undefined>(undefined)

  useEffect(() => localStorage.setItem(CART_KEY, JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)), [favorites])
  useEffect(() => localStorage.setItem(COMPARE_KEY, JSON.stringify(compare)), [compare])

  const notify = useCallback((message: string) => {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2400)
  }, [])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id)
      if (existing) {
        return current.map((line) =>
          line.product.id === product.id
            ? { ...line, quantity: Math.min(line.quantity + quantity, Math.max(product.stock, 1)) }
            : line,
        )
      }
      return [...current, { product, quantity }]
    })
    notify('Товар добавлен в корзину')
  }, [notify])

  const setQuantity = useCallback((productId: number, quantity: number) => {
    setCart((current) =>
      current.map((line) =>
        line.product.id === productId
          ? { ...line, quantity: Math.min(Math.max(1, quantity), Math.max(line.product.stock, 1)) }
          : line,
      ),
    )
  }, [])

  const removeFromCart = useCallback((productId: number) => {
    setCart((current) => current.filter((line) => line.product.id !== productId))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleFavorite = useCallback((product: Product) => {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === product.id)
      if (exists) {
        notify('Удалено из избранного')
        return current.filter((item) => item.id !== product.id)
      }
      notify('Добавлено в избранное')
      return [...current, product]
    })
  }, [notify])

  const toggleCompare = useCallback((product: Product) => {
    setCompare((current) => {
      const exists = current.some((item) => item.id === product.id)
      if (exists) {
        notify('Удалено из сравнения')
        return current.filter((item) => item.id !== product.id)
      }
      if (current.length >= 4) {
        notify('Можно сравнить не более 4 товаров')
        return current
      }
      notify('Добавлено к сравнению')
      return [...current, product]
    })
  }, [notify])

  const clearCompare = useCallback(() => setCompare([]), [])

  const value = useMemo<StoreValue>(() => {
    const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0)
    const cartTotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0)
    return {
      cart, favorites, compare, cartCount, cartTotal,
      addToCart, setQuantity, removeFromCart, clearCart,
      toggleFavorite, toggleCompare, clearCompare, toast, notify,
    }
  }, [cart, favorites, compare, addToCart, setQuantity, removeFromCart, clearCart, toggleFavorite, toggleCompare, clearCompare, toast, notify])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore должен использоваться внутри StoreProvider')
  return context
}
