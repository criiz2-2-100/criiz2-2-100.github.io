const CLIPS = {
  drums: { name: 'Drum loop', kind: 'drums', seed: 11, duration: 8.0, peak: -1.2, rms: -14.8, centroid: 2840, onsets: 16, silent: false },
  pad: { name: 'Pad chord', kind: 'pad', seed: 23, duration: 12.0, peak: -6.4, rms: -22.1, centroid: 620, onsets: 1, silent: false },
  vocal: { name: 'Vocal phrase', kind: 'vocal', seed: 37, duration: 5.5, peak: -3.0, rms: -18.2, centroid: 1450, onsets: 9, silent: false },
  room: { name: 'Near-silent room', kind: 'room', seed: 41, duration: 4.0, peak: -46.0, rms: -51.2, centroid: 310, onsets: 0, silent: true },
}

const PLATES = [
  ['spectrogram', 'Spectrogram'],
  ['mel', 'Mel'],
  ['bands', 'Bands'],
  ['waveform', 'Waveform'],
  ['recurrence', 'Recurrence'],
  ['chroma', 'Chroma'],
]

const PALETTE = ['#05030b', '#1c1040', '#4b1d7a', '#8c2f8f', '#cb4a6c', '#f27f4b', '#f7c65c', '#fcf6b1']
const PITCHES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']

const noise = (x, y, seed) => {
  const value = Math.sin((x + 1) * 127.1 + (y + 1) * 311.7 + seed * 74.7) * 43758.5453
  return value - Math.floor(value)
}
const color = (value) => PALETTE[Math.max(0, Math.min(PALETTE.length - 1, Math.floor(value * PALETTE.length)))]

function energyAt(clip, x, y) {
  const nx = x
  const ny = y
  if (clip.kind === 'drums') {
    const hit = Math.pow(Math.max(0, Math.sin(nx * Math.PI * 16)), 10)
    return Math.min(1, hit * Math.exp(-ny * 2.4) + noise(x * 90, y * 64, clip.seed) * 0.17 * (1 - ny * 0.45))
  }
  if (clip.kind === 'pad') {
    const band = Math.exp(-Math.pow((ny - 0.28) * 5, 2)) + 0.7 * Math.exp(-Math.pow((ny - 0.55) * 7, 2)) + 0.5 * Math.exp(-Math.pow((ny - 0.78) * 9, 2))
    const swell = 0.65 + 0.35 * Math.sin(nx * Math.PI * 2.4) ** 2
    return Math.min(1, band * swell * 0.75 + noise(x * 44, y * 38, clip.seed) * 0.06)
  }
  if (clip.kind === 'vocal') {
    const phrase = Math.exp(-Math.pow((nx - 0.25) * 4, 2)) + 0.9 * Math.exp(-Math.pow((nx - 0.68) * 5, 2))
    const formant = Math.exp(-Math.pow((ny - 0.34) * 8, 2)) + 0.6 * Math.exp(-Math.pow((ny - 0.62) * 10, 2))
    return Math.min(1, phrase * formant * 0.9 + noise(x * 80, y * 52, clip.seed) * 0.05)
  }
  return Math.min(1, noise(x * 55, y * 55, clip.seed) * 0.12)
}

function drawSpectrogram(ctx, W, H, clip) {
  const cols = 120
  const rows = 64
  const cw = W / cols
  const rh = H / rows
  for (let c = 0; c < cols; c += 1) {
    for (let r = 0; r < rows; r += 1) {
      const value = energyAt(clip, c / cols, 1 - r / rows)
      if (value < 0.035) continue
      ctx.fillStyle = color(Math.min(1, value * 1.15))
      ctx.fillRect(c * cw, r * rh, cw + 0.5, rh + 0.5)
    }
  }
}

function drawMel(ctx, W, H, clip) {
  const cols = 90
  const rows = 44
  const cw = W / cols
  const rh = H / rows
  for (let c = 0; c < cols; c += 1) {
    for (let r = 0; r < rows; r += 1) {
      const value = energyAt(clip, (c + 0.5) / cols, 1 - (r + 0.5) / rows)
      ctx.fillStyle = color(Math.min(1, value * 1.05))
      ctx.fillRect(c * cw, r * rh, cw + 0.55, rh + 0.55)
    }
  }
}

