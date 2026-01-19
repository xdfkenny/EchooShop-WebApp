import { getProducts } from '../../app/server/utils/products'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const q = query.q?.toString().toLowerCase() || ''
  const products = getProducts()

  if (q) {
    return products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    )
  }

  return products
})
