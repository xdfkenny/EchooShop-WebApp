// Use Nitro storage for persistence (Vercel KV in prod, FS in dev if configured, or memory fallback)
const storage = useStorage('data')

export async function createOrder(payload: any) {
  let id: string
  let attempts = 0

  // Generate a random 6-digit number and prefix it with 'EC'
  // Ensure uniqueness by checking collision
  do {
    const random = Math.floor(100000 + Math.random() * 900000)
    id = `EC-${random}`
    attempts++
  } while (await storage.hasItem(`orders:${id}`) && attempts < 5)

  const record = {
    id,
    createdAt: Date.now(),
    ...payload
  }

  // Save to storage
  await storage.setItem(`orders:${id}`, record)

  // Log order details
  try {
    const items = record.cart?.map((i: any) => `${i.name} (x${i.quantity})`).join(', ') || 'No items'
    const customer = record.customer ? `${record.customer.name} | ${record.customer.whatsapp || record.customer.email}` : 'Unknown Customer'
    console.log(`[NEW ORDER] ID: ${record.id} | Customer: ${customer} | Products: ${items}`)
  } catch (e) {
    console.error('Failed to log order details', e)
  }

  return record
}

export async function getOrder(id: string) {
  return await storage.getItem(`orders:${id}`)
}
