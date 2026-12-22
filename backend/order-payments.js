import { createHmac, timingSafeEqual } from 'node:crypto'
import { orderStore } from './order-store.js'

export const onlineCheckout = () => Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET)

async function razorpay(path, body) {
  const credentials = Buffer.from(process.env.RAZORPAY_KEY_ID + ':' + process.env.RAZORPAY_KEY_SECRET).toString('base64')
  const result = await fetch('https://api.razorpay.com/v1/payment_links' + path, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: 'Basic ' + credentials, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(8000),
  })
  if (!result.ok) throw new Error('PAYMENT_PROVIDER_UNAVAILABLE')
  return result.json()
}

function matchesOrder(link, order) {
  return link?.reference_id === order.id && link.currency === 'INR' && link.amount === order.total * 100 &&
    (!order.checkout || order.checkout.id === link.id)
}

export async function paymentLink(order) {
  const path = '?reference_id=' + encodeURIComponent(order.id)
  async function find() {
    const result = await razorpay(path)
    return result.payment_links?.find((link) => matchesOrder(link, order))
  }
  let link = order.checkout ? await razorpay('/' + order.checkout.id) : await find()
  if (!link) {
    try {
      link = await razorpay('', {
        amount: order.total * 100, currency: 'INR', accept_partial: false,
        reference_id: order.id, description: 'Wedding invitation template',
        notify: { sms: false, email: false }, reminder_enable: false,
        ...(process.env.STUDIO_PUBLIC_URL ? {
          callback_url: new URL('/my-orders', process.env.STUDIO_PUBLIC_URL).href,
          callback_method: 'get',
        } : {}),
      })
    } catch (error) {
      link = await find()
      if (!link) throw error
    }
  }
  if (!matchesOrder(link, order) || !/^plink_[A-Za-z0-9]+$/.test(link.id)) throw new Error('PAYMENT_LINK_MISMATCH')
  const url = new URL(link.short_url)
  if (url.protocol !== 'https:' || !['rzp.io', 'razorpay.com'].some((domain) => url.hostname === domain || url.hostname.endsWith('.' + domain))) {
    throw new Error('PAYMENT_LINK_MISMATCH')
  }
  return link
}

export function paidByLink(order, link) {
  if (!matchesOrder(link, order) || link.status !== 'paid' || link.amount_paid !== order.total * 100) return null
  if (order.payment.status === 'paid') return null
  return { status: 'paid', method: 'razorpay', reference: link.id, confirmedAt: new Date().toISOString() }
}

export default async function paymentWebhook(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed.' })
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET
  const signature = request.headers['x-razorpay-signature']
  if (!secret || typeof signature !== 'string' || !/^[a-f0-9]{64}$/i.test(signature)) {
    return response.status(401).json({ error: 'Invalid webhook signature.' })
  }
  try {
    let body = request.body
    if (!Buffer.isBuffer(body)) {
      const chunks = []
      let size = 0
      for await (const chunk of request) {
        size += chunk.length
        if (size > 100000) return response.status(413).json({ error: 'Webhook payload too large.' })
        chunks.push(chunk)
      }
      body = Buffer.concat(chunks)
    }
    const expected = createHmac('sha256', secret).update(body).digest()
    if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) return response.status(401).json({ error: 'Invalid webhook signature.' })
    let event
    try { event = JSON.parse(body.toString('utf8')) } catch { return response.status(400).json({ error: 'Invalid webhook payload.' }) }
    const link = event.payload?.payment_link?.entity
    if (event.event !== 'payment_link.paid' || !/^[a-f0-9]{32}$/.test(link?.reference_id || '')) return response.status(200).json({ ok: true })
    const db = await orderStore()
    const order = await db.get(link.reference_id)
    const payment = order && paidByLink(order, link)
    if (payment && !await db.update({ ...order, payment, revision: order.revision + 1 }, order.revision)) {
      return response.status(503).json({ error: 'Please retry the webhook.' })
    }
    return response.status(200).json({ ok: true })
  } catch {
    return response.status(503).json({ error: 'Could not record the payment. Please retry.' })
  }
}
