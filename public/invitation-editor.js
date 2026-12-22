(() => {
  const exportData = document.getElementById('studio-export-edits')
  const orderId = new URLSearchParams(location.search).get('studio-order')
  const preview = location.pathname.split('/')[2]
  if (!preview && !exportData) return
  const editing = !exportData && window.parent !== window && new URLSearchParams(location.search).get('studio-editor') === '1'
  let edits = exportData ? JSON.parse(exportData.textContent) : []
  let mode = ''
  let queued = false
  let hovered
  const applied = new Map()

  const keyOf = ({ path, kind, slot }) => kind + ':' + path + ':' + (slot ?? '')
  const elementAt = (path) => path.split('.').reduce((element, index) => element?.children[Number(index)], document.body)
  const pathOf = (element) => {
    const path = []
    while (element && element !== document.body) {
      const parent = element.parentElement
      if (!parent) return ''
      path.unshift(Array.prototype.indexOf.call(parent.children, element))
      element = parent
    }
    return path.join('.')
  }

  function targetFor(edit, element) {
    if (edit.kind === 'text') {
      const node = element?.childNodes[edit.slot]
      if (node?.nodeType !== Node.TEXT_NODE) return null
      return { node, read: () => node.data, write: (value) => { node.data = value } }
    }
    const image = edit.kind === 'image'
    if (element?.tagName !== (image ? 'IMG' : 'A')) return null
    const attr = image ? 'src' : 'href'
    const responsiveSource = image ? element.getAttribute('srcset') : null
    const loading = image ? element.getAttribute('loading') : null
    const pictureSources = image && element.parentElement?.tagName === 'PICTURE'
      ? [...element.parentElement.querySelectorAll('source[srcset]')].map((source) => [source, source.getAttribute('srcset')])
      : []
    return {
      node: element,
      read: () => element.getAttribute(attr),
      write: (value) => {
        if (image) {
          element.removeAttribute('srcset')
          element.setAttribute('loading', 'eager')
          pictureSources.forEach(([source]) => source.removeAttribute('srcset'))
        }
        element.setAttribute(attr, value)
      },
      restore: () => {
        element.setAttribute(attr, edit.original)
        if (responsiveSource) element.setAttribute('srcset', responsiveSource)
        if (image) {
          if (loading) element.setAttribute('loading', loading)
          else element.removeAttribute('loading')
          pictureSources.forEach(([source, srcset]) => source.setAttribute('srcset', srcset))
        }
      },
    }
  }

  function apply() {
    queued = false
    const desired = new Map(edits.map((edit) => [keyOf(edit), edit]))
    for (const [key, state] of applied) {
      const edit = desired.get(key)
      if (edit?.value === state.value && edit.original === state.original) continue
      if (state.target.node.isConnected && state.target.read() === state.value) {
        if (state.target.restore) state.target.restore()
        else state.target.write(state.original)
      }
      applied.delete(key)
    }

    for (const [key, edit] of desired) {
      const target = targetFor(edit, elementAt(edit.path))
      const current = target?.read()
      const matched = current === edit.original || (
        exportData && current && edit.kind !== 'text' &&
        normalizeLink(current) === normalizeLink(edit.original)
      )
      if (!matched || edit.original === edit.value) continue
      target.write(edit.value)
      applied.set(key, { ...edit, target })
    }
  }

  function normalizeLink(value) {
    try { return new URL(value, document.baseURI).href }
    catch { return value }
  }

  function scheduleApply() {
    if (queued || (!edits.length && !applied.size)) return
    queued = true
    requestAnimationFrame(apply)
  }

  function start() {
    new MutationObserver(scheduleApply).observe(document.body, {
      childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['src', 'href', 'srcset'],
    })
    if (exportData) {
      scheduleApply()
      return
    }
    if (editing) return
    const endpoint = orderId ? '/api/orders?id=' + encodeURIComponent(orderId) : '/api/template-content'
    fetch(endpoint + (orderId ? '&' : '?') + 'preview=' + encodeURIComponent(preview))
      .then((response) => response.ok ? response.json() : {})
      .then((data) => {
        edits = data.edits || []
        scheduleApply()
      })
      .catch(() => {})
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true })
  else start()

  if (!editing) return

  const highlight = document.createElement('style')
  highlight.textContent = '[data-studio-selection]{outline:3px solid #c74383!important;outline-offset:2px!important;cursor:crosshair!important}'
  document.head.append(highlight)

  function selectableText(node) {
    return node?.nodeType === Node.TEXT_NODE && node.data.trim() &&
      !node.parentElement?.closest('script, style, textarea, option, title')
  }

  function selectAt(event) {
    const element = event.target
    if (!(element instanceof Element)) return null
    if (mode === 'link') return { kind: 'link', element: element.closest('a[href]') }
    if (mode !== 'content') return null
    const image = element.closest('img')
    if (image) return { kind: 'image', element: image }

    // Keep invitation entrances, menus and form controls usable in the editor.
    if (element.closest('a[href], button, input, select, label, textarea, summary, [role="button"], [contenteditable]')) return null

    const point = document.caretRangeFromPoint?.(event.clientX, event.clientY)?.startContainer
    const direct = [...element.childNodes].find(selectableText)
    const node = selectableText(point) && element.contains(point) ? point : direct
    if (node) return { kind: 'text', element: node.parentElement, slot: Array.prototype.indexOf.call(node.parentElement.childNodes, node) }

    // Some templates draw a decorative frame on top of the photo.
    if (element.closest('svg')) {
      const framedPhoto = document.elementsFromPoint(event.clientX, event.clientY).find((item) => item.matches('img'))
      if (framedPhoto) return { kind: 'image', element: framedPhoto }
    }
    return null
  }

  function mark(element) {
    if (element === hovered) return
    hovered?.removeAttribute('data-studio-selection')
    hovered = element
    hovered?.setAttribute('data-studio-selection', '')
  }

  function describe(selection, kind) {
    if (!selection?.element) return null
    const path = pathOf(selection.element)
    if (!path) return null
    const locator = { kind, path, slot: selection.slot }
    const current = targetFor(locator, selection.element)?.read()
    if (!current?.trim() || current.length > 2500) return null
    const prior = edits.find((edit) => keyOf(edit) === keyOf(locator) && edit.value === current)
    return { ...locator, original: prior?.original ?? current, value: current }
  }

  function findText(query) {
    const matches = []
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node && matches.length < 26; node = walker.nextNode()) {
      if (!selectableText(node) || !node.data.toLocaleLowerCase().includes(query)) continue
      const element = node.parentElement
      const style = getComputedStyle(element)
      if (!element.getClientRects().length || style.visibility !== 'visible' ||
          (element.checkVisibility && !element.checkVisibility({ opacityProperty: true, visibilityProperty: true }))) continue
      const edit = describe({ element, slot: Array.prototype.indexOf.call(element.childNodes, node) }, 'text')
      if (edit) matches.push(edit)
    }
    return matches
  }

  window.addEventListener('message', (event) => {
    if (event.origin !== location.origin || event.source !== window.parent) return
    if (event.data?.type === 'studio:find') {
      const query = String(event.data.query || '').trim().toLocaleLowerCase()
      const matches = query ? findText(query) : []
      window.parent.postMessage({ type: 'studio:results', matches: matches.slice(0, 25), more: matches.length > 25 }, location.origin)
      return
    }
    if (event.data?.type === 'studio:locate') {
      const element = elementAt(event.data.path)
      if (element) {
        const { top, height } = element.getBoundingClientRect()
        const destination = window.scrollY + top + (height - window.innerHeight) / 2
        if (window.__lenis) window.__lenis.scrollTo(destination, { immediate: true })
        else window.scrollTo({ top: destination, behavior: 'instant' })
        mark(element)
      }
      return
    }
    if (event.data?.type !== 'studio:state') return
    if (mode !== event.data.mode) mark(null)
    mode = event.data.mode || ''
    edits = event.data.edits || []
    scheduleApply()
  })

  document.addEventListener('pointermove', (event) => {
    if (mode) mark(selectAt(event)?.element)
  }, true)
  document.addEventListener('click', (event) => {
    const selection = selectAt(event)
    if (!selection) return
    const edit = describe(selection, selection.kind)
    if (!edit) return
    event.preventDefault()
    event.stopImmediatePropagation()
    window.parent.postMessage({ type: 'studio:selection', edit }, location.origin)
  }, true)
})()
