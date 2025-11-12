import { defineStore } from 'pinia'
import { computed } from 'vue'

// Product type used across store and components
export interface Product {
  id: number
  name: string
  sku?: string
  category?: string
  image?: string
  price: number // Main price for display
  originalPrice?: number // For sale items
  rating?: number // Product rating (1-5)
  reviewCount?: number // Number of reviews
  prices?: {
    retail: number
    wholesale?: number
    box?: number
    member?: number
  }
  inventory?: number
  status?: string
}

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [
      { id: 1, name: '绿茶瓶装', sku: 'GT-001', category: 'Beverages', image: '/placeholder.png', price: 8.5, originalPrice: 10.0, rating: 4, reviewCount: 23, prices: { retail: 8.5, wholesale: 7.0, box: 80, member: 7.5 }, inventory: 120, status: 'active' },
      { id: 2, name: '纯牛奶', sku: 'MILK-02', category: 'Dairy', image: '/placeholder.png', price: 5.0, rating: 5, reviewCount: 45, prices: { retail: 5.0, wholesale: 4.2, box: 48, member: 4.5 }, inventory: 40, status: 'inactive' },
      { id: 3, name: '蛋糕切片', sku: 'CK-003', category: 'Bakery', image: '/placeholder.png', price: 15.0, originalPrice: 18.0, rating: 4, reviewCount: 12, prices: { retail: 15.0, wholesale: 12.0, box: 150, member: 13.5 }, inventory: 25, status: 'active' },
      { id: 4, name: '即食面', sku: 'NOOD-04', category: 'Food', image: '/placeholder.png', price: 3.5, rating: 3, reviewCount: 8, prices: { retail: 3.5, wholesale: 3.0, box: 30, member: 3.2 }, inventory: 300, status: 'active' },
      { id: 5, name: 'Wireless Headphones', sku: 'ELEC-05', category: 'Electronics', image: '/placeholder.png', price: 89.99, originalPrice: 129.99, rating: 5, reviewCount: 156, inventory: 15, status: 'active' },
      { id: 6, name: 'Cotton T-Shirt', sku: 'CLOTH-06', category: 'Clothing', image: '/placeholder.png', price: 24.99, rating: 4, reviewCount: 67, inventory: 50, status: 'active' },
      { id: 7, name: 'Yoga Mat', sku: 'SPORTS-07', category: 'Sports', image: '/placeholder.png', price: 35.00, rating: 4, reviewCount: 34, inventory: 25, status: 'active' },
      { id: 8, name: 'Coffee Maker', sku: 'HOME-08', category: 'Home & Garden', image: '/placeholder.png', price: 79.99, originalPrice: 99.99, rating: 5, reviewCount: 89, inventory: 10, status: 'active' }
    ] as Product[],
    isLoading: false,
    error: '' as string | null
  }),
  getters: {
    getProducts: (state) => state.products as Product[]
  },
  actions: {
    // Carga productos desde una API (si está disponible). Usa mock como fallback.
    async loadProducts(url = '/api/products') {
      this.isLoading = true
      this.error = null
      try {
        const res = await fetch(url)
        if (!res.ok) throw new Error('Network response was not ok')
        const data = await res.json()
        if (Array.isArray(data)) this.products = data as Product[]
      } catch (e: any) {
        this.error = e?.message || String(e)
        // fallback: mantener datos locales
      } finally {
        this.isLoading = false
      }
    },
    addProduct(product: Partial<Product>) {
      const maxId = this.products.reduce((m: number, p) => Math.max(m, p.id || 0), 0)
      const newItem: Product = { ...(product as Product), id: (product.id ?? (maxId + 1)) }
      this.products.push(newItem)
      return newItem
    },
    updateProduct(id: number, patch: Partial<Product>) {
      const idx = this.products.findIndex((p) => p.id === id)
      if (idx !== -1) {
        this.products[idx] = { ...this.products[idx], ...(patch as Product) }
        return this.products[idx]
      }
      return null
    },
    removeProduct(id: number) {
      this.products = this.products.filter((p) => p.id !== id)
    }
  }
})

// Export a composable function for easier usage
export function useProducts() {
  const productsStore = useProductsStore()
  
  return {
    products: computed(() => productsStore.getProducts),
    isLoading: computed(() => productsStore.isLoading),
    error: computed(() => productsStore.error),
    loadProducts: productsStore.loadProducts,
    addProduct: productsStore.addProduct,
    updateProduct: productsStore.updateProduct,
    removeProduct: productsStore.removeProduct
  }
}
