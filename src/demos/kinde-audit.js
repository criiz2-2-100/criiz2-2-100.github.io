const USERS = [
  { email: 'avery@example.com', suspended: false, neverSignedIn: true, inactiveDays: 0, failed: 0, orgs: 1 },
  { email: 'blake@example.com', suspended: true, neverSignedIn: false, inactiveDays: 18, failed: 2, orgs: 1 },
  { email: 'casey@example.com', suspended: false, neverSignedIn: false, inactiveDays: 140, failed: 0, orgs: 2 },
  { email: 'devon@example.com', suspended: false, neverSignedIn: false, inactiveDays: 12, failed: 7, orgs: 1 },
  { email: 'emery@example.com', suspended: false, neverSignedIn: false, inactiveDays: 6, failed: 0, orgs: 0 },
  { email: 'finley@example.com', suspended: false, neverSignedIn: false, inactiveDays: 75, failed: 1, orgs: 1 },
  { email: 'gray@example.com', suspended: false, neverSignedIn: false, inactiveDays: 3, failed: 0, orgs: 1 },
  { email: 'harper@example.com', suspended: true, neverSignedIn: true, inactiveDays: 0, failed: 4, orgs: 0 },
  { email: 'indigo@example.com', suspended: false, neverSignedIn: false, inactiveDays: 210, failed: 0, orgs: 1 },
  { email: 'jordan@example.com', suspended: false, neverSignedIn: false, inactiveDays: 29, failed: 1, orgs: 2 },
]

const FILTERS = [
  ['all', 'All'],
  ['suspended', 'Suspended'],
  ['never', 'Never signed in'],
  ['inactive', 'Inactive'],
  ['failed', 'Failed sign-ins'],
  ['noorg', 'No org'],
]

function flagsFor(user, threshold) {
  const flags = []
  if (user.suspended) flags.push({ key: 'suspended', label: 'Suspended', tone: 'hot' })
  if (user.neverSignedIn) flags.push({ key: 'never', label: 'Never signed in', tone: 'hot' })
  if (!user.neverSignedIn && user.inactiveDays >= threshold) flags.push({ key: 'inactive', label: `Inactive ${user.inactiveDays}d`, tone: 'warn' })
  if (user.failed >= 5) flags.push({ key: 'failed', label: `${user.failed} failed sign-ins`, tone: 'warn' })
  if (user.orgs === 0) flags.push({ key: 'noorg', label: 'No org', tone: 'warn' })
  return flags
}

