import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { promisify } from 'node:util'

const derive = promisify(scrypt)
const ttl = 7 * 24 * 60 * 60
const cookieName = 'studio_customer'
const digest = (value) => createHash('sha256').update(value).digest('hex')
const redisPrefix = 'wedding-studio:accounts:'
let database

function redisCredentials() {
  const { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, KV_REST_API_URL, KV_REST_API_TOKEN } = process.env
  if (UPSTASH_REDIS_REST_URL && UPSTASH_REDIS_REST_TOKEN) {
    return { url: UPSTASH_REDIS_REST_URL, token: UPSTASH_REDIS_REST_TOKEN }
  }
  if (KV_REST_API_URL && KV_REST_API_TOKEN) return { url: KV_REST_API_URL, token: KV_REST_API_TOKEN }
  return null
}

async function redis(command) {
  const { url, token } = redisCredentials()
  const response = await fetch(url, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(8000),
  })
  const data = await response.json()
  if (!response.ok || data.error) throw new Error('Account database unavailable')
  return data.result
}

const redisStore = {
  async user(email) {
    return JSON.parse(await redis(['GET', redisPrefix + 'user:' + digest(email)]))
  },
  async create(user) {
    return (await redis(['SET', redisPrefix + 'user:' + digest(user.email), JSON.stringify(user), 'NX'])) === 'OK'
  },
  async session(key) { return JSON.parse(await redis(['GET', redisPrefix + 'session:' + key])) },
  async start(key, user) { await redis(['SET', redisPrefix + 'session:' + key, JSON.stringify(user), 'EX', ttl]) },
  async end(key) { await redis(['DEL', redisPrefix + 'session:' + key]) },
  async attempts(key) {
    return redis(['EVAL', "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],900) end; return n", 1, redisPrefix + 'limit:' + key])
  },
}

async function openLocal() {
  const { DatabaseSync } = await import('node:sqlite')
  const directory = resolve(process.env.ACCOUNTS_DATA_DIR || '.account-data')
  mkdirSync(directory, { recursive: true })
  const db = new DatabaseSync(resolve(directory, 'customers.sqlite'))
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS users (email TEXT PRIMARY KEY, data TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions (key TEXT PRIMARY KEY, data TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL);
  `)
  return {
    user: (email) => JSON.parse(db.prepare('SELECT data FROM users WHERE email=?').get(email)?.data || 'null'),
    create: (user) => db.prepare('INSERT OR IGNORE INTO users VALUES (?, ?)').run(user.email, JSON.stringify(user)).changes === 1,
    session: (key) => JSON.parse(db.prepare('SELECT data FROM sessions WHERE key=? AND expires>?').get(key, Date.now())?.data || 'null'),
    start(key, user) {
      db.prepare('DELETE FROM sessions WHERE expires<=?').run(Date.now())
      db.prepare('INSERT INTO sessions VALUES (?, ?, ?)').run(key, JSON.stringify(user), Date.now() + ttl * 1000)
    },
    end: (key) => db.prepare('DELETE FROM sessions WHERE key=?').run(key),
    attempts(key) {
      const now = Date.now()
      db.prepare('DELETE FROM attempts WHERE expires<=?').run(now)
      return db.prepare(`INSERT INTO attempts VALUES (?, 1, ?)
        ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count`).get(key, now + 900000).count
    },
  }
}

async function store() {
  if (redisCredentials()) return redisStore
  if (process.env.VERCEL) throw new Error('Configure the production account database')
  database ??= openLocal().catch((error) => { database = undefined; throw error })
  return database
}

function cookie(value, age) {
  return cookieName + '=' + value + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + age + (process.env.VERCEL ? '; Secure' : '')
}

export default async function accounts(request, response) {
  response.setHeader('Cache-Control', 'no-store')
  const session = (request.headers.cookie || '').match(/(?:^|;\s*)studio_customer=([a-f0-9]{64})(?:;|$)/)?.[1]
  const action = request.body?.action
  if (!['GET', 'POST'].includes(request.method)) return response.status(405).json({ error: 'Method not allowed.' })
  if (request.method === 'POST' &&
      (!/^application\/json(?:;|$)/i.test(request.headers['content-type'] || '') || request.headers['sec-fetch-site'] === 'cross-site')) {
    return response.status(415).json({ error: 'Send account requests from the studio.' })
  }

  try {
    if (request.method === 'GET' && !session) return response.status(200).json({ user: null })
    if (process.env.VERCEL && !redisCredentials()) {
      console.error('Customer accounts: missing production Redis REST URL and write token.')
      return response.status(503).json({ error: 'Customer accounts are unavailable because the site database has not been connected.' })
    }
    const db = await store()
    if (request.method === 'GET') return response.status(200).json({ user: await db.session(digest(session)) })
    if (action === 'logout') {
      if (session) await db.end(digest(session))
      response.setHeader('Set-Cookie', cookie('', 0))
      return response.status(200).json({ user: null })
    }
    if (!['login', 'register'].includes(action)) return response.status(400).json({ error: 'Unknown account action.' })
    const body = request.body
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const { password } = body
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
        typeof password !== 'string' || password.length > 128 || !password.length ||
        (action === 'register' && (!name || name.length > 100 || password.length < 10))) {
      return response.status(400).json({ error: 'Enter a valid email and password. New accounts need a name and a password of at least 10 characters.' })
    }
    const address = process.env.VERCEL ? request.headers['x-real-ip'] || request.socket?.remoteAddress : request.socket?.remoteAddress
    const count = await db.attempts(digest(address || 'unknown'))
    if (count > 30) return response.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' })
    let record
    if (action === 'register') {
      const salt = randomBytes(16).toString('hex')
      const hash = (await derive(password, salt, 64)).toString('hex')
      record = { id: randomUUID(), name, email, salt, hash, createdAt: new Date().toISOString() }
      if (!await db.create(record)) return response.status(409).json({ error: 'An account already uses this email. Sign in instead.' })
    } else {
      record = await db.user(email)
      const calculated = await derive(password, record?.salt || '00000000000000000000000000000000', 64)
      if (!record || !timingSafeEqual(calculated, Buffer.from(record.hash, 'hex'))) {
        return response.status(401).json({ error: 'Email or password is incorrect.' })
      }
    }
    const user = { id: record.id, name: record.name, email: record.email }
    const next = randomBytes(32).toString('hex')
    if (session) await db.end(digest(session))
    await db.start(digest(next), user)
    response.setHeader('Set-Cookie', cookie(next, ttl))
    return response.status(action === 'register' ? 201 : 200).json({ user })
  } catch {
    console.error('Customer accounts: database operation failed. Check the database connection and write permissions.')
    return response.status(503).json({ error: 'The account database is temporarily unavailable.' })
  }
}
