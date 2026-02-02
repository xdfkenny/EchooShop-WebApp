
class Mutex {
  private _locking = Promise.resolve()

  lock(): Promise<() => void> {
    let unlock: () => void = () => { }
    const next = new Promise<void>(resolve => unlock = resolve)
    const willLock = this._locking.then(() => unlock)
    this._locking = this._locking.then(() => next)
    return willLock
  }

  async dispatch<T>(fn: () => T | PromiseLike<T>): Promise<T> {
    const unlock = await this.lock()
    try {
      return await fn()
    } finally {
      unlock()
    }
  }
}

const orderMutex = new Mutex()

function maskEmail(email: string) {
  const parts = email.split('@')
  if (parts.length < 2) return '***'
  const name = parts[0]
  if (!name) return '***'
  const domain = parts[1]
  const visible = name.length > 2 ? name.substring(0, 2) : name.substring(0, 1)
  return `${visible}***@${domain}`
}

function maskPhone(phone: string) {
  return phone ? `${phone.substring(0, 3)}***${phone.slice(-3)}` : '***'
}

export async function createOrder(payload: any) {
  return orderMutex.dispatch(async () => {
    let id: string

    // Generate a random 6-digit number and prefix it with 'EC'
    // Ensure uniqueness by checking collision against existing orders
    const MAX_ATTEMPTS = 5
    let attempts = 0
    const kv = useStorage('data')

    do {
      attempts++
      if (attempts > MAX_ATTEMPTS) {
        throw new Error(`Unable to generate unique order id after ${MAX_ATTEMPTS} attempts`)
      }
      const random = Math.floor(100000 + Math.random() * 900000)
      id = `EC-${random}`
    } while (await kv.hasItem(`orders:${id}`))

    const record = {
      id,
      createdAt: Date.now(),
      ...payload
    }

    await kv.setItem(`orders:${id}`, record)

    // Log order details to the server console for auditing
    try {
      console.log('--- New Order Created ---')
      console.log('Order ID:', record.id)
      console.log('Created At:', new Date(record.createdAt).toISOString())
      if (record.method) console.log('Payment Method:', record.method)
      if (record.customer) {
        console.log('Customer:')
        // Redacted PII
        if (record.customer.name) console.log('  Name:', '[REDACTED]') // Name is often PII
        if (record.customer.email) console.log('  Email:', maskEmail(record.customer.email))
        if (record.customer.whatsapp) console.log('  WhatsApp:', maskPhone(record.customer.whatsapp))
        if (record.customer.cedula) console.log('  Cedula:', '[REDACTED]')
        if (record.customer.address) console.log('  Address:', '[REDACTED]')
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
  })
}

export async function getOrder(id: string) {
  const kv = useStorage('data')
  return await kv.getItem(`orders:${id}`)
}
