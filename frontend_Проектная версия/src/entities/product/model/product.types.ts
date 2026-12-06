export interface Ref {
    id: number
    name: string
}

export interface Product {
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

export interface ProductsPage {
    items: Product[]
    total: number
    page: number
    pageSize: number
    totalPages: number
}

export interface ProductFilters {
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
