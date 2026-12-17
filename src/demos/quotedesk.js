const MATERIALS = {
  steel: { label: 'Mild steel sheet', base: 42 },
  aluminum: { label: 'Aluminum sheet', base: 68 },
  stainless: { label: 'Stainless sheet', base: 96 },
}
const LABOR_RATE = 85

const money = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Math.round(value))

function shopDrawing(materialKey, qty, hours) {
  const seed = (materialKey.length * 7 + Number(qty) * 13 + Math.round(Number(hours) * 10)) % 5
  const holeX = 82 + seed * 14
  const holeTwo = Math.min(232, holeX + 86)
  return `<svg viewBox="0 0 320 160" role="img" aria-label="Sample seeded shop drawing">
    <defs>
      <pattern id="qd-grid" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(124,240,255,.08)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="320" height="160" fill="url(#qd-grid)"/>
    <path d="M54 40 H250 L278 68 V118 H54 Z" fill="rgba(34,211,238,.06)" stroke="#7de8f7" stroke-width="2"/>
    <rect x="${holeX}" y="62" width="14" height="14" rx="7" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <rect x="${holeTwo}" y="62" width="14" height="14" rx="7" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <path d="M54 134 H278 M54 126 V142 M278 126 V142" stroke="#7088a5" stroke-width="1"/>
    <path d="M54 122 V134 M278 122 V134" stroke="#7088a5" stroke-width="1"/>
    <text x="166" y="153" text-anchor="middle" fill="#8fa4bd" font-family="monospace" font-size="10">QTY ${Number(qty)} · ${materialKey.toUpperCase()} BRACKET</text>
    <text x="262" y="36" fill="#7de8f7" font-family="monospace" font-size="9">SEED ${seed + 1}</text>
  </svg>`
}

export function mountQuoteDesk(body) {
  body.innerHTML = `
    <div class="quote-layout">
      <div class="quote-form">
        <label class="demo-field quote-span"><span>Part / material</span>
          <select data-material>
            <option value="steel">Mild steel bracket</option>
            <option value="aluminum">Aluminum bracket</option>
            <option value="stainless">Stainless bracket</option>
          </select>
        </label>
        <label class="demo-field"><span>Quantity</span><input type="number" data-qty min="1" max="50" step="1" value="4" /></label>
        <label class="demo-field"><span>Labor hours / unit</span><input type="number" data-hours min="0.2" max="12" step="0.1" value="1.5" /></label>
        <label class="demo-field"><span>Waste allowance %</span><input type="number" data-waste min="0" max="50" step="1" value="12" /></label>
        <label class="demo-field"><span>Markup %</span><input type="number" data-markup min="0" max="150" step="1" value="35" /></label>
        <label class="demo-field"><span>Discount %</span><input type="number" data-discount min="0" max="60" step="1" value="0" /></label>
        <label class="demo-field"><span>Freight $</span><input type="number" data-freight min="0" max="5000" step="10" value="120" /></label>
        <label class="demo-toggle quote-span"><input type="checkbox" data-unpriced /><span></span> Add an unpriced finish line</label>
      </div>
      <div class="quote-result">
        <div class="quote-drawing" data-drawing></div>
        <div class="quote-total"><span>Quote price</span><strong data-total>$0</strong></div>
        <div class="quote-breakdown" data-breakdown></div>
        <div class="quote-margin" data-margin>Margin 0%</div>
        <p class="quote-warning" data-warning hidden>1 finish line is still unpriced — margin excludes it.</p>
        <p class="demo-reply">Sample rates only: material base, $85/hr labor, waste, markup, and freight. Not real shop pricing.</p>
      </div>
    </div>`

  const materialEl = body.querySelector('[data-material]')
  const qtyEl = body.querySelector('[data-qty]')
  const hoursEl = body.querySelector('[data-hours]')
  const wasteEl = body.querySelector('[data-waste]')
  const markupEl = body.querySelector('[data-markup]')
  const discountEl = body.querySelector('[data-discount]')
  const freightEl = body.querySelector('[data-freight]')
  const unpricedEl = body.querySelector('[data-unpriced]')
  const drawing = body.querySelector('[data-drawing]')
  const totalEl = body.querySelector('[data-total]')
  const breakdown = body.querySelector('[data-breakdown]')
  const marginEl = body.querySelector('[data-margin]')
  const warning = body.querySelector('[data-warning]')

  const clamp = (value, min, max, fallback) => {
    const number = Number(value)
    if (!Number.isFinite(number)) return fallback
    return Math.min(max, Math.max(min, number))
  }

  const update = () => {
    const materialKey = MATERIALS[materialEl.value] ? materialEl.value : 'steel'
    const material = MATERIALS[materialKey]
    const qty = Math.round(clamp(qtyEl.value, 1, 50, 1))
    const hours = clamp(hoursEl.value, 0, 12, 0)
    const waste = clamp(wasteEl.value, 0, 50, 0)
    const markup = clamp(markupEl.value, 0, 150, 0)
    const discount = clamp(discountEl.value, 0, 60, 0)
    const freight = clamp(freightEl.value, 0, 5000, 0)

    const materialCost = material.base * qty
    const wasteCost = (materialCost * waste) / 100
    const laborCost = hours * LABOR_RATE * qty
    const cost = materialCost + wasteCost + laborCost + freight
    const price = cost * (1 + markup / 100) * (1 - discount / 100)
    const margin = price > 0 ? ((price - cost) / price) * 100 : 0

    drawing.innerHTML = shopDrawing(materialKey, qty, hours)
    totalEl.textContent = money(price)

    const rows = [
      ['Material', money(materialCost)],
      [`Waste allowance (${waste.toFixed(0)}%)`, money(wasteCost)],
      [`Labor (${hours.toFixed(1)} hr × ${qty})`, money(laborCost)],
      ['Freight', money(freight)],
      ['Total cost', money(cost)],
      ['Quote price', money(price)],
    ]
    breakdown.innerHTML = rows.map(([label, value]) => `<span>${label}</span><b>${value}</b>`).join('')

    marginEl.textContent = `Margin ${margin.toFixed(1)}%`
    marginEl.classList.toggle('is-good', margin >= 20)
    marginEl.classList.toggle('is-warn', margin >= 8 && margin < 20)
    marginEl.classList.toggle('is-bad', margin < 8)
    warning.hidden = !unpricedEl.checked
  }

  ;[materialEl, qtyEl, hoursEl, wasteEl, markupEl, discountEl, freightEl, unpricedEl].forEach((control) => {
    control.addEventListener('input', update)
    control.addEventListener('change', update)
  })

  update()
}
