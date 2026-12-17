const CARDS = {
  launch: {
    opening: 'We froze the installer first, then proved the clean path.',
    bullets: ['Cut scope to one loop on day one', 'Test the no-model state before demo', 'Demo only after three clean-machine checks'],
    ask: ['What had to be true before you demoed?', 'Which piece did you cut on day one?'],
  },
  scope: {
    opening: 'Two weeks works when day one cuts scope.',
    bullets: ['One loop: install, rally, export', 'Everything else becomes a follow-up', 'Freeze the smallest path that can fail'],
    ask: ['How did you decide what to cut?', 'What did you move to follow-up?'],
  },
  proud: {
    opening: 'The proudest build removes a cable from the studio.',
    bullets: ['Camera video and Logic audio in one MP4', 'Core Audio process tap, not virtual cables', 'Records straight into ~/Movies/Studio Cam'],
    ask: ['What problem did that cable removal solve?', 'What was the hardest part of the capture?'],
  },
}

function topicFor(question) {
  const text = question.toLowerCase()
  if (/(proud|camera|audio|cable|logic|record|video)/.test(text)) return 'proud'
  if (/(cut|scope|deadline|week|plan|follow)/.test(text)) return 'scope'
  if (/(launch|ship|demo|install|test|release)/.test(text)) return 'launch'
  return 'scope'
}

export function mountCue(body) {
  body.innerHTML = `
    <div class="cue-layout">
      <div class="cue-bank">
        <span class="demo-label">STORY BANK · SAMPLE</span>
        <ul class="cue-stories">
          <li><b>Six-agent launch</b>We shipped a local-first six-agent console. Day one froze the installer; the demo happened only after clean-machine checks passed.</li>
          <li><b>Tight scope</b>For a two-week launch we cut scope to one loop: install, rally, export. Everything else moved to follow-up.</li>
          <li><b>Proudest build</b>A Mac app that records camera video with Logic Pro audio from a process tap — no virtual audio cables.</li>
        </ul>
      </div>
      <div class="cue-console">
        <div class="demo-chip-row">
          <button class="demo-chip is-active" type="button" data-mode="answer">Answer mode</button>
          <button class="demo-chip" type="button" data-mode="ask">Ask-them mode</button>
        </div>
        <div class="demo-chip-row">
          <button class="demo-chip" type="button" data-q="launch">Hard launch</button>
          <button class="demo-chip" type="button" data-q="scope">Tight scope</button>
          <button class="demo-chip" type="button" data-q="proud">Proudest build</button>
        </div>
        <form class="demo-inline-form" data-cue-form>
          <input type="text" data-question placeholder="Or type a question…" maxlength="90" aria-label="Interview question" />
          <button class="btn btn-primary demo-btn" type="submit">Build cue card</button>
        </form>
        <div class="cue-card">
          <span class="cue-card-kicker" data-kicker>ANSWER MODE · SCRIPTED</span>
          <h3 data-opening>Pick a question to build a cue card.</h3>
          <ul data-bullets><li>Only your story bank enters the card.</li></ul>
        </div>
        <p class="demo-reply" data-note aria-live="polite">Numbers stay inside the sample story bank. Scripted preview.</p>
      </div>
    </div>`

  const opening = body.querySelector('[data-opening]')
  const bullets = body.querySelector('[data-bullets]')
  const kicker = body.querySelector('[data-kicker]')
  const note = body.querySelector('[data-note]')
  const form = body.querySelector('[data-cue-form]')
  const input = body.querySelector('[data-question]')
  let mode = 'answer'
  let topic = 'launch'

  const renderCard = (sourceNote = '') => {
    const card = CARDS[topic] || CARDS.scope
    bullets.replaceChildren()
    if (mode === 'ask') {
      kicker.textContent = 'ASK-THEM MODE · SCRIPTED'
      opening.textContent = 'Two questions ranked from your bank.'
      card.ask.forEach((question) => {
        const li = document.createElement('li')
        li.textContent = question
        bullets.append(li)
      })
    } else {
      kicker.textContent = 'ANSWER MODE · SCRIPTED'
      opening.textContent = card.opening
      card.bullets.forEach((bullet) => {
        const li = document.createElement('li')
        li.textContent = bullet
        bullets.append(li)
      })
    }
    note.textContent = sourceNote || 'Only the sample story bank is used. Numbers outside it are removed before the card appears.'
  }

  body.querySelectorAll('[data-mode]').forEach((button) => {
    button.addEventListener('click', () => {
      body.querySelectorAll('[data-mode]').forEach((item) => item.classList.toggle('is-active', item === button))
      mode = button.dataset.mode
      renderCard()
    })
  })

  body.querySelectorAll('[data-q]').forEach((button) => {
    button.addEventListener('click', () => {
      topic = button.dataset.q
      input.value = ''
      body.querySelectorAll('[data-q]').forEach((item) => item.classList.toggle('is-active', item === button))
      renderCard()
    })
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const question = input.value.trim()
    if (!question) {
      const fallback = body.querySelector(`[data-q="${topic}"]`)
      body.querySelectorAll('[data-q]').forEach((item) => item.classList.toggle('is-active', item === fallback))
      renderCard('Pick a question or type one to build a scripted card.')
      return
    }
    topic = topicFor(question)
    body.querySelectorAll('[data-q]').forEach((item) => item.classList.remove('is-active'))
    renderCard(`Scripted match for “${question}”. Sample story bank only.`)
    input.value = ''
  })

  renderCard()
}
