export interface Product {
    id: number | string
    name: string
    description: string
    price: number
    currency: string
    category: string
    image?: string
}

export interface CartItem extends Product {
    quantity: number
}
