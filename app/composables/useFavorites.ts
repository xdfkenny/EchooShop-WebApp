import { storeToRefs } from 'pinia'
import { useFavoritesStore } from '~/stores/favorites'
import type { Product } from '~/types'

/**
 * Global favorites store wrapper.
 * Provides helpers to add, remove and query favorite products.
 */
export const useFavorites = () => {
    const store = useFavoritesStore()
    const { items: favorites } = storeToRefs(store)

    return {
        favorites,
        addToFavorites: store.addToFavorites,
        removeFromFavorites: store.removeFromFavorites,
        isFavorite: store.isFavorite,
        toggleFavorite: store.toggleFavorite
    }
}
