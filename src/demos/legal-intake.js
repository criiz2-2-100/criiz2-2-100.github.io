const REGISTER = [
  { name: 'Northstar Holdings, Inc.', relation: 'adverse party' },
  { name: 'Harborlight Accounting LLP', relation: 'former client' },
  { name: 'Blue Fir Credit Union', relation: 'current client' },
]

const SUFFIXES = new Set(['llc', 'inc', 'incorporated', 'llp', 'ltd', 'limited', 'corp', 'corporation', 'co', 'company', 'pllc', 'lp', 'plc'])

function tokensFor(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .filter((token) => !SUFFIXES.has(token) && token !== 'the' && token !== 'of')
}

function levenshtein(a, b) {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i += 1) {
    let diagonal = prev[0]
    prev[0] = i
    for (let j = 1; j <= b.length; j += 1) {
      const temp = prev[j]
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diagonal + cost)
      diagonal = temp
    }
  }
  return prev[b.length]
}

function similarity(a, b) {
  const ta = tokensFor(a)
  const tb = tokensFor(b)
  if (!ta.length || !tb.length) return 0
  const sa = ta.join('')
  const sb = tb.join('')
  const lev = 1 - levenshtein(sa, sb) / Math.max(sa.length, sb.length)
  const setB = new Set(tb)
  const intersection = ta.filter((token) => setB.has(token)).length
  const union = ta.length + tb.length - intersection
  const jaccard = union ? intersection / union : 0
  return 0.6 * lev + 0.4 * jaccard
}

export function mountLegalIntake(body) {
  body.innerHTML = `
    <div class="legal-layout">
      <div class="legal-form">
        <span class="demo-label">NEW MATTER · PARTY SCREENING</span>
        <label class="demo-field"><span>Incoming party name</span>
          <input type="text" data-party maxlength="60" placeholder="e.g. North Star Holdings LLC" autocomplete="off" />
        </label>
        <div class="demo-chip-row">
          <button class="demo-chip" type="button" data-sample="North Star Holdings LLC">North Star Holdings LLC</button>
          <button class="demo-chip" type="button" data-sample="Harbor Light Accounting">Harbor Light Accounting</button>
          <button class="demo-chip" type="button" data-sample="Cedar Peak Logistics">Cedar Peak Logistics</button>
        </div>
        <button class="btn btn-primary demo-btn" type="button" data-screen>Screen for conflicts</button>
        <div class="legal-register">
          <span class="demo-label">FIRM REGISTER · SAMPLE</span>
          <ul>
            <li>Northstar Holdings, Inc. — adverse party</li>
            <li>Harborlight Accounting LLP — former client</li>
            <li>Blue Fir Credit Union — current client</li>
          </ul>
        </div>
      </div>
      <div class="legal-result">
        <div class="legal-gate" data-gate>Decision gate: locked until screening completes.</div>
        <div class="legal-hits" data-results></div>
        <button class="btn btn-ghost demo-btn" type="button" data-letter disabled>Generate engagement letter</button>
        <pre class="legal-letter" data-letter-preview hidden></pre>
        <p class="demo-reply">Sample register and generic similarity scoring. Screening never mutates the register.</p>
      </div>
    </div>`

  const input = body.querySelector('[data-party]')
  const screenBtn = body.querySelector('[data-screen]')
  const results = body.querySelector('[data-results]')
  const gate = body.querySelector('[data-gate]')
  const letterBtn = body.querySelector('[data-letter]')
  const letterPreview = body.querySelector('[data-letter-preview]')
  let lastParty = ''

  const runScreen = () => {
    const party = input.value.trim()
    results.replaceChildren()
    letterBtn.disabled = true
    letterPreview.hidden = true
    letterPreview.textContent = ''
    if (!party) {
      gate.className = 'legal-gate is-review'
      gate.textContent = 'GATE WAITING · add a party name to run the sample screen.'
      const note = document.createElement('p')
      note.className = 'demo-reply'
      note.textContent = 'Enter a name or pick a sample party.'
      results.append(note)
      return
    }

    const hits = REGISTER.map((entry) => ({ ...entry, score: similarity(party, entry.name) }))
      .filter((entry) => entry.score >= 0.5)
      .sort((a, b) => b.score - a.score)

    if (!hits.length) {
      const note = document.createElement('p')
      note.className = 'demo-reply'
      note.textContent = 'No register entry scored above the 50% sample threshold.'
      results.append(note)
    } else {
      hits.forEach((hit) => {
        const strong = hit.score >= 0.68
        const row = document.createElement('div')
        row.className = 'legal-hit'
        row.style.setProperty('--hit-color', strong ? '#f87171' : '#fbbf24')
        const copy = document.createElement('div')
        const name = document.createElement('strong')
        name.textContent = hit.name
        const meta = document.createElement('small')
        meta.textContent = `${hit.relation} · ${strong ? 'strong match — review required' : 'possible match — needs review'}`
        copy.append(name, meta)
        const score = document.createElement('b')
        score.textContent = `${Math.round(hit.score * 100)}%`
        row.append(copy, score)
        results.append(row)
      })
    }

    const strongHit = hits.some((hit) => hit.score >= 0.68)
    if (strongHit) {
      gate.className = 'legal-gate is-locked'
      gate.textContent = 'GATE LOCKED · strong conflict match. Attorney review must clear it before any engagement letter.'
    } else if (hits.length) {
      gate.className = 'legal-gate is-review'
      gate.textContent = 'GATE HELD · possible conflict match. Staff must clear the hit before the letter unlocks.'
    } else {
      gate.className = 'legal-gate is-clear'
      gate.textContent = 'GATE CLEARED · no conflicts above the sample threshold. Engagement letter unlocked.'
      letterBtn.disabled = false
    }
    lastParty = party
  }

  screenBtn.addEventListener('click', runScreen)
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      runScreen()
    }
  })

  body.querySelectorAll('[data-sample]').forEach((button) => {
    button.addEventListener('click', () => {
      input.value = button.dataset.sample
      runScreen()
    })
  })

  letterBtn.addEventListener('click', () => {
    if (!lastParty) return
    letterPreview.hidden = false
    letterPreview.textContent = [
      'ENGAGEMENT LETTER — SAMPLE PREVIEW',
      '',
      `Re: ${lastParty}`,
      '',
      'Scope: Accounting and advisory services, limited to the matter described in intake.',
      'Fee: Fixed project fee, billed 50% on signature and 50% on delivery.',
      'Trust: Retainer held in the firm trust account and applied to final invoice.',
      '',
      'Conditional clauses are chosen from the intake state. Sample text only.',
    ].join('\n')
  })

  runScreen()
}
