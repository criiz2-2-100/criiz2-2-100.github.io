const REQUIREMENTS = [
  { id: 'formation', label: 'Formation documents' },
  { id: 'financial', label: 'Bank / financial statement' },
  { id: 'engagement', label: 'Signed engagement letter' },
  { id: 'id', label: 'Government ID' },
]

const SAMPLE_UPLOADS = [
  { name: 'Articles_of_Org_signed.pdf', cat: 'formation', label: 'Formation', confidence: 98, review: false },
  { name: 'bank_statement_nov.pdf', cat: 'financial', label: 'Financial', confidence: 95, review: false },
  { name: 'engagement_letter_signed.pdf', cat: 'engagement', label: 'Engagement', confidence: 93, review: false },
  { name: 'scan_0042.pdf', cat: 'review', label: 'Staff review', confidence: 41, review: true },
  { name: 'drivers_license_front.jpg', cat: 'id', label: 'Government ID', confidence: 97, review: false },
]

export function mountDocumentPortal(body) {
  body.innerHTML = `
    <div class="cdp-layout">
      <div class="cdp-main">
        <div class="cdp-toolbar">
          <button class="btn btn-primary demo-btn" type="button" data-upload>Simulate upload</button>
          <button class="btn btn-ghost demo-btn" type="button" data-chase disabled>Chase missing</button>
          <button class="btn btn-ghost demo-btn" type="button" data-zip>Build handoff ZIP</button>
        </div>
        <span class="demo-label">CLIENT CHECKLIST</span>
        <div class="cdp-checklist" data-checklist></div>
        <span class="demo-label">UPLOADED FILES</span>
        <div class="cdp-files" data-files></div>
      </div>
      <div class="cdp-manifest">
        <span class="demo-label">MANIFEST.JSON</span>
        <pre data-manifest>Click “Build handoff ZIP” to preview the manifest.</pre>
        <p class="demo-reply" data-status aria-live="polite">Client link ready. No account needed.</p>
      </div>
    </div>`

  const uploadBtn = body.querySelector('[data-upload]')
  const chaseBtn = body.querySelector('[data-chase]')
  const zipBtn = body.querySelector('[data-zip]')
  const checklist = body.querySelector('[data-checklist]')
  const files = body.querySelector('[data-files]')
  const manifest = body.querySelector('[data-manifest]')
  const status = body.querySelector('[data-status]')

  const uploaded = []
  let nextUpload = 0

  const missingItems = () => {
    const done = new Set(uploaded.filter((file) => !file.review).map((file) => file.cat))
    return REQUIREMENTS.filter((item) => !done.has(item.id))
  }

  const render = () => {
    const done = new Set(uploaded.filter((file) => !file.review).map((file) => file.cat))
    checklist.replaceChildren()
    REQUIREMENTS.forEach((item) => {
      const received = done.has(item.id)
      const row = document.createElement('div')
      row.className = `cdp-check${received ? ' is-done' : ''}`
      const label = document.createElement('span')
      label.textContent = item.label
      const state = document.createElement('small')
      state.textContent = received ? 'Received · matched' : 'Missing'
      row.append(label, state)
      checklist.append(row)
    })

    files.replaceChildren()
    if (!uploaded.length) {
      const empty = document.createElement('p')
      empty.className = 'demo-reply'
      empty.textContent = 'No files uploaded yet.'
      files.append(empty)
    } else {
      uploaded.forEach((file) => {
        const row = document.createElement('div')
        row.className = 'cdp-file'
        const copy = document.createElement('div')
        const name = document.createElement('strong')
        name.textContent = file.name
        const meta = document.createElement('small')
        meta.textContent = `${file.confidence}% confidence · ${file.review ? 'name and content unclear' : 'name matched type rules'}`
        copy.append(name, meta)
        const badge = document.createElement('span')
        badge.className = `cdp-badge ${file.review ? 'is-review' : 'is-ok'}`
        badge.textContent = file.label
        row.append(copy, badge)
        files.append(row)
      })
    }

    const missing = missingItems()
    uploadBtn.disabled = nextUpload >= SAMPLE_UPLOADS.length
    uploadBtn.textContent = nextUpload >= SAMPLE_UPLOADS.length ? 'All samples uploaded' : 'Simulate upload'
    chaseBtn.disabled = missing.length === 0
    status.textContent =
      missing.length === 0
        ? `All ${REQUIREMENTS.length} required items received. Handoff is ready.`
        : `${uploaded.length} file${uploaded.length === 1 ? '' : 's'} received · ${missing.length} missing item${missing.length === 1 ? '' : 's'}.`
  }

  uploadBtn.addEventListener('click', () => {
    if (nextUpload >= SAMPLE_UPLOADS.length) return
    const file = SAMPLE_UPLOADS[nextUpload]
    uploaded.push(file)
    nextUpload += 1
    render()
    status.textContent += file.review
      ? ' scan_0042.pdf needs staff review.'
      : ` ${file.name} classified as ${file.label}.`
  })

  chaseBtn.addEventListener('click', () => {
    const missing = missingItems()
    if (!missing.length) return
    status.textContent = `Reminder queued to the client private link: ${missing.map((item) => item.label).join(', ')}.`
  })

  zipBtn.addEventListener('click', () => {
    const missing = missingItems()
    const payload = {
      client: 'Sample Client',
      generated: 'preview',
      files: uploaded.map((file) => ({ name: file.name, category: file.label })),
      missing: missing.map((item) => item.label),
    }
    manifest.textContent = JSON.stringify(payload, null, 2)
    status.textContent = missing.length
      ? `Handoff preview built with manifest.json · ${missing.length} missing item${missing.length === 1 ? '' : 's'} listed.`
      : 'Handoff preview built with manifest.json · complete set.'
  })

  render()
}
