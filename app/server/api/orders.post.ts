import { createOrder } from '../utils/orders'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const record = await createOrder(body || {})
  return { id: record.id }
})
