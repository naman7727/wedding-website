import { useEffect, useRef, useState } from 'react'
import { getPreviewUrl, templates } from '../src/templates.js'
import { preparePhoto } from './photo-upload.js'
import OrderQueue from './OrderQueue.jsx'
import { formatOrderTotal, orderRequest, paymentStatus } from '../src/orders.js'
import './admin.css'

const editKey = ({ path, kind, slot }) => kind + ':' + path + ':' + (slot ?? '')
const previewDevices = [
  { id: 'desktop', label: 'Desktop' },
  { id: 'tablet', label: 'Tablet', width: 768, height: 1024 },
  { id: 'mobile', label: 'Mobile', width: 390, height: 844 },
]

function draftSignature(template, catalog, edits) {
  const fields = [
    catalog.name || template.name,
    catalog.description || template.description,
    catalog.price === '' || catalog.price == null ? null : Number(catalog.price),
    catalog.stats || template.stats,
    catalog.screenshot || '',
    Boolean(catalog.hidden),
  ]
  const changes = edits.map((edit) => [editKey(edit), edit.original, edit.value])
  changes.sort(([left], [right]) => left.localeCompare(right))
  return JSON.stringify([fields, changes])
}

function photoPreview(value, preview) {
  try {
    const url = new URL(value, new URL(preview, location.origin))
    return ['http:', 'https:'].includes(url.protocol) ? url.href : undefined
  } catch {
    return undefined
  }
}

async function request(path = '', options) {
  const response = await fetch('/api/template-content' + path, options)
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Could not connect to the template backend.')
  return data
}

