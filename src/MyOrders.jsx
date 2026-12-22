import { useCallback, useEffect, useRef, useState } from 'react'
import CustomerAccount from './CustomerAccount.jsx'
import { formatOrderTotal, orderPreview, orderRequest, orderStatus, paymentStatus } from './orders.js'
import { templates } from './templates.js'
import './orders.css'

function CustomerOrder({ order, options, onUpdate }) {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const template = templates.find((item) => item.id === order.templateId)
  const paid = order.payment.status === 'paid'

  async function action(task) {
    setBusy(true)
    setMessage('')
    setError('')
    try { await task() }
    catch (failure) { setMessage(''); setError(failure.message) }
    finally { setBusy(false) }
  }

  function checkout(open) {
    return action(async () => {
      const updated = await orderRequest({ id: order.id, method: 'POST', body: { action: 'checkout' } })
      onUpdate(updated)
      if (updated.payment.status === 'paid') setMessage('Payment confirmed.')
      else if (open && updated.checkoutUrl) location.assign(updated.checkoutUrl)
      else setMessage('Payment is still pending.')
    })
  }

  function submitReference(event) {
    event.preventDefault()
    const reference = new FormData(event.currentTarget).get('reference')
    action(async () => {
      const updated = await orderRequest({ id: order.id, method: 'POST', body: { action: 'payment-reference', reference } })
      onUpdate(updated)
      setMessage('Reference sent to the studio for verification.')
    })
  }

  function download() {
    return action(async () => {
      const delivered = await orderRequest({ id: order.id })
      if (delivered.status !== 'ready' || !delivered.edits) throw new Error('This invitation is not ready for download.')
      const { downloadTemplate } = await import('../admin/template-download.js')
      await downloadTemplate(template, { name: order.couple, price: order.total }, delivered.edits, setMessage)
      setMessage('Your invitation ZIP is ready.')
    })
  }

  return (
    <article className="order-panel" id={order.id}>
      <header className="order-summary">
        <div><h2>{order.couple}</h2><p>{order.templateName} · {order.date}</p></div>
        <strong>{formatOrderTotal(order.total)}</strong>
      </header>
      <p>{order.venue}</p>
      <p className="order-status">{orderStatus(order)} · {paymentStatus(order)}</p>
      {!paid && options.onlineCheckout && order.payment.status !== 'review' && (
        <div className="order-actions">
          <button className="primary-button" type="button" disabled={busy} onClick={() => checkout(true)}>{order.checkoutUrl ? 'Open payment link' : 'Pay online'}</button>
          {order.checkoutUrl && <button className="order-button" type="button" disabled={busy} onClick={() => checkout(false)}>Check payment</button>}
        </div>
      )}
      {!paid && !order.checkoutUrl && order.payment.status !== 'review' && (
        <form className="order-reference" onSubmit={submitReference}>
          <p>{options.paymentInstructions || 'If you arranged payment with the studio, submit your transaction reference here.'}</p>
          <label>Payment reference<input name="reference" maxLength={120} required /></label>
          <button className="order-button" disabled={busy}>Send reference</button>
        </form>
      )}
      {order.status === 'ready' && template && (
        <div className="order-actions">
          <a className="order-button" href={orderPreview(template, order)} target="_blank" rel="noopener noreferrer">Preview invitation</a>
          <button className="primary-button" type="button" disabled={busy} onClick={download}>Download invitation ZIP</button>
        </div>
      )}
      {message && <p role="status">{message}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
    </article>
  )
}

export default function MyOrders() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [signedOut, setSignedOut] = useState(false)
  const [busy, setBusy] = useState(true)
  const loadingRequest = useRef(null)

  const load = useCallback(async (offset) => {
    loadingRequest.current?.abort()
    const controller = new AbortController()
    const { signal } = controller
    loadingRequest.current = controller
    try {
      const result = await orderRequest({ offset, signal })
      if (signal.aborted) return
      setError('')
      setSignedOut(false)
      setData((current) => offset && current ? { ...result, orders: [...current.orders, ...result.orders] } : result)
    } catch (failure) {
      if (signal?.aborted) return
      if (failure.status === 401) { setSignedOut(true); setData(null) }
      else setError(failure.message)
    } finally {
      if (!signal?.aborted) setBusy(false)
    }
  }, [])

  useEffect(() => {
    const lifecycle = new AbortController()
    function accountChanged(event) {
      if (event.detail) { setBusy(true); load() }
      else {
        loadingRequest.current?.abort()
        setData(null)
        setSignedOut(true)
        setBusy(false)
      }
    }
    queueMicrotask(() => { if (!lifecycle.signal.aborted) load() })
    window.addEventListener('studio:account', accountChanged)
    return () => {
      lifecycle.abort()
      loadingRequest.current?.abort()
      window.removeEventListener('studio:account', accountChanged)
    }
  }, [load])

  function refresh(offset) { setBusy(true); load(offset) }

  function replace(updated) {
    setData((current) => current && { ...current, orders: current.orders.map((item) => item.id === updated.id ? updated : item) })
  }

  return (
    <main className="orders-page">
      <header className="orders-header">
        <div><a href="/">← Wedding Website Studio</a><h1>My orders</h1></div>
        <CustomerAccount />
      </header>
      {signedOut && <p>Sign in to see your orders and downloads.</p>}
      {busy && !data && <p role="status">Loading orders…</p>}
      {error && <p role="alert" className="form-error">{error}</p>}
      {data && <>
        <button className="order-button" type="button" disabled={busy} onClick={() => refresh()}>Refresh orders</button>
        {data.orders.length === 0 && <p>You haven’t placed an order yet.</p>}
        <div className="orders-list">{data.orders.map((order) => <CustomerOrder key={order.id} order={order} options={data} onUpdate={replace} />)}</div>
        {data.nextOffset !== null && <button className="order-button" type="button" disabled={busy} onClick={() => refresh(data.nextOffset)}>Load more</button>}
      </>}
    </main>
  )
}
