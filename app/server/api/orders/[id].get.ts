import { getOrder } from '../../utils/orders'

export default defineEventHandler((event) => {
  const { id } = event.context.params as { id: string }
  const record = getOrder(id)
  if (!record) {
    throw createError({ statusCode: 404, statusMessage: 'Order not found' })
  }
  return record
})
import { getOrder } from '../../utils/orders'

export default defineEventHandler((event) => {
  const { id } = event.context.params as { id: string }
  const record = getOrder(id)
  if (!record) {
    throw createError({ statusCode: 404, statusMessage: 'Order not found' })
  }
  return record
})
