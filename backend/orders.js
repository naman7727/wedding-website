import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { templates, templatePrice, getPreviewUrl } from '../src/templates.js'
import { customerFrom } from './accounts.js'
import { authorized, readStored, serveImage, uploadImage, validateTemplateContent } from './template-content.js'
import { orderStore } from './order-store.js'
import { onlineCheckout, paidByLink, paymentLink } from './order-payments.js'
import { storageErrorCode } from './redis-rest.js'

const pageSize = 20
const orderId = /^[a-f0-9]{32}$/
const checkoutKey = /^[a-f0-9-]{36}$/i
const imageId = /^[a-f0-9]{64}$/
const priceDefault = Number(templatePrice.replace(/\D/g, ''))
const text = (value, limit) => typeof value === 'string' && value.trim().length <= limit ? value.trim() : ''
const fail = (response, status, error) => response.status(status).json({ error })
const imageUrl = (id, image) => '/api/orders?id=' + id + '&image=' + image

function imageSignature(id, image, expires) {
  return createHmac('sha256', process.env.STUDIO_ADMIN_TOKEN).update(id + ':' + image + ':' + expires).digest('hex')
}

function adminImage(id, image) {
  const expires = Math.floor(Date.now() / 1000) + 8 * 60 * 60
  return imageUrl(id, image) + '&expires=' + expires + '&signature=' + imageSignature(id, image, expires)
}

function validImageSignature(id, image, expires, signature) {
  return (process.env.STUDIO_ADMIN_TOKEN || '').length >= 32 &&
    typeof expires === 'string' && /^\d{10}$/.test(expires) && Number(expires) >= Math.floor(Date.now() / 1000) &&
    typeof signature === 'string' && imageId.test(signature) &&
    timingSafeEqual(Buffer.from(signature), Buffer.from(imageSignature(id, image, expires)))
}

function orderImage(id, value) {
  const url = new URL(value, 'https://studio.invalid')
  if (url.origin !== 'https://studio.invalid' || url.pathname !== '/api/orders') return null
  const image = url.searchParams.get('image')
  return url.searchParams.get('id') === id && imageId.test(image || '') ? image : null
}

function view(order, admin, includeEdits = false) {
  const { edits, checkout, ...visible } = order
  if (includeEdits && (admin || order.status === 'ready')) {
    visible.edits = admin ? edits.map((edit) => {
      const image = edit.kind === 'image' && orderImage(order.id, edit.value)
      return image ? { ...edit, value: adminImage(order.id, image) } : edit
    }) : edits
  }
  visible.checkoutUrl = order.payment.status === 'paid' ? null : checkout?.url
  return visible
}

async function newOrder(db, user, body, response) {
  const template = templates.find(({ id }) => id === body.templateId)
  const couple = text(body.couple, 160)
  const venue = text(body.venue, 250)
  const date = text(body.date, 10)
  const notes = text(body.notes, 2000)
  const day = new Date(date + 'T00:00:00Z')
  if (!template || !couple || !venue || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      Number.isNaN(day.valueOf()) || day.toISOString().slice(0, 10) !== date ||
      typeof body.notes !== 'string' || body.notes.trim().length > 2000 ||
      typeof body.requestId !== 'string' || !checkoutKey.test(body.requestId)) {
    return fail(response, 400, 'Enter the couple names, valid wedding date, and venue.')
  }
  const id = createHash('sha256').update(user.id + ':' + body.requestId).digest('hex').slice(0, 32)
  const previous = await db.get(id)
  if (previous) return response.status(200).json(view(previous, false))
  const saved = await readStored(template.id)
  if (saved?.catalog.hidden) return fail(response, 404, 'This template is no longer available.')
  const total = saved?.catalog.price ?? priceDefault
  const order = {
    id, revision: 1, templateId: template.id, templateName: saved?.catalog.name || template.name,
    customer: user, couple, venue, date, notes, total, currency: 'INR',
    status: 'received', createdAt: new Date().toISOString(),
    payment: total === 0 ? { status: 'paid', method: 'complimentary' } : { status: 'unpaid' },
    edits: saved?.edits || [],
  }
  if (!await db.create(order)) return response.status(200).json(view(await db.get(id), false))
  return response.status(201).json(view(order, false))
}

function updatedTemplate(order, body) {
  const result = validateTemplateContent({ id: order.templateId, catalog: {}, edits: body.edits })
  if (!result || !['received', 'in_progress', 'ready'].includes(body.status)) return null
  const edits = result.data.edits.map((edit) => {
    const image = edit.kind === 'image' && orderImage(order.id, edit.value)
    return image ? { ...edit, value: imageUrl(order.id, image) } : edit
  })
  return { edits, status: body.status }
}

