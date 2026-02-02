import { defineStore } from 'pinia'
import type { Product } from '~/types'

export const useProductsStore = defineStore('products', {
    state: () => ({
        products: [] as Product[],
        currentProduct: null as (Product & { comments?: any[] }) | null,
        loading: false,
        error: null as string | null
    }),

    actions: {
        async fetchProducts() {
            this.loading = true
            this.error = null
            try {
                const data = await $fetch<Product[]>('/api/products')
                this.products = data || []
                return this.products
            } catch (err: any) {
                this.error = err.message || 'Failed to fetch products'
                console.error('Error fetching products:', err)
            } finally {
                this.loading = false
            }
        },

        async fetchProductById(id: string | number) {
            this.loading = true
            this.error = null
            try {
                const data = await $fetch<any>(`/api/products/${id}`)
                this.currentProduct = data
                return data
            } catch (err: any) {
                this.error = err.message || 'Failed to fetch product'
                console.error(`Error fetching product ${id}:`, err)
                throw err
            } finally {
                this.loading = false
            }
        }
    }
})
