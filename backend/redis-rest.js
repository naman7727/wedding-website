export function redisCredentials() {
  const { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, KV_REST_API_URL, KV_REST_API_TOKEN } = process.env
  const url = UPSTASH_REDIS_REST_URL?.trim()
  const token = UPSTASH_REDIS_REST_TOKEN?.trim()
  if (url && token) return { url, token }
  if (KV_REST_API_URL?.trim() && KV_REST_API_TOKEN?.trim()) {
    return { url: KV_REST_API_URL.trim(), token: KV_REST_API_TOKEN.trim() }
  }
  return null
}

export async function redis(command) {
  const { url, token } = redisCredentials()
  let endpoint
  try { endpoint = new URL(url) } catch { throw new Error('REDIS_INVALID_REST_URL') }
  if (endpoint.protocol !== 'https:' || endpoint.username || endpoint.password || endpoint.search ||
      endpoint.hash || endpoint.pathname !== '/') throw new Error('REDIS_INVALID_REST_URL')

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
  }).catch(() => { throw new Error('REDIS_CONNECTION_FAILED') })
  if (!response.ok) throw new Error('REDIS_HTTP_' + response.status)
  const data = await response.json().catch(() => null)
  if (!data || data.error || !Object.hasOwn(data, 'result')) throw new Error('REDIS_INVALID_RESPONSE')
  return data.result
}

export function storageErrorCode(error) {
  const code = error?.message || ''
  return /^REDIS_(?:HTTP_\d{3}|INVALID_REST_URL|CONNECTION_FAILED|INVALID_RESPONSE)$/.test(code)
    ? code
    : 'STORAGE_OPERATION_FAILED'
}