function drawBands(ctx, W, H, clip) {
  const bands = 28
  const cols = 64
  const cw = W / cols
  const rh = H / bands
  const grid = []
  for (let b = 0; b < bands; b += 1) {
    let max = 0
    const row = []
    for (let c = 0; c < cols; c += 1) {
      const value = energyAt(clip, (c + 0.5) / cols, 1 - (b + 0.5) / bands)
      row.push(value)
      if (value > max) max = value
    }
    grid.push(row.map((value) => (max ? value / max : 0)))
  }
  for (let b = 0; b < bands; b += 1) {
    for (let c = 0; c < cols; c += 1) {
      ctx.fillStyle = color(grid[b][c] * 0.92)
      ctx.fillRect(c * cw, b * rh, cw + 0.4, rh + 0.4)
    }
  }
}

function envelopeAt(clip, t) {
  if (clip.kind === 'drums') return Math.pow(Math.max(0, Math.sin(t * Math.PI * 16)), 6) * 0.9 + 0.08
  if (clip.kind === 'pad') return 0.42 + 0.3 * Math.sin(t * Math.PI * 2.4) ** 2
  if (clip.kind === 'vocal') {
    const phrase = Math.exp(-Math.pow((t - 0.25) * 4, 2)) + 0.9 * Math.exp(-Math.pow((t - 0.68) * 5, 2))
    return Math.min(0.95, phrase + 0.06)
  }
  return 0.03 + noise(t * 60, 4, clip.seed) * 0.05
}

function drawWaveform(ctx, W, H, clip) {
  const bars = 150
  const gap = W / bars
  const mid = H / 2
  ctx.shadowBlur = 14
  ctx.shadowColor = 'rgba(124, 92, 255, 0.75)'
  for (let i = 0; i < bars; i += 1) {
    const t = (i + 0.5) / bars
    const amp = Math.min(1, envelopeAt(clip, t) * (0.72 + noise(i, 9, clip.seed) * 0.35))
    const height = Math.max(2, amp * (H * 0.43))
    const gradient = ctx.createLinearGradient(0, mid - height, 0, mid + height)
    gradient.addColorStop(0, '#7de8f7')
    gradient.addColorStop(0.5, '#b08bff')
    gradient.addColorStop(1, '#7de8f7')
    ctx.fillStyle = gradient
    ctx.fillRect(i * gap + 0.4, mid - height, Math.max(1.4, gap - 1), height * 2)
  }
  ctx.shadowBlur = 0
}

function drawRecurrence(ctx, W, H, clip) {
  const n = 76
  const cell = Math.min(W, H) / n
  const ox = (W - cell * n) / 2
  const oy = (H - cell * n) / 2
  for (let x = 0; x < n; x += 1) {
    for (let y = 0; y < n; y += 1) {
      const a = x / n
      const b = y / n
      let sim
      if (clip.kind === 'drums') {
        const pattern = (value) => Math.abs(Math.sin(value * Math.PI * 16))
        sim = Math.exp(-Math.abs(pattern(a) - pattern(b)) * 2.4) * 0.85
      } else if (clip.kind === 'pad') {
        sim = 0.32 + 0.3 * Math.exp(-Math.abs(a - b) * 3)
      } else if (clip.kind === 'vocal') {
        sim = Math.exp(-Math.abs(a - b) * 4.2) * 0.9 + Math.exp(-Math.pow(Math.abs(a - b) - 0.43, 2) * 90) * 0.42
      } else {
        sim = 0.05 + noise(x, y, clip.seed) * 0.12
      }
      sim = Math.min(1, sim + (x === y ? 0.2 : 0))
      ctx.fillStyle = color(sim)
      ctx.fillRect(ox + x * cell, oy + y * cell, cell + 0.5, cell + 0.5)
    }
  }
}

function drawChroma(ctx, W, H, clip) {
  const margin = 30
  const cols = 76
  const rows = 12
  const cw = (W - margin) / cols
  const rh = H / rows
  const weights = [0.12, 0.2, 0.86, 0.26, 0.3, 0.58, 0.18, 0.72, 0.36, 0.5, 0.16, 0.24]
  if (clip.kind === 'pad') {
    weights[2] = 0.92
    weights[5] = 0.8
    weights[9] = 0.76
  } else if (clip.kind === 'vocal') {
    weights[2] = 0.5
    weights[4] = 0.62
    weights[9] = 0.88
  } else if (clip.kind === 'room') {
    for (let i = 0; i < weights.length; i += 1) weights[i] = 0.08
  }
  ctx.font = '11px ui-monospace, Menlo, monospace'
  ctx.textBaseline = 'middle'
  for (let r = 0; r < rows; r += 1) {
    const y = r * rh
    ctx.fillStyle = '#9aa9bd'
    ctx.fillText(PITCHES[r], 4, y + rh / 2)
    for (let c = 0; c < cols; c += 1) {
      const t = (c + 0.5) / cols
      const env = envelopeAt(clip, t)
      const value = Math.min(1, weights[r] * (0.55 + env * 0.65) * (0.7 + noise(c, r, clip.seed) * 0.45))
      ctx.fillStyle = color(value)
      ctx.fillRect(margin + c * cw, y, cw + 0.5, rh + 0.2)
    }
  }
}

