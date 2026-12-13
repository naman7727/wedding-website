import { createHash, randomUUID, timingSafeEqual } from 'node:crypto'
import { mkdir, readFile, readdir, rename, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { getPreviewUrl, templates } from '../src/templates.js'

const ids = new Set(templates.map(({ id }) => id))
const directory = resolve(process.env.TEMPLATE_DATA_DIR || '.template-data')
const storeKey = 'wedding-studio:template-content:v1'
const imageKey = 'wedding-studio:template-image:'
const maxImageBytes = 450 * 1024
const catalogText = { name: 120, description: 500, stats: 120, screenshot: 2048 }

function validUrl(value) {
  if (/^\/(?!\/)[^\\\s]*$/.test(value)) return true
  try {
    return ['https:', 'http:'].includes(new URL(value).protocol)
  } catch {
    return false
  }
}

function validate(body) {
  if (!body || !ids.has(body.id) || !body.catalog || typeof body.catalog !== 'object' || Array.isArray(body.catalog) ||
      !Array.isArray(body.edits) || body.edits.length > 50) return null

  const catalog = {}
  for (const [key, limit] of Object.entries(catalogText)) {
    const value = body.catalog[key]
    if (value === undefined || value === '') continue
    if (typeof value !== 'string' || value.length > limit || !value.trim() ||
        (key === 'screenshot' && !validUrl(value))) return null
    catalog[key] = value.trim()
  }

  const { hidden, price } = body.catalog
  if (hidden !== undefined) {
    if (typeof hidden !== 'boolean') return null
    catalog.hidden = hidden
  }
  if (price !== undefined && price !== null) {
    if (!Number.isInteger(price) || price < 0 || price > 10000000) return null
    catalog.price = price
  }

  const edits = []
  const keys = new Set()
  for (const edit of body.edits) {
    if (!edit || !['text', 'image', 'link'].includes(edit.kind) ||
        typeof edit.path !== 'string' || !/^\d{1,4}(?:\.\d{1,4}){0,39}$/.test(edit.path) ||
        typeof edit.original !== 'string' || !edit.original.trim() || edit.original.length > 2500 ||
        typeof edit.value !== 'string' || edit.value.length > 2500 || !edit.value.trim()) return null
    if (edit.kind === 'text' && (!Number.isInteger(edit.slot) || edit.slot < 0 || edit.slot > 100)) return null
    if (edit.kind !== 'text' && !validUrl(edit.value)) return null
    const key = edit.kind + ':' + edit.path + ':' + (edit.slot ?? '')
    if (keys.has(key)) return null
    keys.add(key)
    edits.push({
      kind: edit.kind, path: edit.path, original: edit.original, value: edit.value,
      ...(edit.kind === 'text' ? { slot: edit.slot } : {}),
    })
  }
  return { id: body.id, data: { catalog, edits } }
}

async function redis(command) {
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + process.env.UPSTASH_REDIS_REST_TOKEN,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error('Template storage request failed')
  const result = await response.json()
  if (result.error) throw new Error('Template storage command failed')
  return result.result
}

const redisConfigured = () => Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)

