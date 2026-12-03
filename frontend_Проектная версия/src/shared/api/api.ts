import type { Category, Page, Product, User } from '../../entities/product/model/types.ts'

const rawBase = (import.meta.env.VITE_API_URL as string | undefined) ?? ''
export const API_BASE = rawBase.replace(/\/+$/, '')

const localImages: Record<string, string> = {
  "Процессор Intel Core i5-14600KF": "https://upscalemedia-dz.com/wp-content/uploads/2025/09/Intel%C2%AE-Core%E2%84%A2-i5-processor-14600KF-2.jpg",
  "Процессор AMD Ryzen 7 7800X3D": "https://cdnbase.comfy.ua/media/catalog/product/1/_/1_270_25.jpg",
  "SSD Kingston KC3000 1 ТБ": "https://www.tpstech.in/cdn/shop/files/61G-aHc321L._SL1500.jpg?v=1730984186&width=1946",
  "Мышь Logitech MX Master 3S": "https://www.phongcachxanh.vn/cdn/shop/products/chu-t-khong-day-logitech-mx-master-3s-wireless-37779554468085.jpg?v=1677212102&width=1600",
}

export const imageUrl = (path?: string | null, productName?: string) => {
  if (productName && localImages[productName]) return localImages[productName]
  if (!path) return ''
  return /^https?:\/\//i.test(path) ? path : `${API_BASE}${path}`
}

export const money = (value: number) =>
  new Intl.NumberFormat('ru-RU').format(value) + ' ₽'

export const plural = (count: number, forms: [string, string, string]) => {
  const abs = Math.abs(count) % 100
  const last = abs % 10
  if (abs > 10 && abs < 20) return forms[2]
  if (last === 1) return forms[0]
  if (last >= 2 && last <= 4) return forms[1]
  return forms[2]
}

export const reviewsLabel = (count: number) =>
  `${count} ${plural(count, ['отзыв', 'отзыва', 'отзывов'])}`

export const productsLabel = (count: number) =>
  `${count} ${plural(count, ['товар', 'товара', 'товаров'])}`

const buildQuery = (params: Record<string, string | number | boolean | undefined | null>) => {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '' || value === false) continue
    query.set(key, String(value))
  }
  return query.toString()
}

export type ProductFilters = {
  search?: string
  categoryId?: number
  minPrice?: number
  maxPrice?: number
  minRating?: number
  inStock?: boolean
  sort?: string
  page?: number
  pageSize?: number
}

export async function fetchProducts(filters: ProductFilters, signal?: AbortSignal): Promise<Page<Product>> {
  const query = buildQuery(filters)
  const res = await fetch(`${API_BASE}/api/products?${query}`, { signal })
  if (!res.ok) throw new Error(`Не удалось загрузить каталог (${res.status})`)
  return res.json()
}

export async function fetchCategories(signal?: AbortSignal): Promise<{ total: number; categories: Category[] }> {
  const res = await fetch(`${API_BASE}/api/categories`, { signal })
  if (!res.ok) throw new Error(`Не удалось загрузить категории (${res.status})`)
  return res.json()
}

async function authRequest(path: string, body: unknown) {
  const res = await fetch(`${API_BASE}/api/auth/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Не удалось выполнить запрос')
  return data as { token: string; user: User }
}

export const loginRequest = (login: string, password: string) =>
  authRequest('login', { login, password })

export const registerRequest = (payload: {
  name: string
  email: string
  phone: string
  password: string
}) => authRequest('register', payload)

export async function meRequest(token: string): Promise<User | null> {
  const res = await fetch(`${API_BASE}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) return null
  return res.json()
}
