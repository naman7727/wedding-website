import { useEffect, useState } from 'react'
import { formatOrderTotal, orderRequest, orderStatus, paymentStatus } from '../src/orders.js'

export default function OrderQueue({ token, onOpen }) {
  const [rows, setRows] = useState([])
  const [offset, setOffset] = useState(null)
  const [busy, setBusy] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    orderRequest({ token, signal: controller.signal }).then((result) => {
      setRows(result.orders)
      setOffset(result.nextOffset)
    }).catch((failure) => {
      if (!controller.signal.aborted) setError(failure.message)
    }).finally(() => {
      if (!controller.signal.aborted) setBusy(false)
    })
    return () => controller.abort()
  }, [token])

  async function load(next) {
    setBusy(true)
    setError('')
    try {
      const result = await orderRequest({ token, offset: next })
      setRows((current) => next ? [...current, ...result.orders] : result.orders)
      setOffset(result.nextOffset)
    } catch (failure) {
      setError(failure.message)
    } finally { setBusy(false) }
  }

  return (
    <section className="admin-panel">
      <div className="admin-preview-header"><h2>Customer orders</h2><button type="button" disabled={busy} onClick={() => load(0)}>Refresh</button></div>
      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Loading orders…</p>}
      {!busy && !error && rows.length === 0 && <p>No customer orders yet.</p>}
      <ul className="admin-order-list">
        {rows.map((order) => <li key={order.id}>
          <div><strong>{order.couple}</strong><p>{order.templateName} · {order.date}</p><p>{orderStatus(order)} · {paymentStatus(order)}</p></div>
          <strong>{formatOrderTotal(order.total)}</strong>
          <button type="button" onClick={() => onOpen(order)}>Open order</button>
        </li>)}
      </ul>
      {offset !== null && <button type="button" disabled={busy} onClick={() => load(offset)}>Load more</button>}
    </section>
  )
}
