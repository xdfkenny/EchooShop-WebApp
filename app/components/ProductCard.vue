<template>
  <article class="product-card" role="article">
    <img :src="product.image || '/placeholder.png'" alt="" class="thumb" />
    <div class="meta">
      <h4 class="title">{{ product.name }}</h4>
      <div class="sku">{{ product.sku }}</div>
      <div class="prices">
        <span class="price retail">Precio público ¥{{ product.prices.retail }}</span>
        <span class="price member">Membresía ¥{{ product.prices.member }}</span>
      </div>
      <div class="inventory">Inventario: {{ product.inventory }}</div>
    </div>
    <div class="row-bottom">
      <div class="status" :class="product.status === 'active' ? 'active' : 'inactive'">
        {{ product.status === 'active' ? 'Activo' : 'Inactivo' }}
      </div>
      <div class="actions">
        <button class="btn" @click="onView">Ver</button>
        <button class="btn" @click="onEdit">Editar</button>
        <button class="btn btn-danger" @click="onDelete">Eliminar</button>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
// filepath: c:\Users\xdfke\Desktop\echoo-customer-portal-main\app\components\ProductCard.vue
import { defineProps, defineEmits } from 'vue';

type Product = {
  id: number;
  name: string;
  sku?: string;
  prices: { retail: number; member?: number; wholesale?: number; box?: number };
  image?: string;
  inventory?: number;
  status?: string;
};

const props = defineProps<{ product: Product }>();

const emit = defineEmits<{
  (e: 'view', id: number): void;
  (e: 'edit', id: number): void;
  (e: 'delete', id: number): void;
}>();

function onView() { emit('view', props.product.id); }
function onEdit() { emit('edit', props.product.id); }
function onDelete() { emit('delete', props.product.id); }
</script>

<style scoped>
/* filepath: c:\Users\xdfke\Desktop\echoo-customer-portal-main\app\components\ProductCard.vue */
.product-card { background: #fff; border-radius:6px; padding:12px; width:220px; box-shadow: 0 2px 6px rgba(0,0,0,0.04); display:flex; flex-direction:column; gap:8px; }
.thumb { width:100%; height:120px; object-fit:cover; border-radius:4px; background:#fafafa; }
.meta { display:flex; flex-direction:column; gap:4px; }
.title { font-size:15px; color:var(--color-text); margin:0; }
.sku { font-size:12px; color:var(--color-muted); }
.prices { display:flex; gap:8px; margin-top:6px; align-items:center; }
.price { font-weight:600; font-size:13px; }
.price.retail { color: var(--color-danger); }
.price.member { color: #333; background:#f6ffed; padding:2px 6px; border-radius:4px; font-weight:600; }
.inventory { font-size:12px; color:var(--color-muted); }
.row-bottom { display:flex; justify-content:space-between; align-items:center; margin-top:6px; }
.status { padding:4px 8px; border-radius:12px; font-size:12px; }
.status.active { background: #f6ffed; color: #237804; }
.status.inactive { background:#fafafa; color: #8a8a8a; }
.actions { display:flex; gap:6px; }
.btn { padding:4px 8px; border-radius:6px; border:1px solid #e8e8e8; background:transparent; cursor:pointer; font-size:12px; }
.btn-danger { color: var(--color-danger); border-color: rgba(255,77,79,0.12); }
</style>
