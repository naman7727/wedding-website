import { strFromU8, strToU8, zip } from 'fflate'
import templateFiles from 'virtual:template-files'
import { getPreviewUrl, templatePrice } from '../src/templates.js'

const imageExtensions = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/gif': 'gif',
}
const uploadLimit = 12 * 1024 * 1024

async function downloadFile(url, label) {
  const response = await fetch(url, {
    credentials: url.origin === location.origin ? 'same-origin' : 'omit',
    signal: AbortSignal.timeout(45000),
  }).catch(() => null)
  if (!response?.ok) throw new Error(label)
  return response
}

function pack(files) {
  return new Promise((resolve, reject) => {
    zip(files, { level: 1 }, (error, data) => error ? reject(error) : resolve(data))
  })
}

export async function downloadTemplate(template, catalog, edits, updateStatus) {
  const preview = new URL(getPreviewUrl(template), location.origin)
  const directory = new URL('./', preview)
  const folder = directory.pathname.split('/').at(-2)
  const manifest = templateFiles[folder]
  if (!manifest?.includes('index.html')) throw new Error('Could not find the template files for this invitation.')

  const files = Object.create(null)
  let completed = 0
  for (let index = 0; index < manifest.length; index += 8) {
    await Promise.all(manifest.slice(index, index + 8).map(async (name) => {
      const url = new URL(name.split('/').map(encodeURIComponent).join('/'), directory)
      const response = await downloadFile(url, 'Could not download template file ' + name + '.')
      files[name] = new Uint8Array(await response.arrayBuffer())
      updateStatus('Copying template files (' + (++completed) + '/' + manifest.length + ')…')
    }))
  }

  updateStatus('Adding replacement photos…')
  const packagedImages = new Map()
  async function includeImage(value, hint) {
    const url = new URL(value, preview)
    if (packagedImages.has(url.href)) return packagedImages.get(url.href)
    if (url.origin === directory.origin && url.pathname.startsWith(directory.pathname)) {
      const name = decodeURIComponent(url.pathname.slice(directory.pathname.length))
      if (Object.hasOwn(files, name)) return './' + name
    }

    const missing = 'Could not include ' + hint + '. Upload it in the admin editor or use an image URL that permits downloads, then try again.'
    const response = await downloadFile(url, missing)
    const type = response.headers.get('content-type')?.split(';')[0]
    const ext = imageExtensions[type]
    if (!ext) throw new Error('Use a JPG, PNG, WebP, AVIF, or GIF for ' + hint + '.')
    if (Number(response.headers.get('content-length')) > uploadLimit) throw new Error('Use an image under 12 MB for ' + hint + '.')
    const image = new Uint8Array(await response.arrayBuffer())
    if (image.length > uploadLimit) throw new Error('Use an image under 12 MB for ' + hint + '.')
    const name = 'studio-images/photo-' + (packagedImages.size + 1) + '.' + ext
    files[name] = image
    packagedImages.set(url.href, './' + name)
    return './' + name
  }

  function relocate(value, absoluteOutside = false) {
    const url = new URL(value, preview)
    if (url.origin === directory.origin && url.pathname.startsWith(directory.pathname)) {
      return './' + url.pathname.slice(directory.pathname.length) + url.search + url.hash
    }
    return absoluteOutside ? url.href : value
  }

  const exportedEdits = []
  for (const edit of edits) {
    if (edit.kind === 'text') {
      exportedEdits.push(edit)
      continue
    }
    exportedEdits.push({
      ...edit,
      original: relocate(edit.original),
      value: edit.kind === 'image'
        ? await includeImage(edit.value, 'a replacement photo')
        : relocate(edit.value, true),
    })
  }

  const card = {
    name: catalog.name || template.name,
    description: catalog.description || template.description,
    price: catalog.price === '' || catalog.price == null ? Number(templatePrice.replace(/\D/g, '')) : Number(catalog.price),
    currency: 'INR',
    stats: catalog.stats || template.stats,
    visible: !catalog.hidden,
    screenshot: await includeImage(catalog.screenshot || template.screenshot || '/template-screenshots/' + template.id + '.webp', 'the catalog screenshot'),
  }

  const html = strFromU8(files['index.html'])
  const script = /<script\b[^>]*\bsrc=["']\/invitation-editor\.js["'][^>]*>\s*<\/script>/i
  if (!script.test(html)) throw new Error('This invitation is missing its export script.')
  const json = JSON.stringify(exportedEdits).replace(/</g, '\\u003c')
  files['index.html'] = strToU8(html
    .replace(script, () => '<script type="application/json" id="studio-export-edits">' + json + '</script><script defer src="./studio-invitation.js"></script>'))
  const editor = await downloadFile(new URL('/invitation-editor.js', preview), 'Could not download the invitation runtime.')
  files['studio-invitation.js'] = new Uint8Array(await editor.arrayBuffer())
  const sitePath = 'templates/' + folder
  const launchUrl = './' + sitePath + '/index.html'
  const entries = Object.fromEntries(Object.entries(files).map(([name, bytes]) => [sitePath + '/' + name, bytes]))
  entries['index.html'] = strToU8('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Wedding invitation</title><meta http-equiv="refresh" content="0; url=' + launchUrl + '"></head><body><a href="' + launchUrl + '">Open wedding invitation</a></body></html>')
  entries['template-card.json'] = strToU8(JSON.stringify({ ...card, screenshot: './' + sitePath + '/' + card.screenshot.slice(2) }, null, 2))
  entries['START-HERE.txt'] = strToU8([
    card.name,
    '',
    'Extract the ZIP and publish the extracted folder as the root of a static site. Open index.html.',
    'For a local preview, serve the extracted folder over HTTP as the site root. Some templates use JavaScript modules and will not run by double-clicking index.html.',
    'Invitation text, links and replacement photos are included. The invitation code and studio-images/ folder are under ' + sitePath + '/. The card details are in template-card.json.',
    'Original third-party fonts, media and services still use their existing links. Forms or other features that call an API need the appropriate service on the new host.',
    '',
  ].join('\n'))

  updateStatus('Creating ZIP…')
  const archive = await pack(Object.fromEntries(Object.entries(entries).map(([name, bytes]) => [template.id + '/' + name, bytes])))
  const link = document.createElement('a')
  const url = URL.createObjectURL(new Blob([archive], { type: 'application/zip' }))
  link.href = url
  link.download = template.id + '-edited.zip'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}
