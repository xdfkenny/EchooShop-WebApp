import { storeToRefs } from 'pinia'
import { useProductsStore } from '~/stores/products'

export const useProducts = () => {
    const store = useProductsStore()
    const { products, currentProduct, loading, error } = storeToRefs(store)

    return {
        products,
        currentProduct,
        loading,
        error,
        fetchProducts: store.fetchProducts,
        fetchProductById: store.fetchProductById
    }
}
