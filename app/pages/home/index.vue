<template>
  <div class="home-root">
    <!-- Category strip -->
    <section class="category-strip" aria-label="Categories">
      <div class="categories" ref="catScroll">
        <div v-for="n in 10" :key="n" class="category-tile">{{ $t('categories.item', { number: n }) }}</div>
      </div>
    </section>

    <!-- Products grid (2x2) -->
    <main class="home-main">
      <h2 class="section-title">{{ $t('home.featured') }}</h2>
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
          </div>
          <div class="product-info">
            <div class="product-name">{{ product.name }}</div>
            <div class="product-desc">{{ product.category || $t('product.noDescription') }}</div>
            <div class="product-price">{{ formatPrice(product.prices?.retail) }}</div>
          </div>
        </article>
      </div>
    </main>

    <!-- Bottom navigation is provided by the main layout (Vuetify v-bottom-navigation). -->
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'main' })
import { ref, computed, onMounted } from 'vue';
import { useProductsStore } from '../../composables/useProducts';
import { navigateTo } from '#app';

const productsStore = useProductsStore();
const query = ref('');

onMounted(() => {
  // ensure products loaded (uses existing store and mock fallback)
  productsStore.loadProducts().catch(() => {});
});

const visibleProducts = computed(() => {
  // take first 4 products for 2x2 grid
  return (productsStore.products || []).slice(0, 4);
});

function openProduct(id: number | string) {
  // navigate to product detail (route may be implemented later)
  navigateTo(`/product/${id}`);
}

function formatPrice(v: number | undefined) {
  if (v == null) return '-';
  return `$${Number(v).toFixed(2)}`;
}

function onSearch() {
  // simple behavior: navigate to /collection with query param
  if (!query.value) return;
  navigateTo({ path: '/collection', query: { q: query.value } });
}
</script>

<style scoped>
/* Home page: clean, minimal, responsive */
.home-root { min-height: 100vh; display:flex; flex-direction:column; background:#fff; color:#111; }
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
.product-card { background:#fff; border-radius:12px; padding:12px; box-shadow:0 4px 10px rgba(0,0,0,0.06); cursor:pointer; display:flex; flex-direction:column; gap:10px; }
.product-image { height:140px; border-radius:8px; overflow:hidden; background:#f6f6f6; display:flex; align-items:center; justify-content:center; }
.product-image img { width:100%; height:100%; object-fit:cover; }
.product-name { font-weight:600; font-size:14px; color:#111; }
.product-desc { font-size:12px; color:#777; }
.product-price { margin-top:auto; font-weight:700; color:#000; }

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
