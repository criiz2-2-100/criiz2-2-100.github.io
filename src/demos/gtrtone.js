const CAPTURES = {
  clean: { label: 'Clean Room', gain: -12, character: 'headroom and sparkle' },
  crunch: { label: 'Crunch 57', gain: -6, character: 'mid-forward breakup' },
  lead: { label: 'Lead Stack', gain: 2, character: 'saturated sustain' },
  bass: { label: 'Bass DI', gain: -10, character: 'round low end' },
}

export function mountGtrtone(body) {
  body.innerHTML = `
    <div class="gt">
      <div class="gt-chain">
        <div class="gt-block"><span>INPUT</span><strong>Guitar</strong><small data-input-level>-18 dBFS</small></div>
        <span class="gt-arrow" aria-hidden="true">→</span>
        <div class="gt-block is-active" data-block="nam"><span>NAM CAPTURE</span><strong data-capture>Crunch 57</strong><small>trained input level</small></div>
        <span class="gt-arrow" aria-hidden="true">→</span>
        <div class="gt-block" data-block="asp"><span>ASP</span><strong>Auto processor</strong><small data-asp-state>On</small></div>
        <span class="gt-arrow" aria-hidden="true">→</span>
        <div class="gt-block"><span>OUT</span><strong>Stereo</strong><small data-out-level>-16 dBFS</small></div>
      </div>
      <div class="gt-controls">
        <label class="demo-field"><span>Capture</span>
          <select data-gt-capture>
            ${Object.entries(CAPTURES).map(([key, item]) => `<option value="${key}">${item.label}</option>`).join('')}
          </select>
        </label>
        <button class="btn btn-ghost demo-btn" type="button" data-tone-plan>Generate tone plan</button>
        <label class="demo-range"><span>Input drive <b data-drive-val>-18 dBFS</b></span><input type="range" min="-30" max="0" step="1" value="-18" data-gt-drive /></label>
        <label class="demo-toggle"><input type="checkbox" checked data-gt-asp /><span></span> ASP engaged</label>
        <div class="gt-meter" aria-hidden="true"><i data-meter-fill></i></div>
        <pre class="gt-plan" data-plan>Tone plan idle. Sample capture names, no audio engine loaded.</pre>
        <p class="demo-reply">Formats: Audio Unit · CLAP · VST3 · standalone. Scripted preview.</p>
      </div>
    </div>`

  const captureEl = body.querySelector('[data-gt-capture]')
  const driveEl = body.querySelector('[data-gt-drive]')
  const aspEl = body.querySelector('[data-gt-asp]')
  const captureName = body.querySelector('[data-capture]')
  const inputLevel = body.querySelector('[data-input-level]')
  const driveVal = body.querySelector('[data-drive-val]')
  const aspState = body.querySelector('[data-asp-state]')
  const aspBlock = body.querySelector('[data-block="asp"]')
  const outLevel = body.querySelector('[data-out-level]')
  const meterFill = body.querySelector('[data-meter-fill]')
  const plan = body.querySelector('[data-plan]')
  const planBtn = body.querySelector('[data-tone-plan]')

  const currentCapture = () => CAPTURES[captureEl.value] || CAPTURES.crunch

  const update = () => {
    const capture = currentCapture()
    const drive = Number(driveEl.value)
    const outDb = Math.min(0, Math.max(-48, drive + capture.gain + 6 - (aspEl.checked ? 2 : 0)))
    const level = Math.max(4, Math.min(100, Math.round(((outDb + 48) / 48) * 100)))
    captureName.textContent = capture.label
    inputLevel.textContent = `${drive} dBFS`
    driveVal.textContent = `${drive} dBFS`
    aspState.textContent = aspEl.checked ? 'On · gentle compression' : 'Bypassed'
    aspBlock.classList.toggle('is-off', !aspEl.checked)
    outLevel.textContent = `${outDb.toFixed(1)} dBFS${outDb >= -1 ? ' · near clip' : ''}`
    meterFill.style.setProperty('--level', String(level))
  }

  const buildPlan = () => {
    const capture = currentCapture()
    const drive = Number(driveEl.value)
    const aspText = aspEl.checked ? 'gentle compression, presence +2 dB' : 'bypassed'
    plan.textContent = [
      `Tone plan (scripted sample)`,
      `Capture: ${capture.label} at ${drive} dBFS`,
      `Character: ${capture.character}`,
      `ASP: ${aspText}`,
      `Format: Audio Unit / CLAP / VST3 / standalone`,
    ].join('\n')
  }

  ;[captureEl, driveEl, aspEl].forEach((control) => {
    control.addEventListener('input', update)
    control.addEventListener('change', update)
  })
  planBtn.addEventListener('click', buildPlan)

  update()
}
