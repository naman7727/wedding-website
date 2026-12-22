import { getPreviewUrl } from './templates.js'

const statusLabels = { received: 'Order received', in_progress: 'Customization in progress', ready: 'Ready to download' }
const paymentLabels = { unpaid: 'Awaiting payment', review: 'Payment under review', paid: 'Payment confirmed' }
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export const formatOrderTotal = (total) => currency.format(total)
export const orderStatus = (order) => statusLabels[order.status]
export const paymentStatus = (order) => paymentLabels[order.payment.status]
export const orderPreview = (template, order) => getPreviewUrl(template) + '&studio-order=' + encodeURIComponent(order.id)

export async function orderRequest({ id, offset, token, body, method = 'GET', signal } = {}) {
  const params = new URLSearchParams()
  if (id) params.set('id', id)
  if (offset) params.set('offset', offset)
  if (token) params.set('admin', '1')
  const headers = {}
  if (token) headers.Authorization = 'Bearer ' + token
  if (body) headers['Content-Type'] = 'application/json'
  const response = await fetch('/api/orders?' + params, {
    method, headers, signal, body: body && JSON.stringify(body),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(data.error || 'The order service is unavailable.')
    error.status = response.status
    throw error
  }
  return data
}
