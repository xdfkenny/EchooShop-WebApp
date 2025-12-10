# Echoo 客户门户 - UName ERP 系统

<p align="center">
  <a href="https://nuxt.com/" target="blank"><img src="https://nuxt.com/assets/design-kit/logo/icon-green.svg" width="120" alt="Nuxt Logo" /></a>
</p>

<p align="center">
  一个基于 <a href="https://nuxt.com/" target="_blank">Nuxt.js</a> 构建的现代化客户门户 Web 应用程序，用于 UName ERP 系统。
</p>

---

**📖 语言**: [English](README.en.md) | [Español](README.es.md) | [中文](README.zh.md)**

---

## 📋 目录

- [项目概述](#项目概述)
-[核心功能](#核心功能)
- [技术栈](#技术栈)
- [系统架构](#系统架构)
- [快速开始](#快速开始)
- [配置](#配置)
- [项目结构](#项目结构)
- [开发指南](#开发指南)
- [部署](#部署)
- [路线图](#路线图)
- [贡献](#贡献)

## 🎯 项目概述

Echoo 客户门户是一个综合性的 Web 应用程序，作为 UName ERP 系统的客户界面。它为电子商务操作、客户管理和管理功能提供现代化、流畅的用户体验，具有强大的多货币支持和响应式设计。

### 核心价值主张

- **统一客户体验**：所有客户交互的单一平台
- **多货币操作**：具有直观选择器位置的实时货币转换
- **响应式设计**：从移动设备到台式机的所有设备优化
- **安全认证**：企业级安全，支持多个 OAuth 提供商
- **可扩展架构**：基于现代 Web 技术构建，支持增长
- **一致标题系统**：所有页面统一的全局标题，集成搜索和货币控制

## 🏗️ 核心功能

### 🛍️ 客户门户功能

#### 购物体验
- **产品目录**
  - 带有图像和描述的产品展示
  - 类别过滤和导航
  - 产品搜索功能
  - 支持多个价格层级（零售、批发、会员、盒装）
  - 库存和新产品指标

- **购物车**
  - 添加/删除购物车项目
  - 数量更新
  - 自动总计计算
  - 多货币支持
  - 会话间购物车持久化

- **产品发现**
  - 高级搜索功能
  - 类别浏览和过滤
  - 产品推荐
  - 趋势产品展示
  - 新产品专区

#### 账户管理
- **用户配置文件**
  - 账户设置和首选项
  - OAuth 用户认证
  - 会话管理
  - 个性化仪表板
  - 订单历史和跟踪

#### 客户支持
- **实时聊天集成**
  - 实时客户支持
  - 帮助中心和常见问题
  - 联系表单
  - 订单跟踪和支持

### 🛒 电子商务功能

#### 购物体验
- **产品发现**
  - 高级搜索功能
  - 类别浏览和过滤
  - 产品推荐
  - 趋势产品展示
  - 新产品专区

- **客户支持**
  - 实时聊天集成
  - 帮助中心和常见问题
  - 联系表单
  - 订单跟踪
  - 退货和换货请求

### 🔧 技术功能

#### 多货币系统
- **货币管理**
  - 实时汇率更新（开发使用模拟数据）
  - 多货币定价
  - 自动货币转换
  - 本地化格式
  - 历史汇率跟踪

#### 认证和安全
- **OAuth 集成**
  - 配置了 Google、GitHub、Facebook OAuth 提供商
  - 会话管理
  - API 令牌认证

- **安全功能**
  - HTTPS 强制执行
  - CSRF 保护
  - XSS 预防
  - 数据加密
  - 审计日志

#### 性能和可扩展性
- **优化**
  - 使用 @nuxt/image 进行图像优化
  - 懒加载实现
  - 缓存策略
  - 渐进式 Web 应用功能

- **监控**
  - 使用 Vercel Speed Insights 的性能指标
  - 错误跟踪
  - 用户行为分析
  - 系统健康监控

## 🛠️ 技术栈

### 前端框架
- **Nuxt.js 4** - 具有 SSR/SSG 的全栈 Vue.js 框架
- **Vue 3** - 具有 Composition API 的渐进式 JavaScript 框架
- **TypeScript** - 静态类型以增强开发体验

### UI/UX 框架
- **Vuetify** - Material Design 组件框架
- **Tailwind CSS** - 用于快速开发的实用优先 CSS 框架
- **@nuxt/icon** - 具有多个图标集的优化图标系统

### 状态管理
- **Pinia** - 直观、类型安全的状态管理
- **@vueuse/nuxt** - Vue 组合实用程序集合

### 认证和安全
- **@sidebase/nuxt-auth** - Nuxt 的认证模块
- **@auth/core** - 核心认证库
- **OAuth 集成** - 多提供商支持

### 开发工具
- **@nuxtjs/device** - 设备检测和适配
- **@nuxt/image** - 优化的图像处理
- **Vercel Speed Insights** - 性能监控

### 测试和质量
- **TypeScript** - 类型安全
- **pinia-plugin-persistedstate** - 状态持久化

## 📁 系统架构

### 项目结构

```
echoo-customer-portal-main/
├── app/                      # 主应用程序目录
│   ├── components/            # 可重用的 Vue 组件
│   │   ├── BaseButton.vue    # 自定义基础按钮组件
│   │   ├── CurrencySelector.vue # 多货币选择器
│   │   ├── EchooLogo.vue     # 应用程序徽标
│   │   ├── GlobalHeader.vue   # 站点范围标题
│   │   ├── IconLogo.vue      # 图标徽标变体
│   │   ├── ProductCard.vue    # 产品显示卡片
│   │   ├── ProductDialog.vue  # 产品详情模态框
│   │   └── ThemeToggle.vue   # 暗/亮主题切换器
│   ├── composables/          # Vue 组合函数
│   │   ├── useCart.ts       # 购物车逻辑
│   │   ├── useProducts.ts   # 产品管理逻辑
│   │   ├── useTheme.ts      # 主题管理逻辑
│   │   └── useUser.ts       # 用户管理逻辑
│   ├── layouts/             # 页面布局模板
│   │   ├── auth.vue         # 认证页面布局
│   │   ├── blank.vue        # 空白布局
│   │   └── main.vue         # 客户导向布局
│   ├── pages/               # 应用程序页面
│   │   ├── account.vue      # 用户账户管理
│   │   ├── account-settings.vue # 账户设置页面
│   │   ├── cart.vue         # 购物车
│   │   ├── chat.vue         # 客户支持聊天
│   │   ├── checkout.vue     # 结账流程
│   │   ├── collection.vue    # 产品收藏
│   │   ├── coupons.vue      # 优惠券管理
│   │   ├── home/            # 主页目录
│   │   │   └── index.vue   # 主页
│   │   ├── landing.vue      # 着陆页
│   │   ├── login.vue       # 用户登录
│   │   ├── products.vue     # 产品列表
│   │   ├── register.vue     # 用户注册
│   │   ├── setting.vue      # 用户设置
│   │   ├── index.vue        # 根页面
│   │   ├── product/         # 产品详情页面
│   │   │   └── [id].vue   # 动态产品页面
│   │   └── products/        # 产品类别页面
│   │       └── categories.vue # 产品类别
│   ├── services/            # API 服务层
│   │   └── apiService.ts   # 主 API 客户端
│   ├── stores/             # Pinia 状态存储
│   │   ├── currencyStore.ts # 货币管理
│   │   └── serverStore.ts  # 服务器状态
│   └── types/              # TypeScript 类型定义
│       └── api.ts          # API 响应类型
├── middleware/             # Nuxt 中间件
│   └── auth.ts            # 认证中间件
├── server/                 # 服务器端代码
│   └── api/              # API 路由
│       ├── auth/          # 认证端点
│       │   ├── [...auth].ts # Auth.js 处理程序
│       │   └── session.get.ts # 会话端点
│       ├── products/      # 产品端点
│       │   └── [id].get.ts  # 产品详情 API
│       └── products.get.ts # 产品列表 API
├── public/                # 静态资源
│   ├── favicon.ico        # 站点图标
│   ├── icon.png          # 应用程序图标
│   ├── logo.png          # 徽标文件
│   ├── placeholder.png    # 默认产品图像
│   └── robots.txt        # SEO 机器人文件
├── .gitignore            # Git 忽略规则
├── nuxt.config.ts        # Nuxt 配置
├── OAUTH_SETUP.md        # OAuth 设置指南
├── package-lock.json      # 依赖锁定文件
├── package.json          # 项目依赖
├── README.md             # 主文档
├── README.en.md          # 英文文档
├── README.es.md          # 西班牙文文档
├── README.zh.md          # 中文文档
├── tailwind.config.js     # Tailwind 配置
└── tsconfig.json         # TypeScript 配置
```

### 认证架构

```
┌─────────────────┐
│   客户         │
│   门户         │
└─────────┬───────┘
          │
          │ Nuxt Auth
          │
          ▼
┌─────────────────┐
│ 会话存储       │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│   后端 API     │
│   (UName ERP)  │
└─────────────────┘
```

### 数据流架构

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   前端         │    │   API 层       │    │   数据库       │
│   (Vue/Nuxt)   │◄──►│   (Nuxt 服务器)│◄──►│  (PostgreSQL)  │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          │ Pinia 存储          │ API 服务            │ 表
          │                      │                      │
          ▼                      ▼                      ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ 货币存储       │    │ 产品服务       │    │ 产品           │
│ 服务器存储     │    │ 订单服务       │    │ 订单           │
│ 用户存储       │    │ 用户服务       │    │ 用户           │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 快速开始

### 先决条件

- **Node.js** >= 18.0.0
- **npm** >= 8.0.0
- **Git** 用于版本控制
- **现代 Web 浏览器**（Chrome、Firefox、Safari、Edge）

### 安装和设置

1. **克隆存储库**
   ```bash
   git clone https://github.com/xdfkenny/echoo-customer-portal-main.git
   cd echoo-customer-portal-main
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **环境配置**
   ```bash
   # 复制环境模板
   cp .env.example .env
   
   # 编辑 .env 文件进行配置
   nano .env
   ```

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

5. **访问应用程序**
   - **客户门户**: http://localhost:3000
   - **API 文档**: http://localhost:3000/api-docs

### 环境变量

```bash
# 应用程序配置
NUXT_PUBLIC_APP_NAME="Echoo 客户门户"
NUXT_PUBLIC_APP_VERSION="1.0.0"

# 认证配置
AUTH_SECRET=your-super-secret-jwt-key
NUXT_AUTH_ORIGIN=http://localhost:3000
AUTH_URL=http://localhost:3000/api/auth

# OAuth 提供商
GOOGLE_CLIENT_ID=your-google-oauth-client-id
GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret
GITHUB_CLIENT_ID=your-github-oauth-client-id
GITHUB_CLIENT_SECRET=your-github-oauth-client-secret
FACEBOOK_CLIENT_ID=your-facebook-oauth-client-id
FACEBOOK_CLIENT_SECRET=your-facebook-oauth-client-secret

# ERP 后端配置
ERP_API_URL=http://localhost:3001
ERP_API_KEY=your-erp-api-key

# 数据库配置（如果使用本地数据库）
DATABASE_URL=postgresql://username:password@localhost:5432/dbname

# 邮件配置
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# 文件存储配置
STORAGE_PROVIDER=local # 或 's3', 'cloudinary'
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-s3-bucket
```

## ⚙️ 配置

### Nuxt 配置

应用程序使用带有多个模块的综合 Nuxt 配置：

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: 'app',
  
  modules: [
    '@nuxtjs/tailwindcss',    // Tailwind CSS 集成
    '@nuxt/icon',             // 图标系统
    '@pinia/nuxt',            // 状态管理
    'vuetify-nuxt-module',    // UI 组件
    '@vueuse/nuxt',           // Vue 实用程序
    '@nuxtjs/device',         // 设备检测
    '@nuxt/image',            // 图像优化
    '@sidebase/nuxt-auth'      // 认证
  ],
  
  // 认证配置
  auth: {
    origin: process.env.NUXT_AUTH_ORIGIN,
    isEnabled: true,
    baseURL: process.env.AUTH_URL,
    provider: { type: 'authjs' }
  },
  
  // 运行时配置
  runtimeConfig: {
    // 仅服务器端密钥
    authSecret: process.env.AUTH_SECRET,
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
    githubClientSecret: process.env.GITHUB_CLIENT_SECRET,
    facebookClientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    
    // 公共客户端配置
    public: {
      authUrl: process.env.AUTH_URL,
      googleClientId: process.env.GOOGLE_CLIENT_ID,
      githubClientId: process.env.GITHUB_CLIENT_ID,
      facebookClientId: process.env.FACEBOOK_CLIENT_ID
    }
  }
})
```

### 主题配置

应用程序支持多个主题：

```typescript
// Composables/useTheme.ts
export const useTheme = () => {
  const isDark = ref(false)
  
  const toggleTheme = () => {
    isDark.value = !isDark.value
    // 应用主题到文档
    document.documentElement.classList.toggle('dark', isDark.value)
    // 持久化首选项
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  }
  
  const initTheme = () => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    isDark.value = savedTheme === 'dark' || (!savedTheme && prefersDark)
    document.documentElement.classList.toggle('dark', isDark.value)
  }
  
  return { isDark, toggleTheme, initTheme }
}
```

## 📚 开发指南

### 代码标准和最佳实践

#### 组件开发
```vue
<template>
  <div class="component-wrapper">
    <h2>{{ title }}</h2>
    <p>{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  description?: string
}

const props = withDefaults(defineProps<Props>(), {
  description: '默认描述'
})

// 计算属性
const formattedTitle = computed(() => props.title.toUpperCase())

// 方法
const handleClick = () => {
  console.log('组件被点击')
}
</script>

<style scoped>
.component-wrapper {
  @apply p-4 border rounded-lg;
}
</style>
```

#### API 服务模式
```typescript
// Services/apiService.ts
export class ApiService {
  private baseURL: string
  
  constructor() {
    this.baseURL = process.env.NUXT_PUBLIC_API_URL || '/api'
  }
  
  async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`
    
    const defaultOptions: RequestOptions = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${await this.getAuthToken()}`
      }
    }
    
    const response = await fetch(url, { ...defaultOptions, ...options })
    
    if (!response.ok) {
      throw new Error(`API 错误: ${response.statusText}`)
    }
    
    return response.json()
  }
  
  // 特定 API 方法
  async getProducts(params?: ProductFilters): Promise<Product[]> {
    return this.request<Product[]>('/products', { 
      method: 'GET',
      body: JSON.stringify(params) 
    })
  }
}
```

#### 使用 Pinia 进行状态管理
```typescript
// Stores/productStore.ts
export const useProductStore = defineStore('product', () => {
  // 状态
  const products = ref<Product[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  
  // Getters
  const availableProducts = computed(() => 
    products.value.filter(p => p.inventory.available > 0)
  )
  
  const productsByCategory = computed(() => {
    const grouped: Record<string, Product[]> = {}
    products.value.forEach(product => {
      const category = product.category.name
      if (!grouped[category]) grouped[category] = []
      grouped[category].push(product)
    })
    return grouped
  })
  
  // Actions
  const fetchProducts = async () => {
    loading.value = true
    error.value = null
    
    try {
      const apiService = new ApiService()
      products.value = await apiService.getProducts()
    } catch (err) {
      error.value = err instanceof Error ? err.message : '未知错误'
    } finally {
      loading.value = false
    }
  }
  
  return {
    // 状态
    products: readonly(products),
    loading: readonly(loading),
    error: readonly(error),
    
    // Getters
    availableProducts,
    productsByCategory,
    
    // Actions
    fetchProducts
  }
})
```

## 🚀 部署

### 生产构建过程

```bash
# 为生产构建
npm run build

# 预览生产构建
npm run preview

# 生成静态站点（如果适用）
npm run generate
```

### Docker 部署

```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# 仅在需要时安装依赖
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --only=production

# 仅在需要时重建源代码
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# 生产映像，复制所有文件并运行 nuxt
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nuxt

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nuxt:nodejs /app/.output ./.output
COPY --from=builder --chown=nuxt:nodejs /app/package.json ./package.json

USER nuxt

EXPOSE 3000

ENV PORT=3000
ENV HOST=0.0.0.0

CMD ["node", ".output/server/index.mjs"]
```

### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - AUTH_SECRET=${AUTH_SECRET}
      - NUXT_AUTH_ORIGIN=${NUXT_AUTH_ORIGIN}
    env_file:
      - .env
    depends_on:
      - redis
      - postgres

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  postgres:
    image: postgres:15-alpine
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_DB=${DB_NAME}
      - POSTGRES_USER=${DB_USER}
      - POSTGRES_PASSWORD=${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  redis_data:
  postgres_data:
```

### Vercel 部署

```json
// vercel.json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nuxt",
  "functions": {
    "server/api/**/*.ts": {
      "runtime": "nodejs18.x"
    }
  },
  "env": {
    "NUXT_PUBLIC_API_URL": "@api-url",
    "AUTH_SECRET": "@auth-secret"
  }
}
```

## 🗺️ 路线图

### 🚀 当前开发（2024 年第四季度）

#### ✅ 已完成功能
- [x] 带产品目录的基本客户门户
- [x] 购物车功能
- [x] 使用模拟数据的多货币支持
- [x] OAuth 用户认证
- [x] 产品管理系统
- [x] 订单处理工作流
- [x] 客户管理
- [x] 库存跟踪
- [x] 响应式设计实现
- [x] 带集成控件的全局标题系统
- [x] 高级导航组件（面包屑、返回按钮）
- [x] 无障碍功能（跳过导航、键盘导航）
- [x] 用户反馈通知系统
- [x] 最近查看产品跟踪
- [x] 分析集成
- [x] 主题切换功能

#### 🔄 进行中
- [ ] 高级搜索和过滤
- [ ] 实时通知
- [ ] 移动应用开发
- [ ] 性能优化
- [ ] 增强的安全功能

### 🎯 即将推出的功能（2025 年第一季度）

#### 🛍️ 电子商务增强
- [ ] **高级产品推荐**
  - AI 驱动的推荐引擎
  - 协同过滤
  - 基于行为的建议
  - "购买此商品的顾客还购买"部分

- [ ] **增强的结账体验**
  - 回访客户的一键结账
  - 多支付网关（Stripe、PayPal、Apple Pay）
  - 先买后付选项
  - 客人结账优化
  - 订单跟踪集成

#### 📱 移动应用程序
- [ ] **React Native 移动应用**
  - iOS 和 Android 原生应用
  - 订单推送通知
  - 离线模式支持
  - 生物识别认证
  - 基于位置的服务

- [ ] **渐进式 Web 应用 (PWA)**
  - 可安装的 Web 应用
  - 离线功能
  - 后台同步
  - 推送通知
  - 应用程序般体验

#### 🤝 高级功能
- [ ] **多供应商市场**
  - 第三方卖家集成
  - 卖家管理仪表板
  - 佣金管理
  - 卖家评分和评论
  - 统一的运输体验

- [ ] **高级分析**
  - 实时销售分析
  - 客户行为跟踪
  - 转换漏斗分析
  - A/B 测试框架
  - 预测分析仪表板

### 🎨 用户体验改进（2025 年第二季度）

#### 🌐 国际化
- [ ] **多语言支持**
  - 西班牙语、中文、法语、德语、日语
  - RTL 语言支持
  - 自动语言检测
  - 本地化内容管理
  - 货币和日期格式

#### ♿ 可访问性和包容性
- [ ] **WCAG 2.1 AA 合规**
  - 屏幕阅读器优化
  - 键盘导航
  - 高对比度主题
  - 可调字体大小
  - 语音命令支持

### 🔧 技术增强（2025 年第三季度）

#### 🚀 性能和可扩展性
- [ ] **边缘计算集成**
  - CDN 优化
  - 边缘渲染
  - 地理负载均衡
  - 减少延迟
  - 改进的全球性能

- [ ] **微服务架构**
  - 服务分解
  - API 网关实现
  - 服务网格
  - 容器编排
  - 水平扩展能力

#### 🔒 安全和合规
- [ ] **高级安全功能**
  - 零信任架构
  - 高级威胁检测
  - 静态和传输中数据加密
  - GDPR、CCPA 合规
  - 定期安全审计

### 📈 成功指标和 KPI

#### 技术指标
- **性能**: < 2 秒页面加载时间
- **可用性**: 99.9% 正常运行时间
- **安全**: 零关键漏洞
- **可扩展性**: 处理 10 倍流量增长
- **移动**: 95+ Google PageSpeed 分数

#### 业务指标
- **转换率**: > 3% 行业平均
- **客户保留**: > 80% 年度保留
- **用户满意度**: > 4.5/5 评分
- **收入增长**: 25% 同比增长
- **市场扩张**: 每年 5 个新区域

## 🤝 贡献

我们欢迎所有形式的贡献！无论是报告错误、建议功能，还是提交代码更改，我们都重视您的输入。

### 如何贡献

1. **分叉存储库**
   ```bash
   git fork https://github.com/xdfkenny/echoo-customer-portal-main.git
   ```

2. **克隆您的分叉**
   ```bash
   git clone https://github.com/your-username/echoo-customer-portal-main.git
   cd echoo-customer-portal-main
   ```

3. **创建功能分支**
   ```bash
   git checkout -b feature/amazing-feature
   ```

4. **进行更改**
   - 遵循现有代码风格
   - 为新功能编写测试
   - 根据需要更新文档

5. **提交更改**
   ```bash
   git commit -m 'feat: 添加惊人功能'
   ```

6. **推送到您的分支**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **创建拉取请求**
   - 提供更改的清晰描述
   - 链接相关问题
   - 包含 UI 更改的屏幕截图

### 开发指南

- **代码风格**: 遵循现有的 TypeScript 和 Vue 3 模式
- **测试**: 为所有新功能编写测试
- **文档**: 更新 README 和内联文档
- **性能**: 考虑性能影响
- **可访问性**: 确保 UI 更改的 WCAG 合规

### 问题报告

报告问题时，请包括：

- **环境**: 操作系统、浏览器、Node.js 版本
- **重现步骤**: 详细的重现步骤
- **预期行为**: 您预期发生的情况
- **实际行为**: 实际发生的情况
- **屏幕截图**: 如果适用，包括屏幕截图

## 📄 许可证

本项目在 [MIT 许可证](LICENSE) 下获得许可。

## 📞 支持和联系

有关问题、支持或建议：

- **GitHub Issues**: [创建问题](https://github.com/xdfkenny/echoo-customer-portal-main/issues)
- **Discord 社区**: [加入我们的 Discord](https://discord.gg/echoo)
- **电子邮件**: <support@echoo.com>
- **文档**: [在线文档](https://docs.echoo.com)

---

**Echoo 客户门户** - 用现代电子商务解决方案赋能企业！🚀

由 Echoo 团队用 ❤️ 制作
