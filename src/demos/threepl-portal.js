const EXCEPTIONS = [
  {
    id: 'EX-1042',
    rule: 'Past promise date',
    load: 'LD-8821',
    detail: 'Promised Dec 14 · 2 days late · Northline Audio',
    owner: 'M. Chen',
    age: '2d',
    color: '#f87171',
  },
  {
    id: 'EX-1043',
    rule: 'Slipped ETA',
    load: 'LD-8830',
    detail: 'Carrier ETA moved from Dec 17 to Dec 20 · Harbor Goods',
    owner: 'J. Ruiz',
    age: '1d',
    color: '#fbbf24',
  },
  {
    id: 'EX-1044',
    rule: 'Out of stock',
    load: 'SKU-AL-12',
    detail: 'Available 0 · 40 cases promised on open orders',
    owner: 'S. Patel',
    age: '4d',
    color: '#f87171',
  },
  {
    id: 'EX-1045',
    rule: 'Shipped short',
    load: 'LD-8835',
    detail: 'Ordered 120 · shipped 96 · 24 cases backordered',
    owner: 'M. Chen',
    age: '3d',
    color: '#fbbf24',
  },
  {
    id: 'EX-1046',
    rule: 'No movement',
    load: 'LD-8841',
    detail: 'No scan for 36 hours · last seen at origin hub',
    owner: 'J. Ruiz',
    age: '1d',
    color: '#fbbf24',
  },
]

export function mountThreePl(body) {
  body.innerHTML = `
    <div class="tpl">
      <div class="tpl-stats" data-stats></div>
      <div class="tpl-toolbar">
        <div class="demo-chip-row" data-filters></div>
        <button class="btn btn-ghost demo-btn" type="button" data-export>Export CSV</button>
      </div>
      <div class="tpl-list" data-list></div>
      <p class="demo-reply" data-status aria-live="polite">Northline Audio · sample tenant · exceptions oldest first.</p>
    </div>`

  const stats = body.querySelector('[data-stats]')
  const filters = body.querySelector('[data-filters]')
  const list = body.querySelector('[data-list]')
  const status = body.querySelector('[data-status]')
  const exportBtn = body.querySelector('[data-export]')
  const acked = new Set()
  const rules = ['All', ...new Set(EXCEPTIONS.map((item) => item.rule))]
  let activeRule = 'All'

  const visible = () => (activeRule === 'All' ? EXCEPTIONS : EXCEPTIONS.filter((item) => item.rule === activeRule))

  const renderStats = () => {
    const cards = [
      ['Loads in motion', '18'],
      ['Open exceptions', String(EXCEPTIONS.length - acked.size)],
      ['Acknowledged', String(acked.size)],
    ]
    stats.replaceChildren()
    cards.forEach(([label, value]) => {
      const card = document.createElement('div')
      card.className = 'tpl-stat'
      const span = document.createElement('span')
      span.textContent = label
      const strong = document.createElement('strong')
      strong.textContent = value
      card.append(span, strong)
      stats.append(card)
    })
  }

  const renderFilters = () => {
    filters.replaceChildren()
    rules.forEach((rule) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = `demo-chip${rule === activeRule ? ' is-active' : ''}`
      button.textContent = rule
      button.addEventListener('click', () => {
        activeRule = rule
        renderFilters()
        renderList()
      })
      filters.append(button)
    })
  }

  const renderList = () => {
    list.replaceChildren()
    const items = visible()
    if (!items.length) {
      const empty = document.createElement('p')
      empty.className = 'demo-reply'
      empty.textContent = 'No exceptions for this rule.'
      list.append(empty)
      return
    }
    items.forEach((item) => {
      const row = document.createElement('div')
      row.className = `tpl-ex${acked.has(item.id) ? ' is-ack' : ''}`
      row.style.setProperty('--ex-color', item.color)
      const title = document.createElement('div')
      title.className = 'tpl-ex-title'
      title.textContent = `${item.rule} · ${item.load}`
      const meta = document.createElement('div')
      meta.className = 'tpl-ex-meta'
      meta.textContent = `${item.detail} · Owner ${item.owner} · Age ${item.age}`
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = acked.has(item.id) ? 'Acknowledged ✓' : 'Acknowledge'
      button.addEventListener('click', () => {
        if (acked.has(item.id)) acked.delete(item.id)
        else acked.add(item.id)
        renderStats()
        renderList()
        status.textContent = acked.has(item.id)
          ? `${item.id} acknowledged. Marker stays in this browser (sample).`
          : `${item.id} reopened.`
      })
      row.append(title, meta, button)
      list.append(row)
    })
  }

  exportBtn.addEventListener('click', () => {
    const rows = [['id', 'rule', 'load', 'detail', 'owner', 'age_days', 'acknowledged']]
    visible().forEach((item) => {
      rows.push([item.id, item.rule, item.load, item.detail, item.owner, item.age.replace('d', ''), acked.has(item.id) ? 'yes' : 'no'])
    })
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = '3pl-exceptions-sample.csv'
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    status.textContent = `CSV export ready for the filtered view (${visible().length} rows, sample).`
  })

  renderStats()
  renderFilters()
  renderList()
}