function TemplateEditor({ template, token, onDraftChange, orderId, onBack }) {
  const [catalog, setCatalog] = useState(null)
  const [edits, setEdits] = useState([])
  const [published, setPublished] = useState(null)
  const [orderStatus, setOrderStatus] = useState('received')
  const [confirmPayment, setConfirmPayment] = useState(false)
  const [mode, setMode] = useState('content')
  const [device, setDevice] = useState(previewDevices[0])
  const [selection, setSelection] = useState(null)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [uploadingPhoto, setUploadingPhoto] = useState(false)
  const [photoError, setPhotoError] = useState('')
  const frame = useRef(null)
  const dialog = useRef(null)
  const photoUpload = useRef(null)
  const dirty = published !== null && catalog !== null && (
    draftSignature(template, catalog, edits) !== draftSignature(template, published.catalog, published.edits) ||
    (orderId && (orderStatus !== published.order.status || confirmPayment))
  )
  const working = saving || downloading || uploadingPhoto

  useEffect(() => () => photoUpload.current?.abort(), [])

  useEffect(() => {
    onDraftChange(dirty || working)
  }, [dirty, working, onDraftChange])

  useEffect(() => {
    const controller = new AbortController()
    const pending = orderId
      ? orderRequest({ id: orderId, token, signal: controller.signal }).then((order) => ({
        order, catalog: { name: order.couple, price: order.total }, edits: order.edits,
      }))
      : request('?id=' + encodeURIComponent(template.id), { signal: controller.signal })
    pending
      .then((data) => {
        setPublished(data)
        setCatalog(data.catalog)
        setEdits(data.edits)
        if (data.order) setOrderStatus(data.order.status)
      })
      .catch((error) => { if (!controller.signal.aborted) setError(error.message) })
    return () => controller.abort()
  }, [template.id, orderId, token])

  useEffect(() => {
    function receive(event) {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return
      if (!working && event.data?.type === 'studio:selection') setSelection(event.data.edit)
      if (event.data?.type === 'studio:results') setResults(event.data)
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [working])

  useEffect(() => {
    if (!selection || !dialog.current || dialog.current.open) return
    dialog.current.showModal()
    dialog.current.querySelector(selection.kind === 'image' ? 'input[type=file]' : 'textarea')?.focus()
  }, [selection])

  function findText(event) {
    event.preventDefault()
    setResults(null)
    frame.current?.contentWindow?.postMessage({ type: 'studio:find', query }, location.origin)
  }

  function reopenEdit(edit) {
    frame.current?.contentWindow?.postMessage({ type: 'studio:locate', path: edit.path }, location.origin)
    setSelection(edit)
  }

  function sendPreviewState() {
    frame.current?.contentWindow?.postMessage({ type: 'studio:state', edits, mode }, location.origin)
  }

  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: 'studio:state', edits, mode }, location.origin)
  }, [edits, mode])

  function update(key, value) {
    setCatalog((current) => ({ ...current, [key]: value }))
    setStatus('')
  }

  function stageEdit(event) {
    event.preventDefault()
    if (!selection.value.trim() || uploadingPhoto) return
    applyEdit(selection)
  }

  function applyEdit(edit) {
    setEdits((current) => {
      const remaining = current.filter((item) => editKey(item) !== editKey(edit))
      return edit.value === edit.original ? remaining : [...remaining, edit]
    })
    setStatus('')
    setResults(null)
    dialog.current.close()
  }

  async function uploadPhoto(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || uploadingPhoto) return
    const controller = new AbortController()
    photoUpload.current = controller
    setPhotoError('')
    setUploadingPhoto(true)
    try {
      const image = await preparePhoto(file)
      if (controller.signal.aborted) return
      const upload = orderId
        ? await orderRequest({ id: orderId, token, method: 'POST', signal: controller.signal, body: { action: 'upload', image } })
        : await request('', {
        method: 'POST',
        signal: controller.signal,
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ image }),
      })
      if (!controller.signal.aborted) applyEdit({ ...selection, value: upload.url })
    } catch (failure) {
      if (!controller.signal.aborted) setPhotoError(failure.message)
    } finally {
      if (photoUpload.current === controller) {
        photoUpload.current = null
        setUploadingPhoto(false)
      }
    }
  }

  async function publish(event) {
    event.preventDefault()
    if (!dirty || working) return
    setSaving(true)
    setStatus('')
    setError('')
    try {
      const saved = orderId
        ? await orderRequest({
          id: orderId, token, method: 'PUT',
          body: { revision: published.order.revision, edits, status: orderStatus, confirmPayment },
        }).then((order) => ({ order, catalog, edits: order.edits }))
        : await request('', {
        method: 'PUT',
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: template.id,
          catalog: { ...catalog, price: catalog.price === '' || catalog.price == null ? null : Number(catalog.price) },
          edits,
        }),
      })
      setPublished(saved)
      setCatalog(saved.catalog)
      setEdits(saved.edits)
      if (saved.order) { setConfirmPayment(false); setOrderStatus(saved.order.status) }
      setStatus(saved.order ? 'Order invitation and status saved.' : 'Published to the catalog and invitation.')
    } catch (failure) {
      setError(failure.message)
    } finally {
      setSaving(false)
    }
  }

  function revertDraft() {
    setCatalog(published.catalog)
    setEdits(published.edits)
    if (published.order) { setOrderStatus(published.order.status); setConfirmPayment(false) }
    setResults(null)
    setError('')
    setStatus('Restored the published version.')
  }

  async function exportZip() {
    setDownloading(true)
    setError('')
    setStatus('Preparing template download…')
    try {
      const { downloadTemplate } = await import('./template-download.js')
      await downloadTemplate(template, catalog, edits, setStatus)
      setStatus('Template ZIP ready. Check your downloads.')
    } catch (failure) {
      setStatus('')
      setError(failure.message)
    } finally {
      setDownloading(false)
    }
  }

  if (!catalog) return <p role="status">{error || 'Loading template…'}</p>

  const preview = getPreviewUrl(template)
  return (
    <div className="admin-editor">
      <form className="admin-panel" onSubmit={publish}>
        {published.order ? (
          <>
            <div className="admin-preview-header"><h2>{published.order.couple}</h2><button type="button" onClick={onBack}>Back to orders</button></div>
            <p>{published.order.templateName} · {published.order.date} · {published.order.venue}</p>
            <p>{published.order.customer.name} · {published.order.customer.email}</p>
            {published.order.notes && <p className="admin-order-notes">{published.order.notes}</p>}
            <p>{formatOrderTotal(published.order.total)} · {paymentStatus(published.order)}</p>
            {published.order.payment.reference && <p>Payment reference {published.order.payment.reference}</p>}
            <fieldset className="admin-catalog-fields" disabled={working}>
              <label>Order status
                <select value={orderStatus} onChange={(event) => { setOrderStatus(event.target.value); setStatus('') }}>
                  {published.order.status !== 'ready' && <>
                    <option value="received">Order received</option>
                    <option value="in_progress">Customization in progress</option>
                  </>}
                  <option value="ready" disabled={published.order.payment.status !== 'paid' && !confirmPayment}>Ready to deliver</option>
                </select>
              </label>
              {published.order.payment.status !== 'paid' && !published.order.checkoutUrl && (
                <label className="admin-checkbox"><input type="checkbox" checked={confirmPayment} onChange={(event) => {
                  setConfirmPayment(event.target.checked)
                  if (!event.target.checked && orderStatus === 'ready') setOrderStatus('in_progress')
                  setStatus('')
                }} /> Confirm payment received</label>
              )}
            </fieldset>
          </>
        ) : <>
        <h2>Catalog card</h2>
        <fieldset className="admin-catalog-fields" disabled={working}>
          <label>Name<input value={catalog.name ?? template.name} maxLength={120} onChange={(event) => update('name', event.target.value)} /></label>
          <label>Description<textarea value={catalog.description ?? template.description} maxLength={500} onChange={(event) => update('description', event.target.value)} /></label>
          <label>Price (₹)<input type="number" min="0" max="10000000" step="1" value={catalog.price ?? ''} placeholder="2999" onChange={(event) => update('price', event.target.value)} /></label>
          <label>Card details<input value={catalog.stats ?? template.stats} maxLength={120} onChange={(event) => update('stats', event.target.value)} /></label>
          <label>Screenshot URL<input value={catalog.screenshot ?? ''} placeholder={template.screenshot || '/template-screenshots/' + template.id + '.webp'} maxLength={2048} onChange={(event) => update('screenshot', event.target.value)} /></label>
          <label className="admin-checkbox"><input type="checkbox" checked={!catalog.hidden} onChange={(event) => update('hidden', !event.target.checked)} /> Show in catalog</label>
        </fieldset>
        </>}
        {edits.length > 0 && (
          <section>
            <h3>Invitation edits ({edits.length})</h3>
            <ul className="admin-edit-list">
              {edits.map((edit) => (
                <li key={editKey(edit)}>
                  {edit.kind === 'image' && <img className="admin-edit-thumbnail" src={photoPreview(edit.value, preview)} alt="" />}
                  <span title={edit.value}>{edit.kind === 'image' ? 'Replacement photo' : edit.value}</span>
                  <button type="button" disabled={working} onClick={() => reopenEdit(edit)}>Edit</button>
                  <button type="button" disabled={working} onClick={() => { setEdits((current) => current.filter((item) => editKey(item) !== editKey(edit))); setStatus('') }}>Remove</button>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="admin-template-actions">
          <button className="admin-primary" type="submit" disabled={working || !dirty}>{saving ? 'Saving…' : orderId ? 'Save order' : 'Publish changes'}</button>
          <button type="button" disabled={working} onClick={exportZip}>{downloading ? 'Preparing ZIP…' : 'Download template ZIP'}</button>
          {dirty && <button type="button" disabled={working} onClick={revertDraft}>Revert draft</button>}
        </div>
        {error && <p role="alert">{error}</p>}
        <p className="admin-hint" role="status">{status || (dirty ? 'Unpublished changes' : 'No unpublished changes')}</p>
      </form>
      <section className="admin-preview admin-panel">
        <div className="admin-preview-header">
          <h2>Invitation editor</h2>
          {!orderId && <a href={preview} target="_blank" rel="noopener noreferrer">Open public preview ↗</a>}
        </div>
        <div className="admin-modes" aria-label="Invitation editing mode">
          {[['content', 'Edit text and photos'], ['link', 'Edit links']].map(([value, label]) => (
            <button key={label} type="button" aria-pressed={mode === value} disabled={working} onClick={() => setMode(value)}>{label}</button>
          ))}
        </div>
        <p className="admin-hint">{mode === 'content' ? 'Open the invitation, then click a name, other text, or a photo to edit it. Publish when your changes are ready.' : 'Click a link in the invitation to edit where it goes.'}</p>
        {mode === 'content' && (
          <div className="admin-text-finder">
            <form onSubmit={findText}>
              <label htmlFor="invitation-text-search">Find invitation text</label>
              <input id="invitation-text-search" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setResults(null) }} placeholder="Search a name, date, or phrase" maxLength={120} required />
              <button type="submit" disabled={!query.trim() || working}>Find text</button>
            </form>
            {results && (
              <>
                <p className="admin-hint" role="status">{results.matches.length ? (results.more ? 'Showing the first 25 matches. Narrow your search for more specific results.' : results.matches.length + (results.matches.length === 1 ? ' match' : ' matches')) : 'No visible matches. Open the relevant invitation section and try again.'}</p>
                {results.matches.length > 0 && (
                  <ul className="admin-text-results">
                    {results.matches.map((edit) => <li key={editKey(edit)}><button type="button" disabled={working} onClick={() => reopenEdit(edit)}>{edit.value.trim()}</button></li>)}
                  </ul>
                )}
              </>
            )}
          </div>
        )}
        <div className="admin-preview-devices" role="group" aria-label="Preview device">
          {previewDevices.map((option) => (
            <button key={option.id} type="button" aria-pressed={device.id === option.id} onClick={() => setDevice(option)}>
              {option.label}{option.width ? ' · ' + option.width + ' px' : ''}
            </button>
          ))}
        </div>
        <div className="admin-preview-viewport">
          <iframe
            title={template.name + ' invitation editor'}
            ref={frame}
            src={getPreviewUrl(template, true)}
            style={{ width: device.width ?? '100%', height: device.height }}
            onLoad={() => { setResults(null); sendPreviewState() }}
          />
        </div>
      </section>
      <dialog ref={dialog} className="admin-dialog" onClose={() => {
        photoUpload.current?.abort()
        photoUpload.current = null
        setUploadingPhoto(false)
        setPhotoError('')
        setSelection(null)
      }}>
        {selection && (
          <form onSubmit={stageEdit} onKeyDown={(event) => {
            if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
              event.preventDefault()
              event.currentTarget.requestSubmit()
            }
          }}>
            <h2>{selection.kind === 'text' ? 'Edit invitation text' : selection.kind === 'image' ? 'Replace photo' : 'Edit link destination'}</h2>
            {selection.kind === 'text' && <div className="admin-original-text"><strong>Original text</strong><p>{selection.original.trim()}</p></div>}
            {selection.kind === 'image' && (
              <div className="admin-photo-upload">
                <img src={photoPreview(edits.find((edit) => editKey(edit) === editKey(selection))?.value ?? selection.original, preview)} alt="Current invitation photo" />
                <label>Choose a photo from your device<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={uploadPhoto} disabled={uploadingPhoto} /></label>
                {uploadingPhoto && <p role="status">Preparing your photo…</p>}
                {photoError && <p role="alert">{photoError}</p>}
              </div>
            )}
            <label>
              {selection.kind === 'text' ? 'Replacement text' : selection.kind === 'image' ? 'Or paste an image URL' : 'URL'}
              <textarea rows={selection.kind === 'image' ? 2 : 4} required maxLength={2500} value={selection.value} disabled={uploadingPhoto} onChange={(event) => setSelection({ ...selection, value: event.target.value })} />
            </label>
            {selection.kind === 'text' && <p className="admin-hint">Ctrl+Enter or ⌘+Enter applies the edit to your draft.</p>}
            <div className="admin-dialog-actions">
              {selection.value !== selection.original && <button type="button" disabled={uploadingPhoto} onClick={() => setSelection({ ...selection, value: selection.original })}>Reset value</button>}
              <button type="button" onClick={() => dialog.current.close()}>Cancel</button>
              <button type="submit" className="admin-primary" disabled={uploadingPhoto || !selection.value.trim()}>Apply to draft</button>
            </div>
          </form>
        )}
      </dialog>
    </div>
  )
}

export default function Admin() {
  const [key, setKey] = useState('')
  const [token, setToken] = useState('')
  const [id, setId] = useState(templates[0].id)
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)
  const [draftAtRisk, setDraftAtRisk] = useState(false)
  const [view, setView] = useState('catalog')
  const [order, setOrder] = useState(null)

  useEffect(() => {
    if (!draftAtRisk) return
    function warn(event) {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [draftAtRisk])

  function leaveEditor() {
    return !draftAtRisk || window.confirm('Leave this editor? Unpublished changes will be lost.')
  }

  function switchView(next) {
    if (view === next || !leaveEditor()) return
    setDraftAtRisk(false)
    setOrder(null)
    setView(next)
  }

  async function signIn(event) {
    event.preventDefault()
    setChecking(true)
    setError('')
    try {
      await request('?admin=1', { headers: { Authorization: 'Bearer ' + key } })
      setToken(key)
      setKey('')
    } catch (failure) {
      setError(failure.message)
    } finally {
      setChecking(false)
    }
  }

  return (
    <main className="studio-admin">
      <header className="admin-header">
        <div><a href="/">← ShubhVivah</a><h1>Template admin</h1></div>
        {token && <button type="button" onClick={() => { if (leaveEditor()) { setDraftAtRisk(false); setToken('') } }}>Sign out</button>}
      </header>
      {token ? (
        <>
          <div className="admin-modes admin-dashboard-tabs" role="group" aria-label="Dashboard section">
            <button type="button" aria-pressed={view === 'catalog'} onClick={() => switchView('catalog')}>Catalog</button>
            <button type="button" aria-pressed={view === 'orders'} onClick={() => switchView('orders')}>Orders</button>
          </div>
          {view === 'orders' ? (order ? (
            <TemplateEditor key={order.id} orderId={order.id} template={templates.find((template) => template.id === order.templateId)} token={token}
              onDraftChange={setDraftAtRisk} onBack={() => { if (leaveEditor()) { setDraftAtRisk(false); setOrder(null) } }} />
          ) : <OrderQueue token={token} onOpen={setOrder} />) : <>
          <label className="admin-picker">Choose a template
            <select value={id} onChange={(event) => { if (leaveEditor()) { setDraftAtRisk(false); setId(event.target.value) } }}>
              {templates.map((template) => <option key={template.id} value={template.id}>{template.name}</option>)}
            </select>
          </label>
          <TemplateEditor key={id} template={templates.find((template) => template.id === id)} token={token} onDraftChange={setDraftAtRisk} />
          </>}
        </>
      ) : (
        <form className="admin-panel admin-login" onSubmit={signIn}>
          <h2>Sign in</h2>
          <label>Admin access key<input required type="password" autoComplete="current-password" value={key} onChange={(event) => setKey(event.target.value)} /></label>
          <button className="admin-primary" type="submit" disabled={checking}>{checking ? 'Checking…' : 'Open dashboard'}</button>
          {error && <p role="alert">{error}</p>}
        </form>
      )}
    </main>
  )
}
