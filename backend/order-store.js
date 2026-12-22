import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { redis, redisCredentials } from './redis-rest.js'

const records = 'wedding-studio:orders:v1'
const timeline = records + ':timeline'
const customerTimeline = (owner) => timeline + ':' + owner
let localStore

const redisStore = {
  async get(id) {
    return JSON.parse(await redis(['HGET', records, id]))
  },
  async create(order) {
    return Boolean(await redis(['EVAL', `
      if redis.call('HSETNX', KEYS[1], ARGV[1], ARGV[2]) == 0 then return 0 end
      redis.call('ZADD', KEYS[2], ARGV[3], ARGV[1])
      redis.call('ZADD', KEYS[3], ARGV[3], ARGV[1])
      return 1
    `, 3, records, timeline, customerTimeline(order.customer.id), order.id, JSON.stringify(order), Date.parse(order.createdAt)]))
  },
  async list(owner, offset, count) {
    const ids = await redis(['ZREVRANGE', owner ? customerTimeline(owner) : timeline, offset, offset + count - 1]) || []
    if (!ids.length) return []
    return (await redis(['HMGET', records, ...ids])).filter(Boolean).map(JSON.parse)
  },
  async update(order, previousRevision) {
    return Boolean(await redis(['EVAL', `
      local previous = redis.call('HGET', KEYS[1], ARGV[1])
      if not previous or cjson.decode(previous).revision ~= tonumber(ARGV[2]) then return 0 end
      redis.call('HSET', KEYS[1], ARGV[1], ARGV[3])
      return 1
    `, 1, records, order.id, previousRevision, JSON.stringify(order)]))
  },
}

async function openLocal() {
  const { DatabaseSync } = await import('node:sqlite')
  const directory = resolve(process.env.ACCOUNTS_DATA_DIR || '.account-data')
  mkdirSync(directory, { recursive: true })
  const db = new DatabaseSync(resolve(directory, 'customers.sqlite'))
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS studio_orders (
      id TEXT PRIMARY KEY, owner TEXT NOT NULL, created TEXT NOT NULL, revision INTEGER NOT NULL, data TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS order_owner_created ON studio_orders(owner, created);
  `)
  return {
    get: (id) => JSON.parse(db.prepare('SELECT data FROM studio_orders WHERE id=?').get(id)?.data || 'null'),
    create: (order) => db.prepare('INSERT OR IGNORE INTO studio_orders VALUES (?, ?, ?, ?, ?)').run(
      order.id, order.customer.id, order.createdAt, order.revision, JSON.stringify(order),
    ).changes === 1,
    list(owner, offset, count) {
      const rows = owner
        ? db.prepare('SELECT data FROM studio_orders WHERE owner=? ORDER BY created DESC, id DESC LIMIT ? OFFSET ?').all(owner, count, offset)
        : db.prepare('SELECT data FROM studio_orders ORDER BY created DESC, id DESC LIMIT ? OFFSET ?').all(count, offset)
      return rows.map((row) => JSON.parse(row.data))
    },
    update: (order, previousRevision) => db.prepare('UPDATE studio_orders SET revision=?, data=? WHERE id=? AND revision=?').run(
      order.revision, JSON.stringify(order), order.id, previousRevision,
    ).changes === 1,
  }
}

export async function orderStore() {
  if (redisCredentials()) return redisStore
  if (process.env.VERCEL) throw new Error('Set up the production Redis database.')
  localStore ??= openLocal().catch((error) => { localStore = undefined; throw error })
  return localStore
}
