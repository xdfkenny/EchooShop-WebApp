import { createOrder } from '../utils/orders'

export default defineEventHandler(async (event) => {
  const body = await readMultipartFormData(event)
  if (!body) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid form data' })
  }

  const payload: any = {}

  body.forEach((part) => {
    if (part.name === 'cart') payload.cart = JSON.parse(part.data.toString())
    if (part.name === 'customer') payload.customer = JSON.parse(part.data.toString())
    if (part.name === 'method') payload.method = part.data.toString()
    if (part.name === 'paymentProof') {
      payload.paymentProof = {
        filename: part.filename,
        type: part.type,
        size: part.data.length,
      }
    }
  })

  const record = await createOrder(payload)

  const sanitizedRecord = {
    id: record.id,
    createdAt: record.createdAt,
    method: record.method,
    cart: record.cart,
    paymentProof: record.paymentProof ? { type: record.paymentProof.type } : null
  }

  return sanitizedRecord
})
