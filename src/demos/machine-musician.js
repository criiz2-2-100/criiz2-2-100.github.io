const SCALE = ['D4', 'E4', 'F4', 'G4', 'A4', 'B♭4', 'C5', 'D5', 'F5', 'A5']

export function mountMachineMusician(body) {
  body.innerHTML = `
    <div class="mm-layout">
      <div class="mm-stage">
        <div class="mm-pulse">
          <span><b data-pulse>IDLE</b> · 92 BPM · D MINOR</span>
          <span data-source>INPUT: MIC + MIDI</span>
        </div>
        <div class="mm-bars" data-bars aria-hidden="true"></div>
        <div class="mm-players">
          <div class="mm-player">
            <span>PLAYER 1 · SYNTH LEAD</span>
            <strong data-state="0">resting</strong>
            <small data-meta="0">Density 55% · follow</small>
          </div>
          <div class="mm-player">
            <span>PLAYER 2 · ELECTRIC PIANO</span>
            <strong data-state="1">resting</strong>
            <small data-meta="1">Density 55% · react 60%</small>
          </div>
        </div>
        <div class="mm-notes" data-notes aria-live="polite"></div>
      </div>
      <div class="mm-controls">
        <div>
          <span class="demo-label">INPUT MODE</span>
          <div class="demo-chip-row" data-inputs>
            <button class="demo-chip is-active" type="button" data-input="Mic + MIDI">Mic + MIDI</button>
            <button class="demo-chip" type="button" data-input="Mic / line">Mic / line</button>
            <button class="demo-chip" type="button" data-input="MIDI only">MIDI only</button>
          </div>
        </div>
        <label class="demo-range">
          <span>Density <b data-density-val>55%</b></span>
          <input type="range" min="10" max="100" step="5" value="55" data-density />
        </label>
        <label class="demo-range">
          <span>Reactiveness <b data-react-val>60%</b></span>
          <input type="range" min="0" max="100" step="5" value="60" data-react />
        </label>
        <button class="btn btn-primary demo-btn" type="button" data-listen>Start listening</button>
        <p class="demo-reply" data-status aria-live="polite">Waiting for input. It enters after listening to a few bars.</p>
      </div>
    </div>`

  const layout = body.querySelector('.mm-layout')
  const bars = body.querySelector('[data-bars]')
  bars.innerHTML = Array.from({ length: 28 }, (_, i) => `<i style="--i:${i}"></i>`).join('')
  const pulse = body.querySelector('[data-pulse]')
  const source = body.querySelector('[data-source]')
  const states = [body.querySelector('[data-state="0"]'), body.querySelector('[data-state="1"]')]
  const metas = [body.querySelector('[data-meta="0"]'), body.querySelector('[data-meta="1"]')]
  const players = Array.from(body.querySelectorAll('.mm-player'))
  const notes = body.querySelector('[data-notes]')
  const density = body.querySelector('[data-density]')
  const densityVal = body.querySelector('[data-density-val]')
  const react = body.querySelector('[data-react]')
  const reactVal = body.querySelector('[data-react-val]')
  const button = body.querySelector('[data-listen]')
  const status = body.querySelector('[data-status]')

  let inputMode = 'Mic + MIDI'
  let timer = null
  let tick = 0

  const setState = (index, text, playing) => {
    states[index].textContent = text
    players[index].classList.toggle('is-playing', playing)
  }

  const syncControls = () => {
    metas[0].textContent = `Density ${density.value}% · follow`
    metas[1].textContent = `Density ${density.value}% · react ${react.value}%`
    densityVal.textContent = `${density.value}%`
    reactVal.textContent = `${react.value}%`
  }

  const addNote = (note, offset = 0) => {
    const chip = document.createElement('span')
    chip.className = 'mm-note'
    chip.textContent = note
    if (offset > 0) chip.style.setProperty('--offset', String(offset))
    notes.prepend(chip)
    while (notes.childElementCount > 14) notes.lastElementChild.remove()
  }

  const stop = () => {
    if (timer) window.clearInterval(timer)
    timer = null
    layout.classList.remove('is-listening')
    setState(0, 'resting', false)
    setState(1, 'resting', false)
    button.textContent = 'Start listening'
    pulse.textContent = 'IDLE'
  }

  button.addEventListener('click', () => {
    if (timer) {
      stop()
      status.textContent = 'Stopped. Audio buffer released.'
      return
    }
    tick = 0
    notes.replaceChildren()
    layout.classList.add('is-listening')
    button.textContent = 'Stop listening'
    pulse.textContent = 'LISTENING'
    status.textContent = `Listening to ${inputMode.toLowerCase()}. Waiting a few bars before entering.`
    timer = window.setInterval(() => {
      tick += 1
      if (tick === 1) {
        setState(0, 'thinking', false)
        setState(1, 'listening', false)
        pulse.textContent = 'LOCKED'
        status.textContent = 'Pulse locked at 92 BPM · key centre D minor.'
        return
      }
      const densityValue = Number(density.value)
      const reactValue = Number(react.value)
      const first = tick % 5 === 0 ? 'resting' : 'playing'
      const second = (tick + 2) % 4 === 0 ? 'thinking' : first === 'playing' ? 'listening' : 'playing'
      setState(0, first, first === 'playing')
      setState(1, second, second === 'playing')
      if (first === 'playing' && (tick <= 3 || Math.random() * 100 < densityValue + 15)) {
        addNote(SCALE[(tick * 3) % SCALE.length])
      }
      if (second === 'playing' && Math.random() * 100 < reactValue) {
        addNote(SCALE[(tick * 2 + 4) % SCALE.length])
      }
      status.textContent = `Playing along · player 1 ${first} · player 2 ${second}. Leaves space between phrases.`
    }, 850)
  })

  body.querySelectorAll('[data-input]').forEach((control) => {
    control.addEventListener('click', () => {
      body.querySelectorAll('[data-input]').forEach((item) => item.classList.toggle('is-active', item === control))
      inputMode = control.dataset.input
      source.textContent = `INPUT: ${inputMode.toUpperCase()}`
      if (timer) status.textContent = `Listening to ${inputMode.toLowerCase()}.`
    })
  })

  density.addEventListener('input', syncControls)
  react.addEventListener('input', syncControls)
  syncControls()

  return () => {
    if (timer) window.clearInterval(timer)
  }
}