function drawPlate(canvas, plateKey, clip) {
  const ctx = canvas.getContext('2d')
  const W = canvas.width
  const H = canvas.height
  ctx.clearRect(0, 0, W, H)
  ctx.fillStyle = '#05030b'
  ctx.fillRect(0, 0, W, H)
  if (plateKey === 'spectrogram') drawSpectrogram(ctx, W, H, clip)
  else if (plateKey === 'mel') drawMel(ctx, W, H, clip)
  else if (plateKey === 'bands') drawBands(ctx, W, H, clip)
  else if (plateKey === 'waveform') drawWaveform(ctx, W, H, clip)
  else if (plateKey === 'recurrence') drawRecurrence(ctx, W, H, clip)
  else drawChroma(ctx, W, H, clip)
}

export function mountAudioAnalysis(body) {
  body.innerHTML = `
    <div class="aa-controls">
      <div>
        <span class="demo-label">SAMPLE CLIP</span>
        <div class="demo-chip-row" data-clips></div>
      </div>
      <div>
        <span class="demo-label">PLATE</span>
        <div class="aa-tabs" data-plates></div>
      </div>
    </div>
    <div class="aa-grid">
      <div class="aa-canvas-wrap">
        <canvas width="600" height="260" data-canvas aria-label="Synthetic analysis plate preview"></canvas>
        <div class="aa-caption"><span data-caption>SPECTROGRAM · DRUM LOOP</span><span>SYNTHETIC PREVIEW</span></div>
      </div>
      <div class="aa-json">
        <span class="demo-label">ANALYSIS.JSON</span>
        <pre data-json></pre>
        <div class="aa-flags" data-flags></div>
        <p class="demo-reply">Six plates per file · sample visuals, not measured audio.</p>
      </div>
    </div>`

  const clipRow = body.querySelector('[data-clips]')
  const plateRow = body.querySelector('[data-plates]')
  const canvas = body.querySelector('[data-canvas]')
  const caption = body.querySelector('[data-caption]')
  const json = body.querySelector('[data-json]')
  const flags = body.querySelector('[data-flags]')
  let clipKey = 'drums'
  let plateKey = 'spectrogram'

  const render = () => {
    const clip = CLIPS[clipKey]
    const plate = PLATES.find(([key]) => key === plateKey) || PLATES[0]
    drawPlate(canvas, plateKey, clip)
    caption.textContent = `${plate[1].toUpperCase()} · ${clip.name.toUpperCase()}`
    const manifest = {
      file: `sample_${clip.kind}.wav`,
      duration_s: clip.duration,
      peak_dbfs: clip.peak,
      rms_dbfs: clip.rms,
      spectral_centroid_hz: clip.centroid,
      onsets: clip.onsets,
      near_silent: clip.silent,
      plates: PLATES.map(([key]) => `${key}.png`),
    }
    json.textContent = JSON.stringify(manifest, null, 2)
    flags.replaceChildren()
    if (clip.silent) {
      const flag = document.createElement('span')
      flag.className = 'aa-flag'
      flag.textContent = 'near_silent: true'
      flags.append(flag)
    }
    clipRow.querySelectorAll('button').forEach((button) => button.classList.toggle('is-active', button.dataset.clip === clipKey))
    plateRow.querySelectorAll('button').forEach((button) => button.classList.toggle('is-active', button.dataset.plate === plateKey))
  }

  Object.entries(CLIPS).forEach(([key, clip]) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'demo-chip'
    button.dataset.clip = key
    button.textContent = clip.name
    button.addEventListener('click', () => {
      clipKey = key
      render()
    })
    clipRow.append(button)
  })

  PLATES.forEach(([key, label]) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'demo-chip'
    button.dataset.plate = key
    button.textContent = label
    button.addEventListener('click', () => {
      plateKey = key
      render()
    })
    plateRow.append(button)
  })

  render()
}
