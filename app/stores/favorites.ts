import { defineStore } from 'pinia'
import type { Product } from '~/types'

export const useFavoritesStore = defineStore('favorites', {
    state: () => ({
        items: [] as Product[]
    }),
    getters: {
        isFavorite: (state) => (productId: number | string) => {
            return state.items.some(p => p.id === productId)
        }
    },
    actions: {
        addToFavorites(product: Product) {
            if (!this.items.find(p => p.id === product.id)) {
                this.items.push(product)
            }
        },
        removeFromFavorites(productId: number | string) {
            this.items = this.items.filter(p => p.id !== productId)
        },
        toggleFavorite(product: Product) {
            if (this.isFavorite(product.id)) {
                this.removeFromFavorites(product.id)
            } else {
                this.addToFavorites(product)
            }
        }
    }
})
