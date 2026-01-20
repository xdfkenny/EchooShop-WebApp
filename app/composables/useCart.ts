import { storeToRefs } from 'pinia'
import { useCartStore } from '~/stores/cart'
import type { Product, CartItem } from '~/types'

export const useCart = () => {
    const store = useCartStore()
    const { items: cartItems, count: cartCount, total: cartTotal } = storeToRefs(store)

    return {
        cartItems,
        cartCount,
        cartTotal,
        addToCart: store.addToCart,
        removeFromCart: store.removeFromCart,
        updateQuantity: store.updateQuantity,
        clearCart: store.clearCart
    }
}
