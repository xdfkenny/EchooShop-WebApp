import { defineStore } from 'pinia'
import { computed } from 'vue'

interface CartItem {
  id: string | number
  name: string
  price: number
  quantity: number
  image?: string
  category?: string
}

interface Product {
  id: string | number
  name: string
  price: number
  image?: string
  category?: string
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    cart: [
      {
        id: 1,
        name: 'Product 1',
        price: 100,
        quantity: 1,
        image: 'https://via.placeholder.com/150',
        category: 'Electronics'
      },
      {
        id: 2,
        name: 'Product 2',
        price: 200,
        quantity: 2,
        image: 'https://via.placeholder.com/150',
        category: 'Clothing'
      }
    ] as CartItem[]
  }),
  getters: {
    getCart: (state) => state.cart,
    getCartTotal: (state) => state.cart.reduce((total, item) => total + item.price * item.quantity, 0)
  },
  actions: {
    addToCart(product: Product) {
      const existingProduct = this.cart.find(item => item.id === product.id)
      if (existingProduct) {
        existingProduct.quantity++
      } else {
        this.cart.push({ ...product, quantity: 1 })
      }
    },
    removeFromCart(productId: string | number) {
      this.cart = this.cart.filter(item => item.id !== productId)
    },
    updateCartItemQuantity(productId: string | number, quantity: number) {
      const item = this.cart.find(item => item.id === productId)
      if (item) {
        item.quantity = quantity
      }
    },
    clearCart() {
      this.cart = []
    }
  }
})

// Export a composable function for easier usage
export function useCart() {
  const cartStore = useCartStore()
  
  return {
    cartItems: computed(() => cartStore.getCart),
    cartTotal: computed(() => cartStore.getCartTotal),
    addToCart: cartStore.addToCart,
    removeFromCart: cartStore.removeFromCart,
    updateCartItemQuantity: cartStore.updateCartItemQuantity,
    clearCart: cartStore.clearCart
  }
}
