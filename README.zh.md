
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
- **收藏夹系统**: 将产品保存到您的愿望清单。
- **用户个人资料**: 用户帐户管理界面。
- **智能搜索**: 自动完成搜索功能（在主页上可用）。

## 🛠️ 技术栈

- **框架**: [Nuxt 3](https://nuxt.com/) & [Vue 3](https://vuejs.org/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
- **UI 组件**: 
    - [Element Plus](https://element-plus.org/) (搜索)
    - [Vue Bits](https://vue-bits.dev/) (Dock)
- **图标**: [Iconify](https://iconify.design/) (Lucide, Material Symbols)
- **布局**: [@yeger/vue-masonry-wall](https://github.com/DerYeger/vue-masonry-wall)
- **动画**: [Motion One](https://motion.dev/)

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

3. 运行开发服务器:
   ```bash
   npm run dev
   ```

4. 在浏览器中打开 `http://localhost:3000`。

## 📁 项目结构

- `app/components`: 可重用的 UI 组件 (TheHeader, TheDock, ProductCard 等)
- `app/composables`: 共享状态逻辑 (useCart, useFavorites)
- `app/pages`: 应用程序路由 (index, cart, favorites, user)
- `app/layouts`: 主要布局配置
- `public`: 静态资产 (Logo, 图标)

## 📄 许可证

本项目是开源的，可在 [MIT 许可证](LICENSE) 下使用。
