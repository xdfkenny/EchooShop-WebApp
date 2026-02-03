
<div align="center">
  <img src="public/logo.png" alt="EchooShop 标志" width="120" />
  <h1>EchooShop</h1>
  <p>
    <b>现代化的移动优先电子商务体验</b>
  </p>
  <p>
    <a href="./README.md">English</a> | <a href="./README.es.md">Español</a> | <a href="./README.zh.md">中文</a>
  </p>
</div>

## 📖 概览

EchooShop 是一个使用 **Nuxt 3** 构建的高级移动优先电子商务 Web 应用程序。它具有极简的设计、流畅的动画以及为移动设备量身定制的无缝用户体验。

### 主要功能

- **移动优先设计**: 针对移动屏幕优化的布局和交互。
- **动态 Dock 导航**: macOS 风格的动画 Dock 栏，可轻松在主页、购物车、收藏夹和用户个人资料之间导航。
- **瀑布流产品网格**: 用于产品列表的美观瀑布流布局。
- **交互式购物车**: 完整的购物车功能（添加、删除、更新数量）。
- **高级结账系统**: 完整的结账流程，包括客户信息、支付方式选择和收据上传。
- **订单管理**: 使用 Upstash Redis 进行持久化订单存储，支持订单历史和跟踪。
- **支付收据上传**: 支持上传"Pago Móvil"交易的支付收据。
- **收藏夹系统**: 将产品保存到您的愿望清单。
- **用户个人资料**: 用户帐户管理界面。
- **智能搜索**: 自动完成搜索功能（在主页上可用）。
- **国际化**: 多语言支持（西班牙语、英语、中文）。
- **PWA 离线模式**: 全功能的离线体验，支持缓存历史记录访问。
- **安全离线验证**: 用于离线订单验证的反欺诈机制。
- **本地 QR 生成**: 即时、支持离线的二维码生成，用于订单提取。
- **安全区域响应式**: 针对现代移动设备（刘海屏/灵动岛支持）优化的用户界面。

## 🛠️ 技术栈

- **框架**: [Nuxt 4](https://nuxt.com/) & [Vue 3](https://vuejs.org/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
- **UI 组件**: 
    - [Element Plus](https://element-plus.org/) (搜索)
    - [Vue Bits](https://vue-bits.dev/) (Dock)
- **图标**: [Iconify](https://iconify.design/) (Lucide, Material Symbols)
- **布局**: [@yeger/vue-masonry-wall](https://github.com/DerYeger/vue-masonry-wall)
- **动画**: [Motion One](https://motion.dev/)
- **状态管理**: [Pinia](https://pinia.vuejs.org/)
- **国际化**: [@nuxtjs/i18n](https://i18n.nuxtjs.org/)
- **存储**: [Upstash Redis](https://upstash.com/) (通过 Vercel KV)
- **PWA**: [@vite-pwa/nuxt](https://vite-pwa-org.netlify.app/)
- **主题**: [@nuxtjs/color-mode](https://color-mode.nuxtjs.org/)

## 🚀以此开始

### 先決條件

- Node.js (推荐 v18+)
- npm 或 yarn

### 安装

1. 克隆仓库:
   ```bash
   git clone https://github.com/your-username/echoo-shop.git
   cd echoo-shop
   ```

2. 安装依赖:
   ```bash
   npm install
   ```

3. 设置环境变量:
   - 在根目录创建 `.env.local` 文件
   - 添加您的 Upstash Redis 凭据(订单存储所需):
     ```bash
     KV_REST_API_URL="your_upstash_redis_url"
     KV_REST_API_TOKEN="your_upstash_redis_token"
     ```
   - 从 [Upstash Console](https://console.upstash.com/) 或 Vercel Dashboard → Storage → Upstash Redis 获取这些值

4. 运行开发服务器:
   ```bash
   npm run dev
   ```

5. 在浏览器中打开 `http://localhost:3000`。

## 📁 项目结构

- `app/components`: 可重用的 UI 组件 (TheHeader, TheDock, ProductCard 等)
- `app/composables`: 共享状态逻辑 (useCart, useFavorites)
- `app/pages`: 应用程序路由 (index, cart, favorites, user)
- `app/layouts`: 主要布局配置
- `public`: 静态资产 (Logo, 图标)

## 📄 许可证

本项目是开源的，可在 [MIT 许可证](LICENSE) 下使用。
