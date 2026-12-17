const MEMBERS = [
  {
    id: 'm1',
    name: 'Dana R.',
    score: 34,
    risk: 'High',
    reason: 'Visit rhythm slipped 9 weeks ago.',
    revenue: 640,
    action: 'Win-back call + email',
    factors: [
      ['Visit rhythm', 1],
      ['Reminder engagement', 2],
      ['Declined work', 4],
      ['Unused benefits', 1],
      ['Renewal proximity', 1],
    ],
  },
  {
    id: 'm2',
    name: 'Marcus T.',
    score: 47,
    risk: 'Watch',
    reason: 'Two declined services and no reminder clicks.',
    revenue: 410,
    action: 'Declined-work follow-up',
    factors: [
      ['Visit rhythm', 3],
      ['Reminder engagement', 1],
      ['Declined work', 2],
      ['Unused benefits', 3],
      ['Renewal proximity', 2],
    ],
  },
  {
    id: 'm3',
    name: 'Priya S.',
    score: 58,
    risk: 'Watch',
    reason: 'Mileage reminder is due; renewal in 6 weeks.',
    revenue: 520,
    action: 'Mileage + renewal reminder',
    factors: [
      ['Visit rhythm', 4],
      ['Reminder engagement', 2],
      ['Declined work', 4],
      ['Unused benefits', 2],
      ['Renewal proximity', 2],
    ],
  },
  {
    id: 'm4',
    name: 'Sofia L.',
    score: 29,
    risk: 'High',
    reason: 'Unused benefits and renewal passed 12 days ago.',
    revenue: 780,
    action: 'Win-back offer + human call',
    factors: [
      ['Visit rhythm', 1],
      ['Reminder engagement', 1],
      ['Declined work', 2],
      ['Unused benefits', 1],
      ['Renewal proximity', 1],
    ],
  },
  {
    id: 'm5',
    name: 'Eli W.',
    score: 76,
    risk: 'Steady',
    reason: 'Regular visits, benefits in use, renewal 4 months out.',
    revenue: 300,
    action: 'Seasonal offer only',
    factors: [
      ['Visit rhythm', 5],
      ['Reminder engagement', 4],
      ['Declined work', 5],
      ['Unused benefits', 3],
      ['Renewal proximity', 4],
    ],
  },
]

const SCORE_COLOR = { High: '#f87171', Watch: '#fbbf24', Steady: '#34d399' }

export function mountClubDesk(body) {
  body.innerHTML = `
    <div class="club-layout">
      <div class="club-left">
        <div class="club-stats" data-stats></div>
        <div class="club-list" data-list></div>
      </div>
      <div class="club-detail" data-detail></div>
    </div>`

  const stats = body.querySelector('[data-stats]')
  const list = body.querySelector('[data-list]')
  const detail = body.querySelector('[data-detail]')
  const enrolled = new Set()
  let selectedId = MEMBERS[0].id

  const renderStats = () => {
    const cards = [
      ['High risk', String(MEMBERS.filter((member) => member.score < 45).length)],
      ['In queue', String(enrolled.size)],
      ['Members', '12,000'],
    ]
    stats.replaceChildren()
    cards.forEach(([label, value]) => {
      const card = document.createElement('div')
      card.className = 'club-stat'
      const span = document.createElement('span')
      span.textContent = label
      const strong = document.createElement('strong')
      strong.textContent = value
      card.append(span, strong)
      stats.append(card)
    })
  }

  const renderList = () => {
    list.replaceChildren()
    MEMBERS.forEach((member) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = `club-member${member.id === selectedId ? ' is-active' : ''}`
      const copy = document.createElement('span')
      copy.textContent = member.name
      const small = document.createElement('small')
      small.textContent = `${member.score} · ${member.risk}${enrolled.has(member.id) ? ' · ✓' : ''}`
      button.append(copy, small)
      button.addEventListener('click', () => {
        selectedId = member.id
        renderList()
        renderDetail()
      })
      list.append(button)
    })
  }

  const renderDetail = () => {
    const member = MEMBERS.find((item) => item.id === selectedId) || MEMBERS[0]
    detail.replaceChildren()

    const top = document.createElement('div')
    top.className = 'club-score'
    const ring = document.createElement('div')
    ring.className = 'club-ring'
    ring.style.setProperty('--score', String(member.score))
    ring.style.setProperty('--score-color', SCORE_COLOR[member.risk] || '#22d3ee')
    const number = document.createElement('strong')
    number.textContent = String(member.score)
    ring.append(number)
    const head = document.createElement('div')
    const title = document.createElement('h3')
    title.textContent = `${member.name} · ${member.risk} risk`
    const reason = document.createElement('p')
    reason.textContent = member.reason
    head.append(title, reason)
    top.append(ring, head)

    const meta = document.createElement('p')
    meta.textContent = `Revenue at stake ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(member.revenue)} · Next action: ${member.action}`

    const factors = document.createElement('div')
    factors.className = 'club-factors'
    member.factors.forEach(([label, value]) => {
      const row = document.createElement('div')
      row.className = 'club-factor'
      const labelEl = document.createElement('span')
      labelEl.textContent = label
      const track = document.createElement('span')
      track.className = 'club-factor-track'
      const bar = document.createElement('i')
      bar.style.setProperty('--v', String(value))
      track.append(bar)
      row.append(labelEl, track)
      factors.append(row)
    })

    const actionBtn = document.createElement('button')
    actionBtn.type = 'button'
    actionBtn.className = `btn demo-btn ${enrolled.has(member.id) ? 'btn-ghost' : 'btn-primary'}`
    actionBtn.textContent = enrolled.has(member.id) ? 'Remove from campaign queue' : `Enroll in: ${member.action}`
    actionBtn.addEventListener('click', () => {
      if (enrolled.has(member.id)) enrolled.delete(member.id)
      else enrolled.add(member.id)
      renderStats()
      renderList()
      renderDetail()
    })

    const note = document.createElement('p')
    note.className = 'demo-reply'
    note.textContent = 'Score factors are sample inputs: visit rhythm, reminder engagement, declined work, unused benefits, renewal proximity.'

    detail.append(top, meta, factors, actionBtn, note)
  }

  renderStats()
  renderList()
  renderDetail()
}
