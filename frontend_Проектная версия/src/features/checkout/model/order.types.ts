export type PaymentMethod = 'card' | 'cash'

export interface OrderItem {
    name: string
    price: number
    quantity: number
}

export interface Order {
    id: number
    createdAt: string
    name: string
    phone: string
    email: string
    address: string
    payment: PaymentMethod
    items: OrderItem[]
    totalPrice: number
}
