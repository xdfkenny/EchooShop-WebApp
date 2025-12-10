<template>
  <div class="home-root">
    <!-- Enhanced Header with Currency Selector -->
    <header class="home-header">
      <div class="header-content">
        <div class="header-left">
          <h1 class="site-title">Echoo Shop</h1>
          <p class="site-subtitle">Quality Products, Great Prices</p>
        </div>
        <div class="header-right">
          <CurrencySelector />
        </div>
      </div>
    </header>

    <!-- Category strip -->
    <section class="category-strip" aria-label="Categorías">
      <div class="categories" ref="catScroll">
        <div v-for="n in 10" :key="n" class="category-tile">Categoría {{ n }}</div>
      </div>
    </section>

    <!-- Enhanced Products Section -->
    <main class="home-main">
      <!-- Section with currency info -->
      <div class="section-header">
        <h2 class="section-title">Featured Products</h2>
        <div class="currency-info">
          <span class="text-caption text-medium-emphasis">
            Prices in {{ currencyStore.currentCurrency?.flag }} {{ currencyStore.currentCurrency?.code }}
          </span>
        </div>
      </div>
      
      <!-- Products grid (2x2) -->
      <div class="products-grid">
        <article
          v-for="product in visibleProducts"
          :key="product.id"
          class="product-card"
          @click="openProduct(product.id)"
          role="button"
          tabindex="0"
        >
          <div class="product-image">
            <img :src="product.image || '/placeholder.png'" :alt="product.name" />
            <!-- Product badges -->
            <div class="product-badges">
              <v-chip
                v-if="product.isNew"
                color="success"
                size="x-small"
                class="badge-new"
              >
                New
              </v-chip>
              <v-chip
                v-if="product.discount"
                color="error"
                size="x-small"
                class="badge-discount"
              >
                -{{ product.discount }}%
              </v-chip>
            </div>
          </div>
          <div class="product-info">
            <div class="product-name">{{ product.name }}</div>
            <div class="product-desc">{{ product.category || 'Sin descripción' }}</div>
            <div class="product-price">
              <div class="current-price">
                {{ formatCurrency(product.prices?.retail) }}
              </div>
              <div v-if="product.originalPrice" class="original-price">
                {{ formatCurrency(product.originalPrice) }}
              </div>
            </div>
            <!-- Quick actions -->
            <div class="product-actions">
              <v-btn
                size="small"
                color="primary"
                variant="outlined"
                prepend-icon="mdi-cart-plus"
                @click.stop="addToCart(product)"
              >
                Add
              </v-btn>
            </div>
          </div>
        </article>
      </div>

      <!-- Load More Button -->
      <div class="text-center mt-6">
        <v-btn
          color="primary"
          variant="outlined"
          prepend-icon="mdi-refresh"
          @click="loadMore"
          :loading="isLoading"
        >
          Load More
        </v-btn>
      </div>
    </main>

    <!-- Bottom navigation is provided by the main layout (Vuetify v-bottom-navigation). -->
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'main' })
import { ref, computed, onMounted } from 'vue'
import { useCurrencyStore } from '~/stores/currencyStore'
import { useCart } from '~/composables/useCart'
import { navigateTo } from '#app'
import CurrencySelector from '~/components/CurrencySelector.vue'

// Stores
const currencyStore = useCurrencyStore();
const cart = useCart();

// State
const products = ref<any[]>([]);
const query = ref('');
const isLoading = ref(false);

onMounted(() => {
  loadProducts();
  currencyStore.initialize();
});

const visibleProducts = computed(() => {
  // take first 4 products for 2x2 grid
  const productList = (products.value || []).slice(0, 4);
  
  // Add mock data for demo purposes
  return productList.map((product: any, index: number) =>({
    ...product,
    isNew: index < 2,
    discount: index === 1 ? 15 : index === 3 ? 10 : 0,
    originalPrice: index === 1 || index === 3 ? (product.prices?.retail || product.price) * 1.2 : undefined
  }));
});

const loadProducts = async () => {
  try {
    const response = await $fetch('/api/products');
    products.value = response;
  } catch (error) {
    console.error('Failed to load products:', error);
    // Fallback to mock data if API fails
    products.value = [
      { id: 1, name: '绿茶瓶装', sku: 'GT-001', category: '饮料', image: '/placeholder.png', prices: { retail: 8.5, wholesale: 7.0, box: 80, member: 7.5 }, inventory: 120, status: 'active' },
      { id: 2, name: '纯牛奶', sku: 'MILK-02', category: '乳制品', image: '/placeholder.png', prices: { retail: 5.0, wholesale: 4.2, box: 48, member: 4.5 }, inventory: 40, status: 'inactive' },
      { id: 3, name: '蛋糕切片', sku: 'CK-003', category: '糕点', image: '/placeholder.png', prices: { retail: 15.0, wholesale: 12.0, box: 150, member: 13.5 }, inventory: 25, status: 'active' },
      { id: 4, name: '即食面', sku: 'NOOD-04', category: '方便食品', image: '/placeholder.png', prices: { retail: 3.5, wholesale: 3.0, box: 30, member: 3.2 }, inventory: 300, status: 'active' }
    ];
  }
};

// Methods
function openProduct(id: number | string) {
  navigateTo(`/product/${id}`);
}

function formatPrice(price: number | undefined) {
  if (price == null) return '-';
  return currencyStore.formatAmount(price);
}

