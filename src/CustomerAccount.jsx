import { useEffect, useRef, useState } from 'react'
import './customer-account.css'

export default function CustomerAccount() {
  const dialog = useRef(null)
  const [user, setUser] = useState(null)
  const [action, setAction] = useState('login')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/accounts', { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => { if (data) setUser(data.user) })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  useEffect(() => {
    function signIn() {
      setError('')
      setAction('login')
      if (!dialog.current.open) dialog.current.showModal()
    }
    window.addEventListener('studio:sign-in', signIn)
    return () => window.removeEventListener('studio:sign-in', signIn)
  }, [])

  function open(next) {
    setError('')
    setAction(next)
    dialog.current.showModal()
  }

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, action: user ? 'logout' : action }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'The account service is unavailable.')
      setUser(data.user)
      window.dispatchEvent(new CustomEvent('studio:account', { detail: data.user }))
      dialog.current.close()
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="customer-account">
      {user ? <button type="button" onClick={() => open('login')}>My account</button> : <>
        <button type="button" onClick={() => open('login')}>Sign in</button>
        <button className="account-primary" type="button" onClick={() => open('register')}>Register</button>
      </>}
      <dialog ref={dialog} aria-labelledby="account-heading" onClose={() => dialog.current.querySelector('form')?.reset()} onCancel={(event) => { if (busy) event.preventDefault() }}>
        <button className="account-close" type="button" aria-label="Close" disabled={busy} onClick={() => dialog.current.close()}>×</button>
        <h2 id="account-heading">{user ? 'My account' : action === 'login' ? 'Sign in' : 'Create an account'}</h2>
        <form key={action + (user?.id || '')} onSubmit={submit}>
          {user ? <p>{user.name}<br />{user.email}</p> : <>
            {action === 'register' && <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>}
            <label>Email<input type="email" name="email" autoComplete="email" maxLength={254} required /></label>
            <label>Password<input type="password" name="password" autoComplete={action === 'register' ? 'new-password' : 'current-password'} minLength={action === 'register' ? 10 : undefined} maxLength={128} required /></label>
            {action === 'register' && <p className="account-hint">Use at least 10 characters.</p>}
          </>}
          {error && <p role="alert">{error}</p>}
          <button className="account-primary" type="submit" disabled={busy}>{busy ? 'Please wait…' : user ? 'Sign out' : action === 'register' ? 'Create account' : 'Sign in'}</button>
        </form>
        {!user && <button className="account-switch" type="button" disabled={busy} onClick={() => { setError(''); setAction(action === 'login' ? 'register' : 'login') }}>
          {action === 'login' ? 'Create an account' : 'Already registered? Sign in'}
        </button>}
      </dialog>
    </div>
  )
}
