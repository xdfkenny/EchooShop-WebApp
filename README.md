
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
- **Favorites System**: Save products to your wish list.
- **User Profile**: User account management interface.
- **Smart Search**: Autocomplete search functionality (available on Home page).

## 🛠️ Tech Stack

- **Framework**: [Nuxt 3](https://nuxt.com/) & [Vue 3](https://vuejs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: 
    - [Element Plus](https://element-plus.org/) (Search)
    - [Vue Bits](https://vue-bits.dev/) (Dock)
- **Icons**: [Iconify](https://iconify.design/) (Lucide, Material Symbols)
- **Layout**: [@yeger/vue-masonry-wall](https://github.com/DerYeger/vue-masonry-wall)
- **Animations**: [Motion One](https://motion.dev/)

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

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

## 📁 Project Structure

- `app/components`: Reusable UI components (TheHeader, TheDock, ProductCard, etc.)
- `app/composables`: Shared state logic (useCart, useFavorites)
- `app/pages`: Application routes (index, cart, favorites, user)
- `app/layouts`: Main layout configuration
- `public`: Static assets (logos, icons)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
