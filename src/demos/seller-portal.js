const PRODUCTS = [
  { sku: 'AL-12', name: 'Alder 12 oz — case of 24', onHand: 420, allocated: 180, inbound: 200, inboundDate: 'Dec 22', demand: 260, safety: 80, lead: 14 },
  { sku: 'BT-04', name: 'Birch tote — natural', onHand: 150, allocated: 60, inbound: 0, inboundDate: '—', demand: 140, safety: 40, lead: 21 },
  { sku: 'CT-09', name: 'Cedar tin — 8 oz', onHand: 95, allocated: 35, inbound: 150, inboundDate: 'Jan 06', demand: 110, safety: 30, lead: 10 },
  { sku: 'MR-02', name: 'Maple roll — 6 in', onHand: 88, allocated: 20, inbound: 0, inboundDate: '—', demand: 70, safety: 25, lead: 18 },
]

const SKINS = {
  northline: { name: 'Northline Supply', accent: '#22d3ee' },
  harbor: { name: 'Harbor Goods', accent: '#fbbf24' },
}

export function mountSellerPortal(body) {
  body.innerHTML = `
    <div class="seller-widget">
      <div class="seller-header">
        <strong data-company>Northline Supply</strong>
        <span>Customer stock view · sample</span>
      </div>
      <div class="seller-top">
        <label class="demo-field"><span>Customer skin</span>
          <select data-skin>
            <option value="northline">Northline Supply</option>
            <option value="harbor">Harbor Goods</option>
          </select>
        </label>
        <label class="demo-field"><span>Product</span>
          <select data-product>
            ${PRODUCTS.map((product) => `<option value="${product.sku}">${product.sku} · ${product.name}</option>`).join('')}
          </select>
        </label>
      </div>
      <label class="demo-range seller-demand">
        <span>30-day demand <b data-demand-val>260 cases</b></span>
        <input type="range" min="0" max="420" step="10" value="260" data-demand />
      </label>
      <div class="seller-grid" data-stats></div>
      <div class="seller-verdict" data-verdict></div>
      <div class="seller-tools">
        <span class="demo-reply" data-status aria-live="polite">Available-to-promise recalculates live.</span>
        <button class="btn btn-ghost demo-btn" type="button" data-export>Export CSV</button>
      </div>
    </div>`

  const widget = body.querySelector('.seller-widget')
  const company = body.querySelector('[data-company]')
  const skinEl = body.querySelector('[data-skin]')
  const productEl = body.querySelector('[data-product]')
  const demandEl = body.querySelector('[data-demand]')
  const demandVal = body.querySelector('[data-demand-val]')
  const stats = body.querySelector('[data-stats]')
  const verdict = body.querySelector('[data-verdict]')
  const status = body.querySelector('[data-status]')
  const exportBtn = body.querySelector('[data-export]')

  const selectedProduct = () => PRODUCTS.find((item) => item.sku === productEl.value) || PRODUCTS[0]

  const compute = () => {
    const product = selectedProduct()
    const demand = Number(demandEl.value)
    const available = Math.max(0, product.onHand - product.allocated)
    const supply = available + product.inbound
    const projected = supply - demand
    let label = 'Covered'
    let tone = 'is-ok'
    let reason = `Ends ${projected} cases above demand, clearing the ${product.safety}-case safety stock.`
    if (projected < 0) {
      label = 'At risk'
      tone = 'is-risk'
      reason = `Short ${Math.abs(projected)} cases against 30-day demand.`
      if (product.inbound > 0) reason += ` Inbound PO of ${product.inbound} arrives ${product.inboundDate}.`
    } else if (projected < product.safety) {
      label = 'Watch'
      tone = 'is-watch'
      reason = `Ends ${projected} cases above demand but below the ${product.safety}-case safety stock.`
      if (product.inbound > 0) reason += ` Inbound PO of ${product.inbound} arrives ${product.inboundDate}.`
    }
    const daysCover = demand > 0 ? Math.round((supply / demand) * 30) : '∞'
    return { product, demand, available, supply, projected, label, tone, reason, daysCover }
  }

  const render = () => {
    const data = compute()
    const { product } = data
    demandVal.textContent = `${data.demand} cases`
    const cards = [
      ['On hand', String(product.onHand)],
      ['Allocated', String(product.allocated)],
      ['Available', String(data.available)],
      ['Inbound', product.inbound ? `${product.inbound} · ${product.inboundDate}` : '0'],
      ['30-day demand', String(data.demand)],
      ['Days cover', `${data.daysCover} days`],
    ]
    stats.replaceChildren()
    cards.forEach(([label, value]) => {
      const card = document.createElement('div')
      card.className = 'seller-stat'
      const span = document.createElement('span')
      span.textContent = label
      const strong = document.createElement('strong')
      strong.textContent = value
      card.append(span, strong)
      stats.append(card)
    })
    verdict.className = `seller-verdict ${data.tone}`
    verdict.replaceChildren()
    const badge = document.createElement('strong')
    badge.textContent = data.label
    const copy = document.createElement('span')
    copy.textContent = `${data.reason} Lead time ${product.lead} days.`
    verdict.append(badge, copy)
    status.textContent = `${product.sku} · ${data.available} available + ${product.inbound} inbound vs ${data.demand} demand (sample).`
  }

  const applySkin = () => {
    const skin = SKINS[skinEl.value] || SKINS.northline
    company.textContent = skin.name
    widget.style.setProperty('--skin-accent', skin.accent)
  }

  skinEl.addEventListener('change', applySkin)
  productEl.addEventListener('change', () => {
    const product = selectedProduct()
    demandEl.value = String(product.demand)
    render()
  })
  demandEl.addEventListener('input', render)

  exportBtn.addEventListener('click', () => {
    const data = compute()
    const rows = [
      ['sku', 'product', 'on_hand', 'allocated', 'available', 'inbound', 'demand_30d', 'days_cover', 'verdict'],
      [data.product.sku, data.product.name, data.product.onHand, data.product.allocated, data.available, data.product.inbound, data.demand, data.daysCover, data.label],
    ]
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'seller-portal-sample.csv'
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    status.textContent = `CSV export ready for ${data.product.sku} (sample).`
  })

  applySkin()
  render()
}
