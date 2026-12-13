import { useEffect, useRef, useState } from 'react'
import { getPreviewUrl, templates } from '../src/templates.js'
import { preparePhoto } from './photo-upload.js'
import './admin.css'

const editKey = ({ path, kind, slot }) => kind + ':' + path + ':' + (slot ?? '')

async function request(path = '', options) {
  const response = await fetch('/api/template-content' + path, options)
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Could not connect to the template backend.')
  return data
}

function TemplateEditor({ template, token }) {
  const [catalog, setCatalog] = useState(null)
  const [edits, setEdits] = useState([])
  const [mode, setMode] = useState('')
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

  useEffect(() => () => photoUpload.current?.abort(), [])

  useEffect(() => {
    const controller = new AbortController()
    request('?id=' + encodeURIComponent(template.id), { signal: controller.signal })
      .then((data) => {
        setCatalog(data.catalog)
        setEdits(data.edits)
      })
      .catch((error) => { if (!controller.signal.aborted) setError(error.message) })
    return () => controller.abort()
  }, [template.id])

  useEffect(() => {
    function receive(event) {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return
      if (event.data?.type === 'studio:selection') setSelection(event.data.edit)
      if (event.data?.type === 'studio:results') setResults(event.data)
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [])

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
      const upload = await request('', {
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
    setSaving(true)
    setStatus('')
    setError('')
    try {
      const saved = await request('', {
        method: 'PUT',
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: template.id,
          catalog: { ...catalog, price: catalog.price === '' || catalog.price == null ? null : Number(catalog.price) },
          edits,
        }),
      })
      setCatalog(saved.catalog)
      setEdits(saved.edits)
      setStatus('Published to the catalog and invitation.')
    } catch (failure) {
      setError(failure.message)
    } finally {
      setSaving(false)
    }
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
        <h2>Catalog card</h2>
        <fieldset disabled={saving}>
          <label>Name<input value={catalog.name ?? template.name} maxLength={120} onChange={(event) => update('name', event.target.value)} /></label>
          <label>Description<textarea value={catalog.description ?? template.description} maxLength={500} onChange={(event) => update('description', event.target.value)} /></label>
          <label>Price (₹)<input type="number" min="0" max="10000000" step="1" value={catalog.price ?? ''} placeholder="2999" onChange={(event) => update('price', event.target.value)} /></label>
          <label>Card details<input value={catalog.stats ?? template.stats} maxLength={120} onChange={(event) => update('stats', event.target.value)} /></label>
          <label>Screenshot URL<input value={catalog.screenshot ?? ''} placeholder={'/template-screenshots/' + template.id + '.webp'} maxLength={2048} onChange={(event) => update('screenshot', event.target.value)} /></label>
          <label className="admin-checkbox"><input type="checkbox" checked={!catalog.hidden} onChange={(event) => update('hidden', !event.target.checked)} /> Show in catalog</label>
        </fieldset>
        {edits.length > 0 && (
          <section>
            <h3>Invitation edits ({edits.length})</h3>
            <ul className="admin-edit-list">
              {edits.map((edit) => (
                <li key={editKey(edit)}>
                  <span title={edit.value}>{edit.value}</span>
                  <button type="button" disabled={saving} onClick={() => reopenEdit(edit)}>Edit</button>
                  <button type="button" disabled={saving} onClick={() => { setEdits((current) => current.filter((item) => editKey(item) !== editKey(edit))); setStatus('') }}>Remove</button>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="admin-template-actions">
          <button className="admin-primary" type="submit" disabled={saving || downloading}>{saving ? 'Publishing…' : 'Publish changes'}</button>
          <button type="button" disabled={saving || downloading} onClick={exportZip}>{downloading ? 'Preparing ZIP…' : 'Download template ZIP'}</button>
        </div>
        {error && <p role="alert">{error}</p>}
        {status && <p role="status">{status}</p>}
      </form>
      <section className="admin-preview admin-panel">
        <div className="admin-preview-header">
          <h2>Invitation editor</h2>
          <a href={preview} target="_blank" rel="noopener noreferrer">Open public preview ↗</a>
        </div>
        <div className="admin-modes" aria-label="Invitation editing mode">
          {[['', 'Navigate'], ['text', 'Edit text'], ['image', 'Replace photo'], ['link', 'Edit link']].map(([value, label]) => (
            <button key={label} type="button" aria-pressed={mode === value} disabled={saving} onClick={() => setMode(value)}>{label}</button>
          ))}
        </div>
        <p className="admin-hint">{mode === 'text' ? 'Click text in the preview or search the open invitation below.' : mode ? 'Select an item in the preview to change it.' : 'Open the invitation and go to the section you want to edit.'}</p>
        {mode === 'text' && (
          <div className="admin-text-finder">
            <form onSubmit={findText}>
              <label htmlFor="invitation-text-search">Find invitation text</label>
              <input id="invitation-text-search" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setResults(null) }} placeholder="Search a name, date, or phrase" maxLength={120} required />
              <button type="submit" disabled={!query.trim() || saving}>Find text</button>
            </form>
            {results && (
              <>
                <p className="admin-hint" role="status">{results.matches.length ? (results.more ? 'Showing the first 25 matches. Narrow your search for more specific results.' : results.matches.length + (results.matches.length === 1 ? ' match' : ' matches')) : 'No visible matches. Open the relevant invitation section and try again.'}</p>
                {results.matches.length > 0 && (
                  <ul className="admin-text-results">
                    {results.matches.map((edit) => <li key={editKey(edit)}><button type="button" onClick={() => reopenEdit(edit)}>{edit.value.trim()}</button></li>)}
                  </ul>
                )}
              </>
            )}
          </div>
        )}
        <iframe title={template.name + ' invitation editor'} ref={frame} src={getPreviewUrl(template, true)} onLoad={() => { setResults(null); sendPreviewState() }} />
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
                <img src={new URL(selection.original, new URL(preview, location.origin)).href} alt="Original invitation photo" />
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
        <div><a href="/">← Wedding Website Studio</a><h1>Template admin</h1></div>
        {token && <button type="button" onClick={() => setToken('')}>Sign out</button>}
      </header>
      {token ? (
        <>
          <label className="admin-picker">Choose a template
            <select value={id} onChange={(event) => setId(event.target.value)}>
              {templates.map((template) => <option key={template.id} value={template.id}>{template.name}</option>)}
            </select>
          </label>
          <TemplateEditor key={id} template={templates.find((template) => template.id === id)} token={token} />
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
