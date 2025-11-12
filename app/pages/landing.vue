<template>
  <div class="start-page">
    <header class="topbar" role="banner">
      <div class="brand">
        <img :src="logo" alt="Echoo logo" class="logo" />
        <div class="brand-title">Echoo 收银系统</div>
      </div>

      <div class="search-area">
        <label for="global-search" class="visually-hidden">Buscar productos</label>
        <input
          id="global-search"
          v-model="query"
          @input="onInput"
          placeholder="搜索商品、SKU 或分类..."
          class="search-input"
          aria-label="Buscar productos, SKU o categoría"
        />
      </div>

      <div class="actions">
        <button class="btn btn-primary" type="button" @click="openServerModal">选择服务器</button>
      </div>
    </header>

    <main class="main-content">
      <section class="gallery-controls">
        <div class="results-count">{{ filteredProducts.length }} 个商品</div>
        <div class="filters">
          <!-- futuros filtros: categoría / ordenar -->
        </div>
      </section>

      <section class="product-gallery" aria-live="polite">
        <ProductCard
          v-for="p in pagedProducts"
          :key="p.id"
          :product="p"
          @view="onViewProduct"
          @edit="onEditProduct"
          @delete="requestDelete"
        />
        <div v-if="filteredProducts.length === 0" class="empty-state">
          无搜索结果。尝试更改关键字或重置筛选器。
        </div>
      </section>

      <!-- paginación -->
      <nav class="pagination" v-if="filteredProducts.length > 0" aria-label="Paginación de productos">
        <div class="pagination-info">显示 {{ startItem }} - {{ endItem }}，共 {{ filteredProducts.length }} 件</div>
        <div class="pagination-controls">
          <button class="btn" :disabled="currentPage === 1" @click="prevPage">上一页</button>
          <span class="page-indicator">{{ currentPage }} / {{ totalPages }}</span>
          <button class="btn" :disabled="currentPage === totalPages" @click="nextPage">下一页</button>
          <select v-model.number="pageSize" class="page-size" aria-label="Items por página">
            <option :value="6">6</option>
            <option :value="12">12</option>
            <option :value="24">24</option>
          </select>
        </div>
      </nav>
    </main>

    <!-- server modal (simple) -->
    <div v-if="showServerModal" class="server-modal" role="dialog" aria-modal="true">
      <div class="server-modal-card">
        <header class="modal-header">
          <h3>发现服务器 / Discovered Servers</h3>
          <button class="modal-close" @click="closeServerModal" aria-label="Cerrar">×</button>
        </header>
        <div class="modal-body">
          <button class="btn btn-ghost" @click="scanServers" type="button">扫描/Scan</button>
          <ul class="server-list">
            <li v-for="s in servers" :key="s.id" class="server-row">
              <div class="server-info">
                <div class="server-endpoint">{{ s.ip }}:{{ s.port }}</div>
                <div class="server-meta">{{ s.name }}</div>
              </div>
              <div class="server-actions">
                <button class="btn btn-success" @click="selectServer(s)">选择</button>
                <button class="btn" @click="removeServer(s)">删除</button>
              </div>
            </li>
          </ul>
          <div v-if="servers.length === 0" class="empty">尚无发现的服务器，点击“扫描/Scan”。</div>
        </div>
        <footer class="modal-footer">
          <button class="btn" @click="closeServerModal">关闭</button>
        </footer>
      </div>
    </div>

    <!-- Confirmación de borrado -->
    <div v-if="showConfirmDelete" class="confirm-modal" role="dialog" aria-modal="true">
      <div class="confirm-card">
        <header class="confirm-header">
          <h3>确认删除</h3>
          <button class="modal-close" @click="cancelDelete" aria-label="Cerrar">×</button>
        </header>
        <div class="confirm-body">
          <p>确定要删除此商品吗？此操作无法撤销。</p>
          <p class="muted">ID: {{ pendingDeleteId }}</p>
        </div>
        <footer class="confirm-footer">
          <button class="btn" @click="cancelDelete">取消</button>
          <button class="btn btn-danger" @click="confirmDelete">确认删除</button>
        </footer>
      </div>
    </div>

    <!-- Modal de edición simple -->
    <div v-if="showEditModal" class="edit-modal" role="dialog" aria-modal="true">
      <div class="edit-card">
        <header class="modal-header">
          <h3>编辑商品</h3>
          <button class="modal-close" @click="closeEditModal" aria-label="Cerrar">×</button>
        </header>
        <div class="modal-body">
          <label>名称
            <input v-model="editProduct.name" type="text" />
          </label>
          <label>零售价
            <input v-model.number="editProduct.prices.retail" type="number" step="0.01" />
          </label>
        </div>
        <footer class="modal-footer">
          <button class="btn" @click="closeEditModal">取消</button>
          <button class="btn btn-primary" @click="saveEdit">保存</button>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// filepath: c:\Users\xdfke\Desktop\echoo-customer-portal-main\app\pages\landing.vue
