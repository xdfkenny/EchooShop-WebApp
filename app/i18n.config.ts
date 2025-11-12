import { defineI18nConfig } from '#i18n'

export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'es',
  messages: {
    en: {
      welcome: {
        title: 'Welcome',
        to: 'to',
        bestPrices: 'Best Prices',
        goodQuality: 'Good Quality',
        startShopping: 'Start your Shopping experience',
        inStore: 'In Store'
      },
      search: {
        placeholder: 'Search products, SKU or category'
      },
      categories: {
        item: 'Cat {number}'
      },
      home: {
        featured: 'Featured'
      },
      product: {
        noDescription: 'No description'
      },
      navigation: {
        home: 'Home',
        cart: 'Cart',
        collection: 'Collection',
        settings: 'Settings'
      }
    },
    es: {
      welcome: {
        title: 'Bienvenido',
        to: 'a',
        bestPrices: 'Mejores Precios',
        goodQuality: 'Buena Calidad',
        startShopping: 'Comienza tu experiencia de compra',
        inStore: 'En Tienda'
      },
      search: {
        placeholder: 'Buscar productos, SKU o categoría'
      },
      categories: {
        item: 'Cat {number}'
      },
      home: {
        featured: 'Destacados'
      },
      product: {
        noDescription: 'Sin descripción'
      },
      navigation: {
        home: 'Inicio',
        cart: 'Carrito',
        collection: 'Colección',
        settings: 'Configuración'
      }
    },
    zh: {
      welcome: {
        title: '欢迎',
        to: '来到',
        bestPrices: '最佳价格',
        goodQuality: '优质',
        startShopping: '开始您的购物体验',
        inStore: '店内'
      },
      search: {
        placeholder: '搜索产品、SKU或类别'
      },
      categories: {
        item: '分类 {number}'
      },
      home: {
        featured: '精选'
      },
      product: {
        noDescription: '无描述'
      },
      navigation: {
        home: '首页',
        cart: '购物车',
        collection: '收藏',
        settings: '设置'
      }
    }
  }
}))
