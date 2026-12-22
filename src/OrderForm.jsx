import { useEffect, useState } from 'react'
import { formatOrderTotal, orderRequest } from './orders.js'
import { templatePrice } from './templates.js'

export default function OrderForm({ template, onClose }) {
  const [customer, setCustomer] = useState(null)
  const [checking, setChecking] = useState(true)
  const [requestId] = useState(() => crypto.randomUUID())
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [order, setOrder] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    function update(event) { setCustomer(event.detail) }
    window.addEventListener('studio:account', update)
    fetch('/api/accounts', { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => setCustomer(data?.user ?? null))
      .catch(() => {})
      .finally(() => { if (!controller.signal.aborted) setChecking(false) })
    return () => {
      controller.abort()
      window.removeEventListener('studio:account', update)
    }
  }, [])

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const details = Object.fromEntries(new FormData(event.currentTarget))
    setSending(true)
    setError('')
    try {
      setOrder(await orderRequest({ method: 'POST', body: { ...details, templateId: template.id, requestId } }))
    } catch (failure) {
      setError(failure.message)
      if (failure.status === 401) setCustomer(null)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (!sending && event.target === event.currentTarget) onClose() }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="order-heading">
        <button type="button" className="modal-close" aria-label="Close order" disabled={sending} onClick={onClose} />
        <div className="modal-intro">
          <h2 id="order-heading">{order ? 'Order received' : template.name}</h2>
          <p>{order ? 'Track payment and customization in My orders.' : template.price == null ? templatePrice : formatOrderTotal(template.price)}</p>
        </div>
        {order ? (
          <div className="success"><a className="primary-button" href={'/my-orders?order=' + order.id}>Go to My orders</a></div>
        ) : (
          <form onSubmit={submit}>
            <fieldset disabled={sending}>
              <label>Couple names<input name="couple" required maxLength={160} placeholder="Aarohi & Reyansh" /></label>
              <label>Wedding date<input name="date" type="date" required /></label>
              <label>Wedding venue<input name="venue" required maxLength={250} /></label>
              <label>Customization notes<textarea name="notes" maxLength={2000} placeholder="Tell us what you’d like to change" /></label>
            </fieldset>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="form-actions">
              {customer ? <button type="submit" className="primary-button" disabled={sending}>{sending ? 'Placing order…' : 'Place order'}</button> :
                <button type="button" className="primary-button" disabled={checking} onClick={() => window.dispatchEvent(new Event('studio:sign-in'))}>
                  {checking ? 'Checking sign-in…' : 'Sign in to place order'}
                </button>}
            </div>
          </form>
        )}
      </section>
    </div>
  )
}