export default async function orders(request, response) {
  response.setHeader('Cache-Control', 'no-store')
  const { id, image, expires, signature, preview, offset, admin: adminQuery } = request.query || {}
  const body = request.body || {}
  if (!['GET', 'POST', 'PUT'].includes(request.method)) return fail(response, 405, 'Method not allowed.')
  if (request.method !== 'GET' &&
      (!/^application\/json(?:;|$)/i.test(request.headers['content-type'] || '') || request.headers['sec-fetch-site'] === 'cross-site')) {
    return fail(response, 415, 'Send order updates from the studio.')
  }
  const admin = authorized(request)
  if (adminQuery === '1' && !admin) return fail(response, 401, 'Invalid admin access key.')
  try {
    const signedImage = typeof id === 'string' && orderId.test(id) && typeof image === 'string' &&
      imageId.test(image) && validImageSignature(id, image, expires, signature)
    const customer = admin || signedImage ? null : await customerFrom(request)
    if (!admin && !customer && !signedImage) return fail(response, 401, 'Sign in to view or place an order.')
    const db = await orderStore()
    if (!id && request.method === 'GET') {
      const pageOffset = typeof offset === 'string' && /^\d{1,7}$/.test(offset) ? Number(offset) : 0
      const rows = await db.list(admin ? null : customer.id, pageOffset, pageSize + 1)
      return response.status(200).json({
        orders: rows.slice(0, pageSize).map((order) => view(order, admin)),
        nextOffset: rows.length > pageSize ? pageOffset + pageSize : null,
        paymentInstructions: process.env.ORDER_PAYMENT_INSTRUCTIONS || '',
        onlineCheckout: onlineCheckout(),
      })
    }
    if (!id && request.method === 'POST' && customer) return await newOrder(db, customer, body, response)
    if (typeof id !== 'string' || !orderId.test(id)) return fail(response, 404, 'Order not found.')
    const order = await db.get(id)
    if (!order || (!admin && !signedImage && order.customer.id !== customer.id)) return fail(response, 404, 'Order not found.')
    if (request.method === 'GET' && image !== undefined) {
      if (!admin && !signedImage && (order.status !== 'ready' || !order.edits.some((edit) => edit.kind === 'image' && orderImage(id, edit.value) === image))) {
        return fail(response, 404, 'Photo not found.')
      }
      return await serveImage(image, response, 'order-' + id + '-')
    }
    if (signedImage && !admin && !customer) return fail(response, 401, 'Sign in to view this order.')
    if (request.method === 'GET') {
      if (preview !== undefined) {
        const template = templates.find((item) => item.id === order.templateId)
        if (order.status !== 'ready' || !template || getPreviewUrl(template).split('/')[2] !== preview) {
          return fail(response, 404, 'Invitation is not available.')
        }
        return response.status(200).json({ edits: order.edits })
      }
      return response.status(200).json(view(order, admin, true))
    }
    if (admin && request.method === 'POST' && body.action === 'upload') {
      return await uploadImage(request, response, {
        storageScope: 'order-' + id + '-',
        imageUrl: (asset) => adminImage(id, asset),
      })
    }
    let changes
    if (admin && request.method === 'PUT') {
      if (body.revision !== order.revision) return fail(response, 409, 'This order changed. Refresh it before saving.')
      const draft = updatedTemplate(order, body)
      if (!draft) return fail(response, 400, 'Check the invitation edits and order status.')
      const payment = body.confirmPayment === true && order.payment.status !== 'paid' && !order.checkout
        ? { ...order.payment, status: 'paid', method: 'manual', confirmedAt: new Date().toISOString() }
        : order.payment
      if (draft.status === 'ready' && payment.status !== 'paid') return fail(response, 400, 'Confirm payment before marking the invitation ready.')
      if (order.status === 'ready' && draft.status !== 'ready') return fail(response, 400, 'A delivered order must stay ready.')
      changes = { ...draft, payment }
    } else if (customer && request.method === 'POST' && body.action === 'payment-reference') {
      const reference = text(body.reference, 120)
      if (!reference || order.payment.status === 'paid' || order.checkout) return fail(response, 400, 'A manual payment reference is unavailable for this order.')
      changes = { payment: { status: 'review', method: 'manual', reference } }
    } else if (customer && request.method === 'POST' && body.action === 'checkout') {
      if (!onlineCheckout() || order.payment.status === 'review') return fail(response, 400, 'Online checkout is unavailable for this order.')
      if (order.payment.status === 'paid') return response.status(200).json(view(order, false, true))
      const link = await paymentLink(order)
      if (!['created', 'paid'].includes(link.status)) return fail(response, 409, 'This payment link is no longer active. Contact the studio.')
      changes = { checkout: { id: link.id, url: link.short_url }, payment: paidByLink(order, link) ?? order.payment }
      if (order.checkout?.id === link.id && changes.payment === order.payment) return response.status(200).json(view(order, false, true))
    } else {
      return fail(response, 405, 'Order action is unavailable.')
    }
    const next = { ...order, ...changes, revision: order.revision + 1 }
    if (!await db.update(next, order.revision)) return fail(response, 409, 'This order changed. Refresh it before trying again.')
    return response.status(200).json(view(next, admin, true))
  } catch (error) {
    console.error('Studio orders:', storageErrorCode(error))
    return fail(response, 503, 'The order service is temporarily unavailable.')
  }
}
