const MOOD_REPLY = {
  calm: 'Vivi settles. Local model ready; nothing leaves this machine.',
  curious: 'Vivi tilts her head. "What are we looking at?"',
  happy: 'Vivi beams. "Good to see you."',
  sleepy: 'Vivi dims. "I will stay quiet until you need me."',
}

export function mountVivi(body) {
  body.innerHTML = `
    <div class="vivi-layout">
      <div class="vivi-desktop">
        <div class="vivi-window vivi-window-a">project_notes.md</div>
        <div class="vivi-window vivi-window-b">Calendar · 2 events</div>
        <div class="vivi-avatar" data-mood="calm">
          <div class="vivi-face" aria-hidden="true">
            <span class="vivi-eye left"></span>
            <span class="vivi-eye right"></span>
            <span class="vivi-mouth"></span>
          </div>
        </div>
        <span class="vivi-tag">VIVI · LOCAL MODEL</span>
      </div>
      <div class="vivi-side">
        <div class="demo-control-group">
          <span class="demo-label">MOOD</span>
          <div class="demo-chip-row">
            <button class="demo-chip is-active" type="button" data-mood="calm">Calm</button>
            <button class="demo-chip" type="button" data-mood="curious">Curious</button>
            <button class="demo-chip" type="button" data-mood="happy">Happy</button>
            <button class="demo-chip" type="button" data-mood="sleepy">Quiet</button>
          </div>
        </div>
        <div class="demo-control-group">
          <span class="demo-label">PRIVACY LEDGER · OPT-IN</span>
          <label class="demo-toggle"><input type="checkbox" data-toggle="screen" /><span></span> Screen look</label>
          <label class="demo-toggle"><input type="checkbox" data-toggle="cloud" /><span></span> Cloud voice</label>
        </div>
        <div class="demo-control-group">
          <span class="demo-label">SCRIPTED CHAT</span>
          <div class="demo-chip-row">
            <button class="demo-chip" type="button" data-ask="see">What can you see?</button>
            <button class="demo-chip" type="button" data-ask="focus">Help me focus.</button>
          </div>
          <p class="demo-reply" data-reply aria-live="polite">Local model ready. Nothing leaves this machine.</p>
          <ul class="vivi-ledger" data-ledger><li>Ledger is empty. No cloud calls made.</li></ul>
        </div>
      </div>
    </div>`

  const avatar = body.querySelector('.vivi-avatar')
  const reply = body.querySelector('[data-reply]')
  const ledger = body.querySelector('[data-ledger]')
  const screenToggle = body.querySelector('[data-toggle="screen"]')
  const cloudToggle = body.querySelector('[data-toggle="cloud"]')
  const ledgerItems = []

  const addLedger = (text) => {
    if (!ledgerItems.length) ledger.innerHTML = ''
    ledgerItems.unshift(text)
    if (ledgerItems.length > 3) ledgerItems.length = 3
    ledger.innerHTML = ''
    ledgerItems.forEach((item) => {
      const li = document.createElement('li')
      li.textContent = item
      ledger.append(li)
    })
  }

  body.querySelectorAll('button[data-mood]').forEach((button) => {
    button.addEventListener('click', () => {
      body.querySelectorAll('button[data-mood]').forEach((item) => item.classList.toggle('is-active', item === button))
      avatar.dataset.mood = button.dataset.mood
      reply.textContent = MOOD_REPLY[button.dataset.mood] || MOOD_REPLY.calm
    })
  })

  screenToggle.addEventListener('change', () => {
    addLedger(screenToggle.checked ? 'Screen look enabled · local only · just now' : 'Screen look disabled · just now')
    reply.textContent = screenToggle.checked
      ? 'A local screen look is allowed now. It never leaves this machine.'
      : 'Screen look is off. Vivi can only chat.'
  })

  cloudToggle.addEventListener('change', () => {
    addLedger(cloudToggle.checked ? 'Cloud voice opt-in · recorded in ledger · just now' : 'Cloud voice disabled · just now')
    reply.textContent = cloudToggle.checked
      ? 'Cloud voice is on for this preview. You can revoke it any time.'
      : 'Cloud voice is off. Everything stays local.'
  })

  body.querySelectorAll('[data-ask]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.ask === 'see') {
        reply.textContent = screenToggle.checked
          ? 'I see a notes window and a calendar (sample). One local look is logged in the ledger.'
          : 'Screen look is off. Turn it on in the privacy ledger and I can ground a look on local controls.'
      } else {
        reply.textContent = 'One thing at a time: close the extra tab, write the next small step, then start. I can keep the note.'
      }
    })
  })
}
