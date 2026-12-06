export interface Category {
    id: number
    name: string
    slug: string
    count: number
}

export interface CategoriesResponse {
    total: number
    categories: Category[]
}
