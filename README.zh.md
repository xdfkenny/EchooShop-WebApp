# Echoo 客户门户 - UName ERP 系统

<p align="center">
  <a href="https://nuxt.com/" target="blank"><img src="https://nuxt.com/assets/design-kit/logo/icon-green.svg" width="120" alt="Nuxt Logo" /></a>
</p>

<p align="center">
  一个使用 <a href="https://nuxt.com/" target="_blank">Nuxt.js</a> 构建的现代化客户门户 Web 应用程序，专为 UName ERP 系统设计。
</p>

---

**📖 语言**: [English](README.en.md) | [Español](README.es.md) | [中文](README.zh.md)

---

## 📋 目录

- [项目概述](#项目概述)
- [主要特性](#主要特性)
- [技术栈](#技术栈)
- [系统架构](#系统架构)
- [快速开始](#快速开始)
- [配置说明](#配置说明)
- [项目结构](#项目结构)
- [开发指南](#开发指南)
- [部署](#部署)
- [贡献指南](#贡献指南)

## 🎯 项目概述

Echoo 客户门户是一个现代化的 Web 应用程序，作为 UName ERP 系统的客户界面。它为产品管理、订单处理、账户管理等提供流畅的用户体验，支持多货币和响应式设计。

### 核心特性

- 🛒 **购物门户** - 集成购物车的产品目录
- 💱 **多货币支持** - 实时货币转换和货币选择
- 📱 **响应式设计** - 针对移动端和桌面端优化的体验
- 🔐 **安全认证** - 支持多个 OAuth 提供商的登录系统
- 📊 **控制面板** - 实时统计和最近活动
- 🛍️ **分类管理** - 直观的产品分类导航
- 👤 **账户管理** - 用户配置文件和个性化设置
- 🌙 **深色模式** - 完全支持明暗主题

## 🛠️ 技术栈

### 前端框架
- **Nuxt.js 4** - Vue.js 全栈 Web 应用框架
- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - JavaScript 的静态类型超集

### UI 和样式
- **Vuetify** - Vue.js 的 UI 组件框架
- **Tailwind CSS** - 实用优先的 CSS 框架
- **@nuxt/icon** - 优化的图标系统

### 状态和数据
- **Pinia** - Vue.js 的状态管理
- **@vueuse/nuxt** - Vue.js 组合式 API 工具

### 认证
- **@sidebase/nuxt-auth** - Nuxt 认证集成
- **@auth/core** - 核心认证库

### 开发工具
- **@nuxtjs/device** - 设备检测
- **@nuxt/image** - 图像优化
- **Vercel Speed Insights** - 性能监控

## 🏗️ 主要功能

### 客户门户
- **产品目录**
  - 带图像和描述的产品展示
  - 分类筛选
  - 产品搜索
  - 支持多种价格（零售、批发、会员、箱装）
  - 库存和新品指示器

- **购物车**
  - 添加/删除购物车商品
  - 数量更新
  - 自动总计计算
  - 多货币支持

- **账户管理**
  - 用户配置文件
  - 账户设置
  - 订单历史
  - 配送地址

### 管理面板 (Worker)
- **主仪表板**
  - 实时统计
  - 系统最近活动
  - 主要功能快速访问
  - 系统状态和指标

- **产品管理**
  - 创建和编辑产品
  - 分类管理
  - 库存控制
  - 价格配置
  - 成本管理

- **订单管理**
  - 订单处理
  - 暂存订单管理
  - 订单结算
  - 订单历史

- **客户管理**
  - 客户注册和管理
  - 购买历史
  - 信用额度
  - 联系信息

- **采购管理**
  - 供应商管理
  - 采购订单
  - 商品接收
  - 入库库存管理

- **系统设置**
  - 全局配置
  - 用户和权限管理
  - 公司设置
  - 审计日志

### 技术功能
- **多货币系统**
  - 实时转换
  - 带视觉指示器的货币选择器
  - 本地化价格格式

- **OAuth 认证**
  - Google OAuth
  - GitHub OAuth
  - Facebook OAuth
  - 本地认证

- **响应式设计**
  - 移动优先方法
  - 自适应导航
  - 触摸优化组件

## 📁 系统架构

### 目录结构

```
app/
├── components/              # 可重用的 Vue 组件
│   ├── BaseButton.vue      # 自定义基础按钮
│   ├── CurrencySelector.vue # 货币选择器
│   ├── EchooLogo.vue       # 应用程序标志
│   ├── GlobalHeader.vue    # 全局页头
│   ├── ProductCard.vue     # 产品卡片
│   ├── ProductDialog.vue   # 产品对话框
│   └── ThemeToggle.vue     # 主题切换器
├── composables/            # Vue.js 组合式 API
│   ├── useCart.ts         # 购物车逻辑
│   ├── useProducts.ts     # 产品逻辑
│   ├── useTheme.ts        # 主题逻辑
│   └── useUser.ts         # 用户逻辑
├── layouts/                # 应用程序布局
│   ├── admin.vue          # 管理布局
│   ├── auth.vue           # 认证布局
│   ├── main.vue           # 客户主布局
│   └── worker.vue         # 工作人员布局
├── pages/                  # 应用程序页面
│   ├── account.vue        # 账户页面
│   ├── cart.vue           # 购物车页面
│   ├── home.vue           # 首页
│   ├── login.vue          # 登录页面
│   ├── products.vue       # 产品页面
│   └── worker/            # 管理页面
├── services/              # API 服务
│   └── apiService.ts      # 主要 API 服务
├── stores/                # Pinia 存储
│   ├── currencyStore.ts   # 货币存储
│   ├── erpAuthStore.ts    # ERP 认证存储
│   └── serverStore.ts     # 服务器存储
└── types/                 # TypeScript 类型定义
    └── api.ts             # API 类型

middleware/                 # Nuxt 中间件
├── auth.ts                # 认证中间件
└── erpAuth.ts             # ERP 认证中间件

server/                     # Nuxt 服务器
└── api/                   # API 路由
    ├── auth/              # 认证端点
    └── products/          # 产品端点
```

### 认证流程

1. **客户认证**: 客户使用 Nuxt Auth 访问门户
2. **工作人员认证**: 工作人员使用 ERP Auth 访问管理面板
3. **OAuth 集成**: 支持多个 OAuth 提供商

## 🚀 快速开始

### 前置要求

- Node.js >= 18.0.0
- npm >= 8.0.0

### 安装步骤

1. **克隆项目**
   ```bash
   git clone https://github.com/xdfkenny/echoo-customer-portal-main.git
   cd echoo-customer-portal-main
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   ```bash
   cp .env.example .env
   # 编辑 .env 文件以配置必要设置
   ```

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

5. **访问应用程序**
   - 客户门户: http://localhost:3000
   - 管理面板: http://localhost:3000/worker

### 环境变量配置

```bash
# 认证配置
AUTH_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
FACEBOOK_CLIENT_ID=your-facebook-client-id
FACEBOOK_CLIENT_SECRET=your-facebook-client-secret

# 应用程序配置
NUXT_AUTH_ORIGIN=http://localhost:3000
AUTH_URL=http://localhost:3000/api/auth
```

## 📚 API 文档

应用程序与 UName ERP 后端 API 集成:

### 主要端点

#### 认证
- `GET /api/auth/session` - 获取当前会话
- `POST /api/auth/[...auth]` - Auth.js 认证处理器

#### 产品
- `GET /api/products` - 获取产品列表
- `GET /api/products/[id]` - 获取产品详情

#### 状态管理

### Pinia 存储

#### CurrencyStore
```typescript
// 货币处理和转换
const currencyStore = useCurrencyStore()
currencyStore.initialize()
currencyStore.formatAmount(amount)
```

#### ERPAuthStore
```typescript
// 工作人员认证
const erpAuth = useERPAuthStore()
erpAuth.login(credentials)
erpAuth.logout()
```

## ⚙️ 配置

### Nuxt 配置

应用程序使用模块化的 Nuxt 配置:

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: 'app',
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@pinia/nuxt',
    'vuetify-nuxt-module',
    '@vueuse/nuxt',
    '@nuxtjs/device',
    '@nuxt/image',
    '@sidebase/nuxt-auth'
  ]
})
```

### 主题配置

应用程序支持明暗主题:

```typescript
// 使用 useTheme 组合式 API
const { isDark, toggleTheme } = useTheme()
```

### 货币配置

支持多货币和实时转换:

```typescript
// 使用 CurrencyStore
const { currentCurrency, formatAmount } = useCurrencyStore()
```

## 🚀 部署

### 生产构建

```bash
npm run build
```

### 生产预览

```bash
npm run preview
```

### Vercel 部署

1. 将仓库连接到 Vercel
2. 配置环境变量
3. 自动部署

### Docker

```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 👨‍💻 开发指南

### 代码标准

- **TypeScript**: 所有代码都必须有类型
- **Vue 3 Composition API**: 使用组合式 API 语法
- **Pinia**: 用于状态管理
- **Tailwind CSS**: 用于实用样式

### 组件结构

```vue
<template>
  <!-- HTML 模板 -->
</template>

<script setup lang="ts">
// 组件逻辑与 TypeScript
</script>

<style scoped>
/* 组件特定样式 */
</style>
```

### 最佳实践

1. **组合式 API**: 将可重用逻辑提取到组合式 API 中
2. **类型**: 为所有内容使用 TypeScript 类型
3. **组件**: 保持组件小而专注
4. **性能**: 优化图像并使用懒加载

### 测试

```bash
# 运行测试
npm run test

# 运行带覆盖率的测试
npm run test:coverage
```

## 🤝 贡献指南

我们感谢所有贡献！请遵循以下步骤:

1. **Fork** 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 **Pull Request**

### 开发指南

- 遵循现有代码风格
- 为新功能编写测试
- 更新相关文档
- 确保所有测试通过
- 遵循 Conventional Commits 规范

### 问题报告

使用 GitHub Issues 报告问题，请包括:

- 问题的详细描述
- 重现步骤
- 期望行为
- 实际行为
- 环境信息

## 📄 许可证

本项目在 MIT 许可证下获得许可。

## 📞 支持

如有问题或建议，请联系:

- 创建 [GitHub Issue](https://github.com/xdfkenny/echoo-customer-portal-main/issues)
- 向项目维护者发送电子邮件

---

**Echoo 客户门户** - 让客户管理更简单高效！
