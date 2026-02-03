
<div align="center">
  <img src="public/logo.png" alt="EchooShop Logo" width="120" />
  <h1>EchooShop</h1>
  <p>
    <b>A Modern Mobile-First E-Commerce Experience</b>
  </p>
  <p>
    <a href="./README.md">English</a> | <a href="./README.es.md">Español</a> | <a href="./README.zh.md">中文</a>
  </p>
</div>

## 📖 Overview

EchooShop is a premium, mobile-first e-commerce web application built with **Nuxt 3**. It features a minimalistic design, smooth animations, and a seamless user experience tailored for mobile devices.

### Key Features

- **Mobile-First Design**: Optimized layouts and interactions for mobile screens.
- **Dynamic Dock Navigation**: macOS-style animated dock for easy navigation between Home, Cart, Favorites, and User Profile.
- **Masonry Product Grid**: Aesthetic waterfall layout for product listings.
- **Interactive Cart**: Full cart functionality with state management (add, remove, update quantities).
- **Advanced Checkout System**: Complete checkout flow with customer information, payment method selection, and receipt upload.
- **Order Management**: Persistent order storage using Upstash Redis with order history and tracking.
- **Payment Receipt Upload**: Support for uploading payment receipts for "Pago Móvil" transactions.
- **Favorites System**: Save products to your wish list.
- **User Profile**: User account management interface.
- **Smart Search**: Autocomplete search functionality (available on Home page).
- **Internationalization**: Multi-language support (Spanish, English, Chinese).
- **PWA Offline Mode**: Fully functional offline experience with cached history access.
- **Secure Offline Validation**: Anti-spoofing mechanism for offline order verification.
- **Local QR Generation**: Instant, offline-capable QR code generation for order pickup.
- **Safe Area Reactive**: Optimized UI for modern mobile devices (notch/dynamic island support).

## 🛠️ Tech Stack

- **Framework**: [Nuxt 4](https://nuxt.com/) & [Vue 3](https://vuejs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: 
    - [Element Plus](https://element-plus.org/) (Search)
    - [Vue Bits](https://vue-bits.dev/) (Dock)
- **Icons**: [Iconify](https://iconify.design/) (Lucide, Material Symbols)
- **Layout**: [@yeger/vue-masonry-wall](https://github.com/DerYeger/vue-masonry-wall)
- **Animations**: [Motion One](https://motion.dev/)
- **State Management**: [Pinia](https://pinia.vuejs.org/)
- **Internationalization**: [@nuxtjs/i18n](https://i18n.nuxtjs.org/)
- **Storage**: [Upstash Redis](https://upstash.com/) (via Vercel KV)
- **PWA**: [@vite-pwa/nuxt](https://vite-pwa-org.netlify.app/)
- **Theme**: [@nuxtjs/color-mode](https://color-mode.nuxtjs.org/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/echoo-shop.git
   cd echoo-shop
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Create a `.env.local` file in the root directory
   - Add your Upstash Redis credentials (required for order storage):
     ```bash
     KV_REST_API_URL="your_upstash_redis_url"
     KV_REST_API_TOKEN="your_upstash_redis_token"
     ```
   - Get these values from [Upstash Console](https://console.upstash.com/) or Vercel Dashboard → Storage → Upstash Redis

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000` in your browser.

## 📁 Project Structure

- `app/components`: Reusable UI components (TheHeader, TheDock, ProductCard, etc.)
- `app/composables`: Shared state logic (useCart, useFavorites)
- `app/pages`: Application routes (index, cart, favorites, user)
- `app/layouts`: Main layout configuration
- `public`: Static assets (logos, icons)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
