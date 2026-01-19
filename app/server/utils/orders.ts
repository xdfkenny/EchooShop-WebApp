const orders = new Map<string, any>()

export function createOrder(payload: any) {
  const random = Math.floor(1000 + Math.random() * 9000)
  const id = `ECHO-${random}`
  const record = {
    id,
    createdAt: Date.now(),
    ...payload
  }
  orders.set(id, record)

  // Log order to server console
  try {
    console.log('--- New Order Created (app/server) ---')
    console.log('Order ID:', record.id)
    console.log('Created At:', new Date(record.createdAt).toISOString())
    if (record.method) console.log('Payment Method:', record.method)
    if (record.customer) {
      console.log('Customer:')
      console.log('  Name:', record.customer.name)
      console.log('  Email:', record.customer.email)
      console.log('  WhatsApp:', record.customer.whatsapp)
      console.log('  Cedula:', record.customer.cedula)
      console.log('  Address:', record.customer.address)
    }
    if (record.cart) {
      console.log('Cart Items:')
      for (const it of record.cart) {
        console.log(`  - ${it.name} x${it.quantity} @ ${it.price}`)
      }
    }
    console.log('-------------------------')
  } catch (e) {
    console.error('Failed to log order details', e)
  }

  return record
}

export function getOrder(id: string) {
  return orders.get(id)
}
const orders = new Map<string, any>()

export function createOrder(payload: any) {
  const random = Math.floor(1000 + Math.random() * 9000)
  const id = `ECHO-${random}`
  const record = {
    id,
    createdAt: Date.now(),
    ...payload
  }
  orders.set(id, record)

  // Log order details to the server console for auditing
  try {
    console.log('--- New Order Created ---')
    console.log('Order ID:', record.id)
    console.log('Created At:', new Date(record.createdAt).toISOString())
    if (record.method) console.log('Payment Method:', record.method)
    if (record.customer) {
      console.log('Customer:')
      console.log('  Name:', record.customer.name)
      console.log('  Email:', record.customer.email)
      console.log('  WhatsApp:', record.customer.whatsapp)
      console.log('  Cedula:', record.customer.cedula)
      console.log('  Address:', record.customer.address)
    }
    if (record.cart) {
      console.log('Cart Items:')
      for (const it of record.cart) {
        console.log(`  - ${it.name} x${it.quantity} @ ${it.price}`)
      }
    }
    console.log('-------------------------')
  } catch (e) {
    console.error('Failed to log order details', e)
  }

  return record
}

export function getOrder(id: string) {
  return orders.get(id)
}
