import { createOrder } from '../utils/orders'

export default defineEventHandler(async (event) => {
  const body = await readMultipartFormData(event)
  if (!body) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid form data' })
  }

  const payload: any = {}

  // Parse fields
  body.forEach((part) => {
    if (part.name === 'cart') payload.cart = JSON.parse(part.data.toString())
    if (part.name === 'customer') payload.customer = JSON.parse(part.data.toString())
    if (part.name === 'method') payload.method = part.data.toString()
    if (part.name === 'paymentProof') {
      payload.paymentProof = {
        filename: part.filename,
        type: part.type,
        size: part.data.length,
        // In a real app, you would save part.data (Buffer) to storage here
      }
    }
  })

  const record = await createOrder(payload)

  // Sanitize response to prevent PII exposure
  // We explicitly select only the fields safe for the client/storage
  const sanitizedRecord = {
    id: record.id,
    createdAt: record.createdAt,
    method: record.method,
    cart: record.cart,
    // paymentProof metadata is safe, but typically we just need the status
    paymentProof: record.paymentProof ? { type: record.paymentProof.type } : null
  }

  return sanitizedRecord
})