async function readStored(id) {
  if (redisConfigured()) {
    const raw = await redis(['HGET', storeKey, id])
    return raw ? JSON.parse(raw) : null
  }
  if (process.env.VERCEL) return null
  try {
    return JSON.parse(await readFile(resolve(directory, id + '.json'), 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}

async function listCatalog() {
  if (redisConfigured()) {
    const fields = await redis(['HGETALL', storeKey]) || []
    const catalog = {}
    for (let index = 0; index < fields.length; index += 2) {
      const id = fields[index]
      if (ids.has(id)) catalog[id] = { catalog: JSON.parse(fields[index + 1]).catalog }
    }
    return catalog
  }
  if (process.env.VERCEL) return {}
  const files = await readdir(directory).catch((error) => {
    if (error.code === 'ENOENT') return []
    throw error
  })
  const savedIds = files.filter((file) => file.endsWith('.json')).map((file) => file.slice(0, -5)).filter((id) => ids.has(id))
  const entries = await Promise.all(savedIds.map(async (id) => [id, { catalog: (await readStored(id))?.catalog }]))
  return Object.fromEntries(entries)
}

async function save(id, data) {
  if (redisConfigured()) {
    await redis(['HSET', storeKey, id, JSON.stringify(data)])
    return
  }
  await writeStoredFile(id + '.json', JSON.stringify(data))
}

async function writeStoredFile(filename, data) {
  await mkdir(directory, { recursive: true })
  const temporary = resolve(directory, randomUUID() + '.tmp')
  await writeFile(temporary, data, { mode: 0o600 })
  await rename(temporary, resolve(directory, filename))
}

async function uploadImage(request, response) {
  const encoded = request.body?.image
  if (typeof encoded !== 'string' || encoded.length > Math.ceil(maxImageBytes / 3) * 4) {
    return response.status(400).json({ error: 'Choose an image that can be resized to 450 KB.' })
  }
  const bytes = Buffer.from(encoded, 'base64')
  if (bytes.length < 20 || bytes.length > maxImageBytes || bytes.toString('base64') !== encoded ||
      bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.readUInt32LE(4) !== bytes.length - 8 ||
      bytes.toString('ascii', 8, 12) !== 'WEBP' || !['VP8 ', 'VP8L', 'VP8X'].includes(bytes.toString('ascii', 12, 16))) {
    return response.status(400).json({ error: 'The uploaded file is not a supported WebP image.' })
  }
  const id = createHash('sha256').update(bytes).digest('hex')
  if (redisConfigured()) await redis(['SET', imageKey + id, encoded])
  else await writeStoredFile(id + '.webp', bytes)
  return response.status(201).json({ url: '/api/template-content?image=' + id })
}

async function serveImage(id, response) {
  if (typeof id !== 'string' || !/^[a-f0-9]{64}$/.test(id)) return response.status(404).json({ error: 'Image not found.' })
  let bytes
  if (redisConfigured()) {
    const encoded = await redis(['GET', imageKey + id])
    if (encoded) bytes = Buffer.from(encoded, 'base64')
  } else if (!process.env.VERCEL) {
    bytes = await readFile(resolve(directory, id + '.webp')).catch((error) => {
      if (error.code !== 'ENOENT') throw error
    })
  }
  if (!bytes) return response.status(404).json({ error: 'Image not found.' })
  response.setHeader('Content-Type', 'image/webp')
  response.setHeader('X-Content-Type-Options', 'nosniff')
  response.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
  return response.status(200).end(bytes)
}

function authorized(request) {
  const token = process.env.STUDIO_ADMIN_TOKEN || ''
  const header = request.headers.authorization || ''
  if (token.length < 32 || typeof header !== 'string' || !header.startsWith('Bearer ')) return false
  const actual = Buffer.from(header.slice(7))
  const expected = Buffer.from(token)
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

export default async function templateContent(request, response) {
  response.setHeader('Cache-Control', 'no-store')
  const { id, admin, image } = request.query || {}
  if (!['GET', 'PUT', 'POST'].includes(request.method)) {
    response.setHeader('Allow', 'GET, PUT, POST')
    return response.status(405).json({ error: 'Method not allowed.' })
  }
  if (request.method !== 'GET' || admin === '1') {
    if ((process.env.STUDIO_ADMIN_TOKEN || '').length < 32) return response.status(503).json({ error: 'Set STUDIO_ADMIN_TOKEN to enable the editor.' })
    if (!authorized(request)) return response.status(401).json({ error: 'Invalid admin access key.' })
    if (process.env.VERCEL && !redisConfigured()) return response.status(503).json({ error: 'Configure persistent template storage in Vercel to enable editing.' })
  }

  try {
    if (request.method === 'POST') return await uploadImage(request, response)
    if (request.method === 'GET' && image !== undefined) return await serveImage(image, response)
    if (request.method === 'PUT') {
      const input = validate(request.body)
      if (!input) return response.status(400).json({ error: 'Check the template fields and use full HTTP or HTTPS links for images and links.' })
      await save(input.id, input.data)
      return response.status(200).json(input.data)
    }
    if (id) {
      if (!ids.has(id)) return response.status(404).json({ error: 'Template not found.' })
      const stored = await readStored(id)
      return response.status(200).json(stored || { catalog: {}, edits: [] })
    }
    if (admin === '1') return response.status(200).json({ ok: true })
    if (request.query?.preview) {
      const template = templates.find((item) => getPreviewUrl(item).split('/')[2] === request.query.preview)
      const stored = template && await readStored(template.id)
      return response.status(200).json({ edits: stored?.edits || [] })
    }
    return response.status(200).json({ templates: await listCatalog() })
  } catch {
    return response.status(503).json({ error: 'Template storage is temporarily unavailable.' })
  }
}
