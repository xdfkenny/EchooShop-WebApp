import { defineStore } from 'pinia'
import type { Product, CartItem } from '~/types'

type id = number | string

export const useCartStore = defineStore('cart', {
    state: () => ({
        items: [] as CartItem[]
    }),
    getters: {
        count: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
        total: (state) => state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    },
    actions: {
        addToCart(product: Product, quantity = 1) {
            const existingItem = this.items.find(item => item.id === product.id)
            if (existingItem) {
                existingItem.quantity += quantity
            } else {
                this.items.push({
                    ...product,
                    quantity
                })
            }
        },
        removeFromCart(productId: id) {
            const index = this.items.findIndex(item => item.id === productId)
            if (index > -1) {
                this.items.splice(index, 1)
            }
        },
        updateQuantity(productId: id, quantity: number) {
            const item = this.items.find(item => item.id === productId)
            if (item) {
                if (quantity <= 0) {
                    this.removeFromCart(productId)
                } else {
                    item.quantity = quantity
                }
            }
        },
        clearCart() {
            this.items = []
        }
    }
})
