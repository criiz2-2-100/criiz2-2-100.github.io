export function mountStudioCam(body) {
  body.innerHTML = `
    <div class="cam-layout">
      <div class="cam-preview">
        <div class="cam-scene" aria-hidden="true"></div>
        <div class="cam-rec"><span class="cam-rec-dot"></span> REC <span data-timer>00:00</span></div>
        <div class="cam-source">Logic Pro · stereo · 48 kHz</div>
      </div>
      <div class="cam-side">
        <button class="btn btn-primary demo-btn" type="button" data-record>Start recording</button>
        <div class="cam-meter" data-meter aria-hidden="true"></div>
        <label class="demo-toggle"><input type="checkbox" data-mirror /><span></span> Mirror camera</label>
        <div class="cam-meta">
          <div><span>Audio</span><strong>Core Audio process tap</strong></div>
          <div><span>Video</span><strong>1080p · 30 fps</strong></div>
          <div><span>Output</span><strong data-filename>StudioCam_2026-12-17_001.mp4</strong></div>
        </div>
        <p class="demo-reply" data-status aria-live="polite">Standby. No virtual audio cables.</p>
      </div>
    </div>`

  const layout = body.querySelector('.cam-layout')
  const preview = body.querySelector('.cam-preview')
  const meter = body.querySelector('[data-meter]')
  const button = body.querySelector('[data-record]')
  const timerNode = body.querySelector('[data-timer]')
  const filename = body.querySelector('[data-filename]')
  const mirror = body.querySelector('[data-mirror]')
  const status = body.querySelector('[data-status]')

  meter.innerHTML = Array.from({ length: 20 }, (_, i) => `<i style="--i:${i}"></i>`).join('')

  let timer = null
  let seconds = 0
  let take = 1

  const formatTime = (value) => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`
  const currentFilename = () => `StudioCam_2026-12-17_${String(take).padStart(3, '0')}.mp4`
  const setFilename = () => {
    filename.textContent = currentFilename()
  }

  button.addEventListener('click', () => {
    if (timer) {
      window.clearInterval(timer)
      timer = null
      layout.classList.remove('is-recording')
      button.textContent = 'Start recording'
      status.textContent = `Take ${String(take).padStart(2, '0')} saved as ${currentFilename()} · H.264 / AAC · ~/Movies/Studio Cam`
      take += 1
      setFilename()
      return
    }
    seconds = 0
    timerNode.textContent = '00:00'
    layout.classList.add('is-recording')
    button.textContent = 'Stop recording'
    status.textContent = 'Recording camera video and Logic Pro audio through one Core Audio process tap.'
    timer = window.setInterval(() => {
      seconds += 1
      timerNode.textContent = formatTime(seconds)
    }, 1000)
  })

  mirror.addEventListener('change', () => {
    preview.classList.toggle('is-mirrored', mirror.checked)
  })

  return () => {
    if (timer) window.clearInterval(timer)
  }
}
