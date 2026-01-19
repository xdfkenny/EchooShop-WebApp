import { getQuery } from 'h3'

const PRODUCTS = [
  { id: 1, name: 'Lámpara Moderna', description: 'Lámpara de escritorio minimalista con brillo ajustable.', price: 45.0, currency: 'EUR', image: '/placeholder.png' },
  { id: 2, name: 'Jarrón de Cerámica', description: 'Jarrón artesanal para tus flores.', price: 32.5, currency: 'EUR', image: '/placeholder.png' },
  { id: 3, name: 'Auriculares Inalámbricos', description: 'Sonido de alta calidad con cancelación de ruido.', price: 129.99, currency: 'EUR', image: '/placeholder.png' },
  { id: 4, name: 'Cuaderno de Cuero', description: 'Cuaderno premium de cuero para tus notas.', price: 24.0, currency: 'EUR', image: '/placeholder.png' },
  { id: 5, name: 'Reloj Inteligente', description: 'Controla tu actividad y recibe notificaciones.', price: 199.0, currency: 'EUR', image: '/placeholder.png' },
  { id: 6, name: 'Taza de Café', description: 'Taza de doble pared para mantener la temperatura.', price: 15.0, currency: 'EUR', image: '/placeholder.png' }
]

export default defineEventHandler((event) => {
  const q = String((getQuery(event) || {}).q || '').trim().toLowerCase()
  if (!q) return PRODUCTS
  return PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
})
