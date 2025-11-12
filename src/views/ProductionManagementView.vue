<!-- filepath: c:\Users\xdfke\Desktop\echoo-customer-portal-main\src\views\ProductManagementView.vue -->
<template>
  <div class="product-management">
    <header class="header">
      <h1>商品管理 (Product Management)</h1>
      <button class="btn btn-primary">添加商品 (Add Product)</button>
    </header>

    <div class="content-panel">
      <div class="filters">
        <input type="text" placeholder="搜索商品 (Search Products)" class="search-input" />
        <!-- Add more filters like category dropdowns here -->
      </div>

      <table class="product-table">
        <thead>
          <tr>
            <th>图片 (Image)</th>
            <th>商品名称 (Product Name)</th>
            <th>零售价 (Retail Price)</th>
            <th>库存 (Inventory)</th>
            <th>状态 (Status)</th>
            <th>操作 (Actions)</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id">
            <td><img :src="product.image" :alt="product.name" class="product-image" /></td>
            <td>{{ product.name }}</td>
            <td class="price">{{ product.price.retail }}</td>
            <td>{{ product.inventory }}</td>
            <td>
              <span :class="['status-tag', product.status === 'Active' ? 'status-active' : 'status-inactive']">
                {{ product.status === 'Active' ? '激活' : 'Inactive' }}
              </span>
            </td>
            <td>
              <div class="action-buttons">
                <button class="btn-link">查看</button>
                <button class="btn-link">编辑</button>
                <button class="btn-link btn-link-danger">删除</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <!-- Add pagination component here -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const products = ref([
  {
    id: 1,
    name: '优质苹果 (Premium Apples)',
    image: 'https://via.placeholder.com/40',
    price: { retail: '¥12.50', wholesale: '¥10.00' },
    inventory: 120,
    status: 'Active',
  },
  {
    id: 2,
    name: '新鲜橙子 (Fresh Oranges)',
    image: 'https://via.placeholder.com/40',
    price: { retail: '¥8.80', wholesale: '¥7.00' },
    inventory: 250,
    status: 'Active',
  },
  {
    id: 3,
    name: '有机香蕉 (Organic Bananas)',
    image: 'https://via.placeholder.com/40',
    price: { retail: '¥6.00', wholesale: '¥4.50' },
    inventory: 0,
    status: 'Inactive',
  },
]);
</script>

<style scoped>
/* Import global styles if not done globally */
/* @import '../assets/theme.css'; */

.product-management {
  padding: 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.header h1 {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-color-dark);
  margin: 0;
}

.content-panel {
  background-color: var(--panel-background-color);
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.09);
}

.filters {
  margin-bottom: 20px;
}

.search-input {
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  width: 250px;
  font-size: 14px;
}

.product-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.product-table th,
.product-table td {
  padding: 16px 8px;
  border-bottom: 1px solid var(--border-color);
  vertical-align: middle;
}

.product-table th {
  font-weight: 600;
  color: var(--text-color-light);
  font-size: 14px;
}

.product-table tbody tr:hover {
  background-color: var(--table-hover-color);
}

.product-image {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  object-fit: cover;
}

.price {
  color: var(--danger-color);
  font-weight: 600;
}

.status-tag {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-active {
  background-color: #f6ffed;
  color: var(--primary-color);
  border: 1px solid #b7eb8f;
}

.status-inactive {
  background-color: #fafafa;
  color: var(--text-color-light);
  border: 1px solid var(--border-color);
}

.action-buttons {
  display: flex;
  gap: 16px;
}

/* General Button Styles */
.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.3s;
}

.btn-primary {
  background-color: var(--primary-color);
  color: white;
}

.btn-primary:hover {
  background-color: var(--primary-color-hover);
}

.btn-link {
  background: none;
  border: none;
  color: var(--primary-color);
  cursor: pointer;
  padding: 0;
  font-size: 14px;
}

.btn-link:hover {
  text-decoration: underline;
}

.btn-link-danger {
  color: var(--danger-color);
}
</style>