import { ref, computed, onMounted, onUnmounted, watch, reactive } from 'vue';
import ProductCard from '../components/ProductCard.vue';
import { useServerStore } from '../stores/serverStore';

definePageMeta({
  layout: 'main'
})

const logo = '/logo.png';

const query = ref('');
let searchTimeout: number | undefined;
function onInput() {
  if (searchTimeout) window.clearTimeout(searchTimeout);
  searchTimeout = window.setTimeout(() => { /* debounce placeholder */ }, 300);
}

const products = ref([
  { id: 1, name: '绿茶瓶装', sku: 'GT-001', category: '饮料', image: '/placeholder.png', prices: { retail: 8.5, wholesale: 7.0, box: 80, member: 7.5 }, inventory: 120, status: 'active' },
  { id: 2, name: '纯牛奶', sku: 'MILK-02', category: '乳制品', image: '/placeholder.png', prices: { retail: 5.0, wholesale: 4.2, box: 48, member: 4.5 }, inventory: 40, status: 'inactive' },
  { id: 3, name: '蛋糕切片', sku: 'CK-003', category: '糕点', image: '/placeholder.png', prices: { retail: 15.0, wholesale: 12.0, box: 150, member: 13.5 }, inventory: 25, status: 'active' },
  { id: 4, name: '即食面', sku: 'NOOD-04', category: '方便食品', image: '/placeholder.png', prices: { retail: 3.5, wholesale: 3.0, box: 30, member: 3.2 }, inventory: 300, status: 'active' },
]);

const filteredProducts = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return products.value;
  return products.value.filter(p => {
    return (
      (p.name && p.name.toLowerCase().includes(q)) ||
      (p.sku && p.sku.toLowerCase().includes(q)) ||
      (p.category && p.category.toLowerCase().includes(q))
    );
  });
});

// PAGINACIÓN (sin cambios funcionales)
const currentPage = ref(1);
const pageSize = ref(12);
const totalPages = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / pageSize.value)));
const pagedProducts = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  return filteredProducts.value.slice(start, start + pageSize.value);
});
const startItem = computed(() => filteredProducts.value.length === 0 ? 0 : (currentPage.value - 1) * pageSize.value + 1);
const endItem = computed(() => Math.min(filteredProducts.value.length, currentPage.value * pageSize.value));
function goToPage(n: number) { currentPage.value = Math.min(Math.max(1, n), totalPages.value); }
function nextPage() { goToPage(currentPage.value + 1); }
function prevPage() { goToPage(currentPage.value - 1); }
watch([() => query.value, () => pageSize.value, () => filteredProducts.value.length], () => { currentPage.value = 1; });

// Server store integration
const serverStore = useServerStore();

function openServerModal() { showServerModal.value = true; }
function closeServerModal() { showServerModal.value = false; }

function scanServers() { serverStore.scanServers(); }
function selectServer(s: { id: number; ip: string; port: number; name?: string }) { serverStore.selectServer(s); closeServerModal(); }
function removeServer(s: { id: number }) { serverStore.removeServer(s.id); }

// persist/load
onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  serverStore.loadFromStorage();
});
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
});

// accesibilidad: cerrar modal con ESC
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && showServerModal.value) closeServerModal();
}

// modal visibility moved here
const showServerModal = ref(false);

// manejar acciones emitidas desde ProductCard
function onViewProduct(id: number) {
  // Placeholder: abrir modal o navegar a detalle
  console.log('Ver producto', id);
}

const showConfirmDelete = ref(false);
const pendingDeleteId = ref<number | null>(null);

function requestDelete(id: number) {
  pendingDeleteId.value = id;
  showConfirmDelete.value = true;
}

function confirmDelete() {
  if (pendingDeleteId.value == null) return;
  // eliminar producto
  products.value = products.value.filter(p => p.id !== pendingDeleteId.value);
  // limpiar estado
  pendingDeleteId.value = null;
  showConfirmDelete.value = false;
}

function cancelDelete() {
  pendingDeleteId.value = null;
  showConfirmDelete.value = false;
}

// Edición
const showEditModal = ref(false);
const editProduct = reactive<any>({ id: null, name: '', prices: { retail: 0 } });

