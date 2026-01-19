export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const q = query.q?.toString().toLowerCase() || ''

  // Helper to get cookie
  const cookies = parseCookies(event)
  const lang = query.lang?.toString() || cookies['i18n_redirected'] || 'es'

  const productsData = [
    {
      id: 1,
      name: { es: 'Camiseta Básica de Algodón', en: 'Basic Cotton T-Shirt', zh: '基础棉T恤' },
      price: 15.99,
      image: 'https://placehold.co/400x400/png?text=Camiseta',
      description: { es: 'Camiseta suave y cómoda, 100% algodón.', en: 'Soft and comfortable t-shirt, 100% cotton.', zh: '柔软舒适的T恤，100%棉。' },
      category: { es: 'Ropa', en: 'Clothing', zh: '服装' }
    },
    {
      id: 2,
      name: { es: 'Pantalones Vaqueros Slim', en: 'Slim Fit Jeans', zh: '修身牛仔裤' },
      price: 39.99,
      image: 'https://placehold.co/400x400/png?text=Vaqueros',
      description: { es: 'Vaqueros de corte moderno y ajustado.', en: 'Modern slim fit jeans.', zh: '现代修身牛仔裤。' },
      category: { es: 'Ropa', en: 'Clothing', zh: '服装' }
    },
    {
      id: 3,
      name: { es: 'Zapatillas Deportivas', en: 'Sports Sneakers', zh: '运动鞋' },
      price: 59.99,
      image: 'https://placehold.co/400x400/png?text=Zapatillas',
      description: { es: 'Ideales para correr o uso diario.', en: 'Ideal for running or daily use.', zh: '适合跑步 or 日常使用。' },
      category: { es: 'Calzado', en: 'Footwear', zh: '鞋类' }
    },
    {
      id: 4,
      name: { es: 'Chaqueta de Cuero', en: 'Leather Jacket', zh: '皮夹克' },
      price: 89.99,
      image: 'https://placehold.co/400x400/png?text=Chaqueta',
      description: { es: 'Estilo clásico y duradero.', en: 'Classic and durable style.', zh: '经典耐用的风格。' },
      category: { es: 'Ropa', en: 'Clothing', zh: '服装' }
    },
    {
      id: 5,
      name: { es: 'Reloj de Pulsera', en: 'Wrist Watch', zh: '腕表' },
      price: 120.00,
      image: 'https://placehold.co/400x400/png?text=Reloj',
      description: { es: 'Elegante y resistente al agua.', en: 'Elegant and water resistant.', zh: '优雅且防水。' },
      category: { es: 'Accesorios', en: 'Accessories', zh: '配饰' }
    },
    {
      id: 6,
      name: { es: 'Gorra de Béisbol', en: 'Baseball Cap', zh: '棒球帽' },
      price: 12.50,
      image: 'https://placehold.co/400x400/png?text=Gorra',
      description: { es: 'Protección solar con estilo.', en: 'Stylish sun protection.', zh: '时尚防晒。' },
      category: { es: 'Accesorios', en: 'Accessories', zh: '配饰' }
    },
    {
      id: 7,
      name: { es: 'Mochila Urbana', en: 'Urban Backpack', zh: '城市背包' },
      price: 35.00,
      image: 'https://placehold.co/400x400/png?text=Mochila',
      description: { es: 'Espaciosa y con compartimento para laptop.', en: 'Spacious with laptop compartment.', zh: '宽敞，带笔记本电脑隔层。' },
      category: { es: 'Accesorios', en: 'Accessories', zh: '配饰' }
    },
    {
      id: 8,
      name: { es: 'Bufanda de Lana', en: 'Wool Scarf', zh: '羊毛围巾' },
      price: 18.00,
      image: 'https://placehold.co/400x400/png?text=Bufanda',
      description: { es: 'Mantente abrigado en invierno.', en: 'Keep warm in winter.', zh: '冬季保暖。' },
      category: { es: 'Ropa', en: 'Clothing', zh: '服装' }
    }
  ]

  const products = productsData.map(p => ({
    ...p,
    name: (p.name as any)[lang] || (p.name as any)['es'],
    description: (p.description as any)[lang] || (p.description as any)['es'],
    category: (p.category as any)[lang] || (p.category as any)['es']
  }))

  if (q) {
    return products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    )
  }

  return products
})
