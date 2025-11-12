import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    cart: [
      {
        id: 1,
        name: 'Product 1',
        price: 100,
        quantity: 1,
        image: 'https://via.placeholder.com/150'
      },
      {
        id: 2,
        name: 'Product 2',
        price: 200,
        quantity: 2,
        image: 'https://via.placeholder.com/150'
      }
    ]
  }),
  getters: {
    getCart: (state) => state.cart,
    getCartTotal: (state) => state.cart.reduce((total, item) => total + item.price * item.quantity, 0)
  },
  actions: {
    addToCart(product) {
      const existingProduct = this.cart.find(item => item.id === product.id)
      if (existingProduct) {
        existingProduct.quantity++
      } else {
        this.cart.push({ ...product, quantity: 1 })
      }
    },
    removeFromCart(productId) {
      this.cart = this.cart.filter(item => item.id !== productId)
    }
  }
})