function onEditProduct(id: number) {
  const p = products.value.find(x => x.id === id);
  if (!p) return;
  editProduct.id = p.id;
  editProduct.name = p.name;
  // clonar precios mínimos para edición
  editProduct.prices = { ...(p.prices || { retail: 0 }) };
  showEditModal.value = true;
}

function closeEditModal() {
  showEditModal.value = false;
  editProduct.id = null;
}

function saveEdit() {
  if (editProduct.id == null) return;
  const idx = products.value.findIndex(x => x.id === editProduct.id);
  if (idx !== -1) {
    products.value[idx] = {
      ...products.value[idx],
      name: editProduct.name,
      prices: { ...products.value[idx].prices, retail: Number(editProduct.prices.retail) }
    };
  }
  closeEditModal();
}
</script>

<style scoped>
/* filepath: c:\Users\xdfke\Desktop\echoo-customer-portal-main\app\pages\landing.vue */
/* Design tokens */
:root{
  --color-primary: #52c41a;
  --color-bg: #f5f5f5;
  --color-text: #333333;
  --color-muted: #8a8a8a;
  --color-danger: #ff4d4f;
  --radius: 6px;
  --space: 8px;
  --font-stack: "PingFang SC", "Microsoft YaHei", "Inter", sans-serif;
}

.start-page { font-family: var(--font-stack); color: var(--color-text); background: var(--color-bg); min-height:100vh; }
/* ...existing styles... */

.btn { padding: 6px 12px; border-radius: 6px; border: 1px solid transparent; background: transparent; cursor: pointer; }
.btn-primary { background: var(--color-primary); color: white; }
.btn-success { background: #73d13d; color: white; }
.btn-ghost { background: transparent; color: var(--color-text); border: 1px solid #e8e8e8; }

.server-modal {
  position: fixed; inset:0; display:flex; align-items:center; justify-content:center; background: rgba(0,0,0,0.3);
}
.server-modal-card {
  background: #fff; border-radius: var(--radius); width: 520px; max-width: 94%; box-shadow: 0 6px 18px rgba(0,0,0,0.12);
}
.modal-header, .modal-footer { padding: 12px 16px; border-bottom: 1px solid #f0f0f0; }
.modal-footer { border-top: none; text-align: right; }
.modal-body { padding: 16px; }
.server-list { list-style:none; margin:8px 0; padding:0; max-height:240px; overflow:auto; }
.server-row { display:flex; justify-content:space-between; align-items:center; padding:10px 8px; border-bottom:1px dashed #f3f3f3; }
.server-info { font-size:14px; }
.server-endpoint { font-weight:600; }
.empty { color: var(--color-muted); padding: 12px 0; text-align:center; }
.modal-close { background:transparent; border:none; font-size:20px; cursor:pointer; }

.product-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  padding: 16px;
}

/* paginación */
.pagination { display:flex; justify-content:space-between; align-items:center; padding:10px 16px; gap:12px; background:transparent; }
.pagination-info { color: var(--color-muted); font-size:13px; }
.pagination-controls { display:flex; align-items:center; gap:8px; }
.page-indicator { font-weight:600; color:var(--color-text); }
.page-size { margin-left:8px; padding:4px; border-radius:6px; border:1px solid #e8e8e8; }

/* confirm modal styles (re-use pattern del server modal) */
.confirm-modal, .edit-modal {
  position: fixed; inset:0; display:flex; align-items:center; justify-content:center; background: rgba(0,0,0,0.32);
}
.confirm-card, .edit-card { background:#fff; border-radius:8px; width:460px; max-width:92%; box-shadow:0 8px 24px rgba(0,0,0,0.12); }
.confirm-header, .modal-header { padding:12px 16px; border-bottom:1px solid #f0f0f0; display:flex; justify-content:space-between; align-items:center; }
.confirm-body, .modal-body { padding:16px; }
.confirm-footer, .modal-footer { padding:12px 16px; text-align:right; border-top:1px solid #f0f0f0; }
.muted { color: var(--color-muted); font-size:13px; margin-top:8px; }

/* inputs en modal de edición */
.modal-body label { display:block; margin-bottom:8px; font-size:13px; color:var(--color-text); }
.modal-body input { width:100%; padding:8px; border:1px solid #e8e8e8; border-radius:6px; margin-top:6px; }

/* responsive tweaks */
@media (max-width:600px) {
  .product-gallery { grid-template-columns: repeat(2, 1fr); }
  .pagination { flex-direction:column; align-items:flex-start; gap:8px; }
}
</style>