export function mountKindeAudit(body) {
  body.innerHTML = `
    <div class="ka">
      <div class="ka-top">
        <label class="demo-field"><span>Inactivity threshold</span>
          <select data-threshold>
            <option value="30">30 days</option>
            <option value="60">60 days</option>
            <option value="90" selected>90 days</option>
            <option value="120">120 days</option>
          </select>
        </label>
        <div class="demo-chip-row" data-filters></div>
      </div>
      <div class="ka-summary" data-summary></div>
      <div class="ka-table-wrap">
        <table class="ka-table">
          <thead>
            <tr><th>User</th><th>Flags</th><th>Inactive</th><th>Failed</th><th>Orgs</th></tr>
          </thead>
          <tbody data-rows></tbody>
        </table>
      </div>
      <div class="ka-report">
        <div class="ka-report-bar">
          <span class="demo-label">READ-ONLY REPORT</span>
          <button class="btn btn-ghost demo-btn" type="button" data-export>Export Markdown</button>
        </div>
        <pre data-report hidden></pre>
      </div>
      <p class="demo-reply">M2M app · scope read:users only · no mutations. Sample users only.</p>
    </div>`

  const thresholdEl = body.querySelector('[data-threshold]')
  const filtersEl = body.querySelector('[data-filters]')
  const summary = body.querySelector('[data-summary]')
  const rowsEl = body.querySelector('[data-rows]')
  const report = body.querySelector('[data-report]')
  const exportBtn = body.querySelector('[data-export]')
  let activeFilter = 'all'

  const rowsFor = () => {
    const threshold = Number(thresholdEl.value)
    return USERS.map((user) => ({ ...user, flags: flagsFor(user, threshold) }))
  }

  const renderSummary = () => {
    const threshold = Number(thresholdEl.value)
    const all = USERS.map((user) => ({ ...user, flags: flagsFor(user, threshold) }))
    const flagged = all.filter((user) => user.flags.length)
    const cards = [
      ['Total users', String(all.length)],
      ['Flagged', String(flagged.length)],
      ['Suspended', String(all.filter((user) => user.suspended).length)],
      ['No org', String(all.filter((user) => user.orgs === 0).length)],
    ]
    summary.replaceChildren()
    cards.forEach(([label, value]) => {
      const card = document.createElement('div')
      card.className = 'ka-stat'
      const span = document.createElement('span')
      span.textContent = label
      const strong = document.createElement('strong')
      strong.textContent = value
      card.append(span, strong)
      summary.append(card)
    })
  }

  const renderFilters = () => {
    filtersEl.replaceChildren()
    FILTERS.forEach(([key, label]) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = `demo-chip${key === activeFilter ? ' is-active' : ''}`
      button.textContent = label
      button.addEventListener('click', () => {
        activeFilter = key
        renderFilters()
        renderRows()
      })
      filtersEl.append(button)
    })
  }

  const renderRows = () => {
    const data = rowsFor()
    const visible = data.filter((user) => {
      if (activeFilter === 'all') return true
      if (activeFilter === 'inactive') return user.flags.some((flag) => flag.key === 'inactive')
      return user.flags.some((flag) => flag.key === activeFilter)
    })
    rowsEl.replaceChildren()
    if (!visible.length) {
      const row = document.createElement('tr')
      const cell = document.createElement('td')
      cell.colSpan = 5
      cell.textContent = 'No users match this filter at the current threshold.'
      row.append(cell)
      rowsEl.append(row)
      return
    }
    visible.forEach((user) => {
      const row = document.createElement('tr')
      if (user.flags.length) row.className = 'is-flagged'
      const email = document.createElement('td')
      email.textContent = user.email
      const flagsCell = document.createElement('td')
      const flagsWrap = document.createElement('div')
      flagsWrap.className = 'ka-flags'
      if (!user.flags.length) {
        const none = document.createElement('span')
        none.className = 'ka-flag'
        none.textContent = 'No flags'
        flagsWrap.append(none)
      } else {
        user.flags.forEach((flag) => {
          const badge = document.createElement('span')
          badge.className = `ka-flag is-${flag.tone}`
          badge.textContent = flag.label
          flagsWrap.append(badge)
        })
      }
      flagsCell.append(flagsWrap)
      const inactive = document.createElement('td')
      inactive.textContent = user.neverSignedIn ? '—' : `${user.inactiveDays}d`
      const failed = document.createElement('td')
      failed.textContent = String(user.failed)
      const orgs = document.createElement('td')
      orgs.textContent = String(user.orgs)
      row.append(email, flagsCell, inactive, failed, orgs)
      rowsEl.append(row)
    })
  }

  const refresh = () => {
    renderSummary()
    renderRows()
    report.hidden = true
    report.textContent = ''
  }

  thresholdEl.addEventListener('change', refresh)

  exportBtn.addEventListener('click', () => {
    const threshold = Number(thresholdEl.value)
    const data = rowsFor()
    const flagged = data.filter((user) => user.flags.length)
    const lines = [
      '# Kinde Audit — sample report',
      '',
      `Inactivity threshold: ${threshold} days`,
      `Users scanned: ${data.length}`,
      `Flagged users: ${flagged.length}`,
      '',
      '| Email | Flags | Inactive days | Failed | Orgs |',
      '| --- | --- | --- | --- | --- |',
      ...data.map((user) => {
        const flagText = user.flags.length ? user.flags.map((flag) => flag.label).join(', ') : '—'
        const inactive = user.neverSignedIn ? '—' : `${user.inactiveDays}`
        return `| ${user.email} | ${flagText} | ${inactive} | ${user.failed} | ${user.orgs} |`
      }),
      '',
      'Read-only M2M call · scope read:users · no mutations. Sample data only.',
    ]
    const markdown = lines.join('\n')
    report.hidden = false
    report.textContent = markdown
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'kinde-audit-sample.md'
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  })

  renderFilters()
  refresh()
}
