export type Ref = { id: number; name: string }

export type Product = {
  id: number
  name: string
  description: string
  price: number
  stock: number
  rating: number
  reviewsCount: number
  imageUrl: string
  categoryId: number
  category?: Ref | null
  manufacturer?: Ref | null
  color?: Ref | null
  storage?: Ref | null
  condition?: Ref | null
  material?: Ref | null
  ram?: Ref | null
  processor?: Ref | null
  screenType?: Ref | null
  releaseDate?: Ref | null
  specifications?: Record<string, string>
}

export type Category = { id: number; name: string; slug: string; count: number }

export type Page<T> = {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export type User = {
  id: number
  name: string
  email: string
  phone: string
  role: string
}

export type CartLine = { product: Product; quantity: number }
