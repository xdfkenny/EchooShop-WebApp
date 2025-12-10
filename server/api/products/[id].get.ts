export default defineEventHandler(async (event) => {
  const productId = getRouterParam(event, 'id')
  
  // Mock product data for development
  const mockProducts = [
    {
      id: '1',
      name: '绿茶瓶装',
      sku: 'GT-001',
      category: '饮料',
      description: 'Premium green tea in a convenient bottle. Fresh and refreshing taste perfect for any time of day.',
      barcode: '1234567890123',
      price: 8.5,
      originalPrice: 10.0,
      discount: 15,
      prices: { retail: 8.5, wholesale: 7.0, box: 80, member: 7.5 },
      inventory: { available: 120, quantity: 150, location: 'A1-B2' },
      images: ['/placeholder.png'],
      weight: '500ml',
      dimensions: { width: 7, height: 20, depth: 7 },
      isNew: true
    },
    {
      id: '2',
      name: '纯牛奶',
      sku: 'MILK-02',
      category: '乳制品',
      description: 'Pure and fresh milk from local farms. Rich in calcium and essential nutrients.',
      barcode: '2345678901234',
      price: 5.0,
      prices: { retail: 5.0, wholesale: 4.2, box: 48, member: 4.5 },
      inventory: { available: 40, quantity: 50, location: 'B2-C3' },
      images: ['/placeholder.png'],
      weight: '1L',
      dimensions: { width: 8, height: 25, depth: 8 },
      isNew: false
    },
    {
      id: '3',
      name: '蛋糕切片',
      sku: 'CK-003',
      category: '糕点',
      description: 'Delicious cake slice made with premium ingredients. Perfect for celebrations or daily treats.',
      barcode: '3456789012345',
      price: 15.0,
      discount: 10,
      prices: { retail: 15.0, wholesale: 12.0, box: 150, member: 13.5 },
      inventory: { available: 25, quantity: 30, location: 'C3-D4' },
      images: ['/placeholder.png'],
      weight: '200g',
      dimensions: { width: 15, height: 8, depth: 15 },
      isNew: false
    },
    {
      id: '4',
      name: '即食面',
      sku: 'NOOD-04',
      category: '方便食品',
      description: 'Quick and delicious instant noodles. Perfect for a satisfying meal in minutes.',
      barcode: '4567890123456',
      price: 3.5,
      prices: { retail: 3.5, wholesale: 3.0, box: 30, member: 3.2 },
      inventory: { available: 300, quantity: 500, location: 'D4-E5' },
      images: ['/placeholder.png'],
      weight: '100g',
      dimensions: { width: 12, height: 15, depth: 8 },
      isNew: false
    }
  ]

  const product = mockProducts.find(p => p.id === productId)

  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Product not found'
    })
  }

  return product
})
