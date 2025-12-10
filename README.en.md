# Echoo Customer Portal - UName ERP System

<p align="center">
  <a href="https://nuxt.com/" target="blank"><img src="https://nuxt.com/assets/design-kit/logo/icon-green.svg" width="120" alt="Nuxt Logo" /></a>
</p>

<p align="center">
  A modern customer portal web application built with <a href="https://nuxt.com/" target="_blank">Nuxt.js</a> for the UName ERP system.
</p>

---

**📖 Language**: [English](README.en.md) | [Español](README.es.md) | [中文](README.zh.md)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Quick Start](#quick-start)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Development Guide](#development-guide)
- [Deployment](#deployment)
- [Contributing](#contributing)

## 🎯 Overview

Echoo Customer Portal is a modern web application that serves as the customer interface for the UName ERP system. It provides a seamless user experience for product management, order processing, account management, and more, with multi-currency support and responsive design.

### Key Features

- 🛒 **Shopping Portal** - Product catalog with integrated shopping cart
- 💱 **Multi-Currency Support** - Real-time currency conversion with intuitive selector placement
- 📱 **Responsive Design** - Mobile and desktop optimized experience
- 🔐 **Secure Authentication** - Login system with multiple OAuth providers
- 📊 **Dashboard** - Real-time statistics and recent activity
- 🛍️ **Category Management** - Intuitive product category navigation
- 👤 **Account Management** - User profiles and personalized settings
- 🌙 **Dark Mode** - Full support for light and dark themes

## 🛠️ Technology Stack

### Frontend Framework
- **Nuxt.js 4** - Vue.js full-stack web application framework
- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Static typing for JavaScript

### UI and Styling
- **Vuetify** - UI component framework for Vue.js
- **Tailwind CSS** - Utility-first CSS framework
- **@nuxt/icon** - Optimized icon system

### State and Data
- **Pinia** - State management for Vue.js
- **@vueuse/nuxt** - Vue.js composition utilities

### Authentication
- **@sidebase/nuxt-auth** - Nuxt authentication integration
- **@auth/core** - Core authentication library

### Development Tools
- **@nuxtjs/device** - Device detection
- **@nuxt/image** - Image optimization
- **Vercel Speed Insights** - Performance monitoring

## 🏗️ Key Features

### Customer Portal
- **Product Catalog**
  - Product display with images and descriptions
  - Category filtering
  - Product search
  - Support for multiple prices (retail, wholesale, member, box)
  - Stock and new product indicators

- **Shopping Cart**
  - Add/remove cart items
  - Quantity updates
  - Automatic total calculation
  - Multi-currency support

- **Account Management**
  - User profiles
  - Account settings
  - Order history
  - Shipping addresses

### Administrative Panel (Worker)
- **Main Dashboard**
  - Real-time statistics
  - Recent system activity
  - Quick access to main functions
  - System status and metrics

- **Product Management**
  - Create and edit products
  - Category management
  - Inventory control
  - Price configuration
  - Cost management

- **Order Management**
  - Order processing
  - Parked order management
  - Order settlement
  - Order history

- **Customer Management**
  - Customer registration and management
  - Purchase history
  - Credit limits
  - Contact information

- **Purchase Management**
  - Supplier management
  - Purchase orders
  - Goods receipt
  - Inbound inventory management

- **System Settings**
  - Global configurations
  - User and permission management
  - Company settings
  - Audit logs

### Technical Features
- **Multi-Currency System**
  - Real-time conversion
  - Currency selector with visual indicators
  - Localized price formatting

- **OAuth Authentication**
  - Google OAuth
  - GitHub OAuth
  - Facebook OAuth
  - Local authentication

- **Responsive Design**
  - Mobile-first approach
  - Adaptive navigation
  - Touch-optimized components

## 📁 System Architecture

### Directory Structure

```
app/
├── components/              # Reusable Vue components
│   ├── BaseButton.vue      # Custom base button
│   ├── CurrencySelector.vue # Currency selector
│   ├── EchooLogo.vue       # Application logo
│   ├── GlobalHeader.vue    # Global header
│   ├── ProductCard.vue     # Product card
│   ├── ProductDialog.vue   # Product dialog
│   └── ThemeToggle.vue     # Theme toggle
├── composables/            # Vue.js composables
│   ├── useCart.ts         # Cart logic
│   ├── useProducts.ts     # Product logic
│   ├── useTheme.ts        # Theme logic
│   └── useUser.ts         # User logic
├── layouts/                # Application layouts
│   ├── admin.vue          # Admin layout
│   ├── auth.vue           # Authentication layout
│   ├── main.vue           # Main customer layout
│   └── worker.vue         # Worker layout
├── pages/                  # Application pages
│   ├── account.vue        # Account page
│   ├── cart.vue           # Shopping cart page
│   ├── home.vue           # Home page
│   ├── login.vue          # Login page
│   ├── products.vue       # Products page
│   └── worker/            # Administrative pages
├── services/              # API services
│   └── apiService.ts      # Main API service
├── stores/                # Pinia stores
│   ├── currencyStore.ts   # Currency store
│   ├── erpAuthStore.ts    # ERP auth store
│   └── serverStore.ts     # Server store
└── types/                 # TypeScript type definitions
    └── api.ts             # API types

middleware/                 # Nuxt middleware
├── auth.ts                # Authentication middleware
└── erpAuth.ts             # ERP authentication middleware

server/                     # Nuxt server
└── api/                   # API routes
    ├── auth/              # Authentication endpoints
    └── products/          # Product endpoints
```

### Authentication Flow

1. **Customer Authentication**: Customers use Nuxt Auth to access the portal
2. **Worker Authentication**: Workers use ERP Auth for the admin panel
3. **OAuth Integration**: Support for multiple OAuth providers

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 8.0.0

### Installation

1. **Clone the project**
   ```bash
   git clone https://github.com/xdfkenny/echoo-customer-portal-main.git
   cd echoo-customer-portal-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env file with necessary configuration
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Customer Portal: http://localhost:3000
   - Admin Panel: http://localhost:3000/worker

### Environment Variables Configuration

```bash
# Authentication Configuration
AUTH_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
FACEBOOK_CLIENT_ID=your-facebook-client-id
FACEBOOK_CLIENT_SECRET=your-facebook-client-secret

# Application Configuration
NUXT_AUTH_ORIGIN=http://localhost:3000
AUTH_URL=http://localhost:3000/api/auth
```

## 📚 API Documentation

The application integrates with the UName ERP backend API:

### Main Endpoints

#### Authentication
- `GET /api/auth/session` - Get current session
- `POST /api/auth/[...auth]` - Auth.js authentication handler

#### Products
- `GET /api/products` - Get product list
- `GET /api/products/[id]` - Get product details

#### State Management

### Pinia Stores

#### CurrencyStore
```typescript
// Currency handling and conversion
const currencyStore = useCurrencyStore()
currencyStore.initialize()
currencyStore.formatAmount(amount)
```

#### ERPAuthStore
```typescript
// Worker authentication
const erpAuth = useERPAuthStore()
erpAuth.login(credentials)
erpAuth.logout()
```

## ⚙️ Configuration

### Nuxt Configuration

The application uses a modular Nuxt configuration:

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

### Theme Configuration

The application supports light and dark themes:

```typescript
// Using useTheme composable
const { isDark, toggleTheme } = useTheme()
```

### Currency Configuration

Multi-currency support with real-time conversion:

```typescript
// Using CurrencyStore
const { currentCurrency, formatAmount } = useCurrencyStore()
```

## 🚀 Deployment

### Production Build

```bash
npm run build
```

### Production Preview

```bash
npm run preview
```

### Vercel Deployment

1. Connect repository to Vercel
2. Configure environment variables
3. Deploy automatically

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

## 👨‍💻 Development Guide

### Code Standards

- **TypeScript**: All code must be typed
- **Vue 3 Composition API**: Use composition syntax
- **Pinia**: For state management
- **Tailwind CSS**: For utility styles

### Component Structure

```vue
<template>
  <!-- HTML template -->
</template>

<script setup lang="ts">
// Component logic with TypeScript
</script>

<style scoped>
/* Component-specific styles */
</style>
```

### Best Practices

1. **Composables**: Extract reusable logic into composables
2. **Typing**: Use TypeScript types for everything
3. **Components**: Keep components small and focused
4. **Performance**: Optimize images and use lazy loading

### Testing

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage
```

## 🤝 Contributing

We welcome all contributions! Please follow these steps:

1. **Fork** the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Create a **Pull Request**

### Development Guidelines

- Follow existing code style
- Write tests for new features
- Update relevant documentation
- Ensure all tests pass
- Follow Conventional Commits specification

### Issue Reporting

Use GitHub Issues to report problems, please include:

- Detailed problem description
- Reproduction steps
- Expected behavior
- Actual behavior
- Environment information

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For questions or suggestions, please contact:

- Create a [GitHub Issue](https://github.com/xdfkenny/echoo-customer-portal-main/issues)
- Send email to project maintainers

---

**Echoo Customer Portal** - Making customer management simpler and more efficient!
