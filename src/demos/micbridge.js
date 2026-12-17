export function mountMicBridge(body) {
  body.innerHTML = `
    <div class="mb-layout">
      <div class="mb-pipeline" data-pipeline>
        <div class="mb-node" data-node="ios">
          <span>iOS CAPTURE</span>
          <strong>48 kHz PCM</strong>
          <small>Actor-isolated buffer</small>
        </div>
        <div class="mb-wire" data-wire="one" aria-hidden="true"></div>
        <div class="mb-node" data-node="relay">
          <span>macOS RELAY</span>
          <strong data-buffer>idle buffer</strong>
          <small>Network.framework transport</small>
        </div>
        <div class="mb-wire" data-wire="two" aria-hidden="true"></div>
        <div class="mb-node" data-node="driver">
          <span>CoreAudio DRIVER</span>
          <strong>MicBridge Input</strong>
          <small>System input device</small>
        </div>
      </div>
      <div class="mb-controls">
        <button class="btn btn-primary demo-btn" type="button" data-stream>Start stream</button>
        <label class="demo-toggle"><input type="checkbox" data-jitter /><span></span> Simulate network jitter</label>
      </div>
      <div class="mb-stats">
        <div class="mb-stat"><span>Frames delivered</span><strong data-frames>0</strong></div>
        <div class="mb-stat"><span>Buffer depth</span><strong data-depth>0 ms</strong></div>
        <div class="mb-stat"><span>Transport</span><strong data-transport>idle</strong></div>
      </div>
      <p class="demo-reply" data-status aria-live="polite">Stopped. Start the stream to move PCM frames. XCTest covers transport and buffering.</p>
    </div>`

  const pipeline = body.querySelector('[data-pipeline]')
  const buffer = body.querySelector('[data-buffer]')
  const button = body.querySelector('[data-stream]')
  const jitter = body.querySelector('[data-jitter]')
  const framesEl = body.querySelector('[data-frames]')
  const depthEl = body.querySelector('[data-depth]')
  const transport = body.querySelector('[data-transport]')
  const status = body.querySelector('[data-status]')

  let timer = null
  let frames = 0
  let depth = 0

  const render = () => {
    framesEl.textContent = frames.toLocaleString('en-US')
    depthEl.textContent = `${Math.round(depth)} ms`
    buffer.textContent = timer ? `${Math.round(depth)} ms buffered` : 'idle buffer'
  }

  const stop = () => {
    if (timer) window.clearInterval(timer)
    timer = null
    pipeline.classList.remove('is-streaming')
    button.textContent = 'Start stream'
    transport.textContent = 'idle'
    depth = 0
    render()
  }

  button.addEventListener('click', () => {
    if (timer) {
      stop()
      status.textContent = 'Stream stopped. Buffered frames drained.'
      return
    }
    pipeline.classList.add('is-streaming')
    button.textContent = 'Stop stream'
    transport.textContent = 'streaming'
    status.textContent = jitter.checked
      ? 'Stream up on Network.framework · jitter injected.'
      : 'Stream up. 48 kHz PCM frames crossing from iOS capture to the relay.'
    timer = window.setInterval(() => {
      frames += 1024
      if (jitter.checked) {
        depth = Math.min(180, Math.max(18, depth + 9 + Math.random() * 14 - 6))
        transport.textContent = 'jitter · retransmit'
        status.textContent = 'Jitter injected. Relay buffer is absorbing late PCM frames.'
      } else {
        depth = depth > 12 ? depth * 0.82 + 12 * 0.18 : 12
        transport.textContent = 'streaming'
      }
      render()
    }, 120)
  })

  jitter.addEventListener('change', () => {
    if (!timer) return
    status.textContent = jitter.checked
      ? 'Jitter injected. Relay buffer is absorbing late PCM frames.'
      : 'Jitter cleared. Buffer draining back to steady state.'
  })

  render()

  return () => {
    if (timer) window.clearInterval(timer)
  }
}
