import { createOrder } from '../utils/orders'

const parseMultipart = async (event: any) => {
  const form = await readMultipartFormData(event)
  if (!form) return {}

  const payload: Record<string, any> = {}
  for (const part of form) {
    if (!part.name) continue
    if (part.filename) {
      const raw = part.data ?? Buffer.from('')
      const buffer = Buffer.isBuffer(raw) ? raw : Buffer.from(raw as any)
      payload[part.name] = {
        filename: part.filename,
        type: part.type,
        size: buffer.length,
        data: buffer.toString('base64'),
        dataEncoding: 'base64'
      }
      continue
    }
    payload[part.name] = part.data?.toString('utf-8') ?? ''
  }
  return payload
}

const safeJson = (value: string, fallback: any) => {
  try {
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

export default defineEventHandler(async (event) => {
  const contentType = getHeader(event, 'content-type') || ''
  const body =
    contentType.includes('multipart/form-data')
      ? await parseMultipart(event)
      : await readBody(event)

  if (typeof body?.cart === 'string') {
    body.cart = safeJson(body.cart, [])
  }
  if (typeof body?.customer === 'string') {
    body.customer = safeJson(body.customer, {})
  }

  const record = await createOrder(body || {})
  return {
    id: record.id,
    createdAt: record.createdAt,
    method: record.method,
    cart: record.cart,
    total: record.total
  }
})