function formatCurrency(price: number | undefined) {
  if (price == null) return '-';
  return currencyStore.formatAmount(price);
}

function addToCart(product: any) {
  // Add to cart using existing cart composable
  if (cart && typeof cart.addToCart === 'function') {
    cart.addToCart({
      id: product.id,
      name: product.name,
      price: product.prices?.retail || product.price,
      image: product.image
    });
  }
}

function loadMore() {
  isLoading.value = true;
  // Simulate loading more products
  setTimeout(() => {
    isLoading.value = false;
  }, 1000);
}

function onSearch() {
  if (!query.value) return;
  navigateTo({ path: '/collection', query: { q: query.value } });
}
</script>

<style scoped>
/* Enhanced Home page styles */
.home-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: #111;
}

/* Header Styles */
.home-header {
  background: linear-gradient(135deg, var(--v-theme-primary) 0%, var(--v-theme-secondary) 100%);
  color: white;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.header-left {
  flex: 1;
}

.site-title {
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 4px 0;
  color: white;
}

.site-subtitle {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* Section Header */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.currency-info {
  display: flex;
  align-items: center;
}

/* Product Card Enhancements */
.product-card {
  background: #fff;
  border-radius: 16px;
  padding: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.3s ease;
  position: relative;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.product-image {
  height: 160px;
  border-radius: 12px;
  overflow: hidden;
  background: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-badges {
  position: absolute;
  top: 8px;
  left: 8px;
  display: flex;
  gap: 4px;
}

.badge-new,
.badge-discount {
  font-weight: 600;
  font-size: 10px;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.product-name {
  font-weight: 600;
  font-size: 15px;
  color: #111;
  line-height: 1.3;
}

.product-desc {
  font-size: 13px;
  color: #666;
  line-height: 1.4;
}

.product-price {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.current-price {
  font-weight: 700;
  font-size: 18px;
  color: var(--v-theme-primary);
}

.original-price {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
}

.product-actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
}

/* Original styles preserved */
.search-section { padding:12px; background:#fff; border-bottom:1px solid #eee; }
.search-wrapper { width:100%; max-width:720px; margin:0 auto; position:relative; display:flex; align-items:center; }
.search-input { width:100%; padding:10px 44px 10px 40px; border-radius:999px; border:1px solid #e6e6e6; box-shadow:0 2px 6px rgba(0,0,0,0.06); font-size:14px; }
.search-logo { position:absolute; left:12px; display:flex; align-items:center; }
.search-action { position:absolute; right:8px; background:transparent; border:none; padding:6px; display:flex; align-items:center; justify-content:center; cursor:pointer; }

.category-strip { background:#fafafa; padding:10px 12px; border-bottom:1px solid #f0f0f0; }
.categories { display:flex; gap:10px; overflow:auto; padding-bottom:6px; }
.category-tile { min-width:72px; height:72px; background:#fff; border-radius:12px; box-shadow:0 2px 6px rgba(0,0,0,0.04); display:flex; align-items:center; justify-content:center; font-size:13px; color:#444; padding:8px; flex:0 0 auto; }

.home-main { padding:16px; flex:1 0 auto; }
.section-title { font-size:18px; margin:4px 0 12px; }
.products-grid { display:grid; grid-template-columns:repeat(2, 1fr); gap:12px; }

.bottom-nav { position:fixed; left:0; right:0; bottom:0; height:64px; display:flex; justify-content:space-around; align-items:center; border-top:1px solid #eee; background:#fff; }
.bottom-item { display:flex; flex-direction:column; align-items:center; gap:4px; color:#666; text-decoration:none; font-size:12px; }
.bottom-item.active { color:#000; }

/* Responsive */
@media (max-width:640px) {
  .top-nav { padding: 8px; gap: 8px; }
  .nav-left { width: 40px; }
  .home-logo-img { width: 24px; height: 24px; }
  .search-input { padding: 8px 36px 8px 32px; font-size: 14px; }
  .search-action { right: 6px; }
  .search-logo { left: 10px; }
  .category-strip { padding: 8px; }
  .category-tile { min-width: 60px; height: 60px; font-size: 12px; }
  .home-main { padding: 12px; }
  .section-title { font-size: 16px; }
  .products-grid { grid-template-columns:repeat(2, 1fr); gap: 10px; }
  .product-card { padding: 10px; }
  .product-image { height: 120px; }
  .product-name { font-size: 13px; }
  .product-desc { font-size: 11px; }
  .product-price { font-size: 14px; }
}

@media (max-width:480px) {
  .top-nav { padding: 6px; }
  .search-input { padding: 6px 32px 6px 28px; font-size: 13px; }
  .category-tile { min-width: 50px; height: 50px; font-size: 11px; }
  .home-main { padding: 8px; }
  .products-grid { gap: 8px; }
  .product-card { padding: 8px; }
  .product-image { height: 100px; }
  .product-name { font-size: 12px; }
  .product-desc { font-size: 10px; }
  .product-price { font-size: 13px; }
}

@media (min-width:768px) {
  .products-grid { grid-template-columns:repeat(3, 1fr); }
}

@media (min-width:900px) {
  .products-grid { grid-template-columns:repeat(4, 1fr); }
  .search-wrapper { max-width: 600px; }
}

@media (min-width:1200px) {
  .search-wrapper { max-width: 720px; }
  .products-grid { grid-template-columns:repeat(5, 1fr); }
}
</style>
