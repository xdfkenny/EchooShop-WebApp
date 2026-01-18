import type { Ref } from 'vue'

export interface Product {
    id: number | string
    name: string
    description: string
    price: number
    currency: string
    image?: string
}

export interface CartItem extends Product {
    quantity: number
}

interface CartState {
    items: CartItem[]
}

export const useCart = () => {
    const cartState = useState<CartState>('cart', () => ({
        items: []
    }))

    const cartItems = computed(() => cartState.value.items)

    const cartCount = computed(() =>
        cartState.value.items.reduce((sum, item) => sum + item.quantity, 0)
    )

    const cartTotal = computed(() =>
        cartState.value.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    )

    const addToCart = (product: Product) => {
        const existingItem = cartState.value.items.find(item => item.id === product.id)

        if (existingItem) {
            existingItem.quantity++
        } else {
            cartState.value.items.push({
                ...product,
                quantity: 1
            })
        }
    }

    const removeFromCart = (productId: number | string) => {
        const index = cartState.value.items.findIndex(item => item.id === productId)
        if (index > -1) {
            cartState.value.items.splice(index, 1)
        }
    }

    const updateQuantity = (productId: number | string, quantity: number) => {
        const item = cartState.value.items.find(item => item.id === productId)
        if (item) {
            if (quantity <= 0) {
                removeFromCart(productId)
            } else {
                item.quantity = quantity
            }
        }
    }

    const clearCart = () => {
        cartState.value.items = []
    }

    return {
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart
    }
}
