import { getOrder } from '../../utils/orders'

export default defineEventHandler(async (event) => {
  const { id } = event.context.params as { id: string }
  const record = await getOrder(id)
  if (!record) {
    throw createError({ statusCode: 404, statusMessage: 'Order not found' })
  }
  return record
})
