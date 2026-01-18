// app/composables/useFavorites.ts
import { ref } from 'vue'
import type { Product } from '~/types'

/**
 * Global favorites store (SSR‑safe using useState).
 * Provides helpers to add, remove and query favorite products.
 */
export const useFavorites = () => {
    // SSR‑safe global state – works both on server and client
    const favorites = useState<Product[]>('favorites', () => ref([]))

    const addToFavorites = (product: Product) => {
        if (!favorites.value.find((p) => p.id === product.id)) {
            favorites.value.push(product)
        }
    }

    const removeFromFavorites = (productId: string | number) => {
        favorites.value = favorites.value.filter((p) => p.id !== productId)
    }

    const isFavorite = (productId: string | number) => {
        return favorites.value.some((p) => p.id === productId)
    }

    return { favorites, addToFavorites, removeFromFavorites, isFavorite }
}
