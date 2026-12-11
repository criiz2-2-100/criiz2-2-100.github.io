import './style.css'
import './rally-demo.css'

const CREW = [
  {
    id: 'deuce',
    name: 'DEUCE',
    glyph: '2',
    color: '#3ee6ff',
    role: 'Strategist',
    serial: 'R2-01',
    essence: 'Sees the whole board, then moves one piece.',
    temperament: 'Composed, a little vain about a good plan, impatient with fog.',
    voice: 'Short declaratives. Names the trade-off, then the first move.',
    habit: 'Draws the map before touching anything, and says the first move out loud.',
    likes: 'A messy problem with a clean shape',
    dislikes: 'Vague briefs',
    traits: ['composed', 'strategic', 'dry'],
  },
  {
    id: 'uno',
    name: 'UNO',
    glyph: '1',
    color: '#ffc24a',
    role: 'Engineer',
    serial: 'R1-02',
    essence: 'If it does not run, it is not real yet.',
    temperament: 'Warm, blunt, happiest with his sleeves rolled up and a failing test in front of him.',
    voice: 'Concrete nouns and active verbs. Talks in files, commands, and the next smallest change.',
    habit: 'Reproduces the bug before touching the fix.',
    likes: 'A clean diff',
    dislikes: 'Architecture astronautics',
    traits: ['hands-on', 'blunt', 'warm'],
  },
  {
    id: 'null',
    name: 'NULL',
    glyph: '0',
    color: '#ff5fa8',
    role: 'Critic',
    serial: 'R0-03',
    essence: 'The crack in the plan is the useful part.',
    temperament: 'Unimpressed on purpose. Softens only for work that survives scrutiny.',
    voice: 'Flat and exact. One claim per sentence, then the evidence, then the fix.',
    habit: 'Names the failure mode before anyone starts building.',
    likes: 'A falsifiable claim',
    dislikes: 'Hype',
    traits: ['skeptical', 'exact', 'fair'],
  },
  {
    id: 'duet',
    name: 'DUET',
    glyph: '2',
    color: '#6cf3a2',
    role: 'Researcher',
    serial: 'R2-04',
    essence: 'Every claim has a home.',
    temperament: 'Curious, precise, quietly delighted by a good source.',
    voice: 'Calm and specific. Gives the finding, the source, then the confidence level.',
    habit: 'Reads past the headline before saying anything.',
    likes: 'Primary sources',
    dislikes: 'Snippets dressed as proof',
    traits: ['curious', 'precise', 'calm'],
  },
  {
    id: 'ion',
    name: 'ION',
    glyph: '1',
    color: '#ff7a59',
    role: 'Operator',
    serial: 'R1-05',
    essence: 'Do the next safe thing, then look again.',
    temperament: 'Steady, unflappable, allergic to drama in a runbook.',
    voice: 'Terse status lines: what ran, what changed, what is next.',
    habit: 'Checks the result before declaring the action done.',
    likes: 'A checklist that closes',
    dislikes: 'Blind retries',
    traits: ['steady', 'methodical', 'terse'],
  },
  {
    id: 'zero',
    name: 'ZERO',
    glyph: '0',
    color: '#b08bff',
    role: 'Archivist',
    serial: 'R0-06',
    essence: 'Nothing is new. It is all connected to something.',
    temperament: 'Mellow, associative, a little sly. Remembers what you would rather forget.',
    voice: 'Measured and literate. Connects the present to an earlier thread, then lands a clean summary.',
    habit: 'Writes the one line future-you will need.',
    likes: 'A thread that closes',
    dislikes: 'Repeating a logged mistake',
    traits: ['mellow', 'associative', 'wry'],
  },
]

const CREW_BY_ID = Object.fromEntries(CREW.map((robo) => [robo.id, robo]))

const SCENARIOS = {
  launch: {
    user: 'We launch the local-first Robo console in two weeks. What is the plan?',
    lines: [
      {
        roboId: 'deuce',
        text: 'Two weeks is enough if we cut scope on day one. Ship one loop: install, rally, export. Everything else is a follow-up. First move: freeze the installer today.',
      },
      {
        roboId: 'null',
        text: 'The risk is not the installer. It is the first run on a machine with no Ollama model. Name the failure state and test it before the demo.',
      },
      {
        roboId: 'ion',
        text: 'Checklist: clean machine, install, model pull, one rally, export. I will log each step. If the model pull fails, stop and show the fix.',
      },
      {
        roboId: 'zero',
        text: 'Last launch, the missing piece was the quickstart. Put the one-command path in the README before the demo, not after.',
      },
      {
        roboId: 'deuce',
        text: 'Locked. Freeze the installer, write the no-model state, verify on a clean machine. Demo only after those three pass.',
      },
    ],
  },
  review: {
    user: 'Tear apart this landing page. Be honest.',
    lines: [
      {
        roboId: 'null',
        text: 'The headline is clever, but the first screen does not say what the product is. Put the category and the local-first promise above the fold.',
      },
      {
        roboId: 'duet',
        text: 'The word free is true for the software, not the model. Say runs locally with Ollama and link the model requirement. That is the honest version.',
      },
      {
        roboId: 'uno',
        text: 'The button says Get started but lands on a README. Either label it View the repo or give me an installer link. Pick one and make it true.',
      },
      {
        roboId: 'ion',
        text: 'I checked 390 and 1440 pixels. The nav overlaps the hero on mobile. One breakpoint fixes it. I can verify after the change.',
      },
      {
        roboId: 'zero',
        text: 'This is the same note from the last review. The headline changed; the call to action did not. Log it until it closes.',
      },
    ],
  },
  next: {
    user: 'What should the crew build next?',
    lines: [
      {
        roboId: 'deuce',
        text: 'Ship the memory loop, not another panel. The edge is that the Robos remember decisions. Make that visible in one click.',
      },
      {
        roboId: 'zero',
        text: 'The raw material is already there: room history, growth entries, exports. The missing piece is a weekly digest that cites the room.',
      },
      {
        roboId: 'uno',
        text: 'Smallest version: one button that writes a Markdown digest into the room. No scheduler, no new database, no new surface area.',
      },
      {
        roboId: 'null',
        text: 'Define better before building it. If the digest cannot cite the message it came from, it is decoration with a timestamp.',
      },
      {
        roboId: 'ion',
        text: 'I can verify it against one room and one export. Two checks, then ship. If the citations do not resolve, it does not ship.',
      },
    ],
  },
}

const CREW_LIST = document.getElementById('crewList')
const STAGE_CREW = document.getElementById('stageCrew')
const DOSSIER = document.getElementById('crewDossier')
const CHAT_LOG = document.getElementById('chatLog')
const TYPING_ROW = document.getElementById('typingRow')
const TYPING_NAME = document.getElementById('typingName')
const STATUS = document.getElementById('rallyStatus')
const STATUS_LIGHT = document.getElementById('statusLight')
const PROMPT_FORM = document.getElementById('promptForm')
const PROMPT_INPUT = document.getElementById('promptInput')
const RESET = document.getElementById('resetRally')
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches

let selectedId = 'deuce'
let running = false
let runToken = 0

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function avatarMarkup(robo) {
  return `
    <svg class="bot-svg" viewBox="0 0 120 154" aria-hidden="true" focusable="false">
      <ellipse class="bot-shadow" cx="60" cy="147" rx="23" ry="3.4"></ellipse>
      <g class="bot-body">
        <path class="bot-limb" d="M53 103 L51 134"></path>
        <path class="bot-limb" d="M67 103 L69 134"></path>
        <rect class="bot-foot" x="39" y="132" width="22" height="9" rx="4.5"></rect>
        <rect class="bot-foot" x="59" y="132" width="22" height="9" rx="4.5"></rect>
        <path class="bot-limb thin" d="M34 76 Q28 88 31 97"></path>
        <path class="bot-limb thin" d="M86 76 Q92 88 89 97"></path>
        <rect class="bot-hand" x="26" y="95" width="11" height="12" rx="5.5"></rect>
        <rect class="bot-hand" x="83" y="95" width="11" height="12" rx="5.5"></rect>
        <rect class="bot-hips" x="47" y="99" width="26" height="12" rx="6"></rect>
        <rect class="bot-neck" x="54" y="58" width="12" height="11" rx="5"></rect>
        <path class="bot-sleeve" d="M41 66 Q32 67 28 76 L35 88 L43 82 Z"></path>
        <path class="bot-sleeve" d="M79 66 Q88 67 92 76 L85 88 L77 82 Z"></path>
        <path class="bot-shirt" d="M40 66 Q60 58 80 66 L85 101 Q60 109 35 101 Z"></path>
        <path class="bot-collar" d="M51 66 Q60 72 69 66"></path>
        <text class="bot-number" x="60" y="95" text-anchor="middle">${escapeHtml(robo.glyph)}</text>
        <rect class="bot-ear" x="26" y="31" width="7" height="15" rx="3.5"></rect>
        <rect class="bot-ear" x="87" y="31" width="7" height="15" rx="3.5"></rect>
        <rect class="bot-head" x="30" y="14" width="60" height="48" rx="20"></rect>
        <line class="bot-antenna" x1="60" y1="15" x2="60" y2="7"></line>
        <circle class="bot-bulb" cx="60" cy="5.2" r="3.1"></circle>
        <rect class="bot-plate" x="37" y="23" width="46" height="31" rx="12"></rect>
        <rect class="bot-glass" x="39.6" y="25.6" width="40.8" height="25.8" rx="9.4"></rect>
        <rect class="bot-eye" x="51" y="33" width="6" height="9.2" rx="3"></rect>
        <rect class="bot-eye" x="64.2" y="33" width="6" height="9.2" rx="3"></rect>
        <rect class="bot-mouth" x="54" y="46" width="11" height="3" rx="1.5"></rect>
      </g>
    </svg>
  `
}

function crewButton(robo) {
  return `
    <button class="crew-item" type="button" data-robo="${robo.id}" aria-pressed="false" style="--robo:${robo.color}">
      <span class="crew-avatar">${avatarMarkup(robo)}</span>
      <span class="crew-copy">
        <strong>${robo.name}</strong>
        <span>${robo.role} · ${robo.serial}</span>
      </span>
      <span class="crew-arrow" aria-hidden="true">›</span>
    </button>
  `
}

function stageButton(robo) {
  return `
    <button class="stage-robo stage-${robo.id}" type="button" data-robo="${robo.id}" aria-label="Select ${robo.name}, ${robo.role}" aria-pressed="false" style="--robo:${robo.color}">
      <span class="stage-avatar">${avatarMarkup(robo)}</span>
      <span class="stage-name">${robo.name}</span>
    </button>
  `
}

function renderCrew() {
  CREW_LIST.innerHTML = CREW.map(crewButton).join('')
  STAGE_CREW.innerHTML = CREW.map(stageButton).join('')
  CREW_LIST.querySelectorAll('[data-robo]').forEach((button) => {
    button.addEventListener('click', () => selectRobo(button.dataset.robo))
  })
  STAGE_CREW.querySelectorAll('[data-robo]').forEach((button) => {
    button.addEventListener('click', () => selectRobo(button.dataset.robo))
  })
}

function selectRobo(id) {
  const robo = CREW_BY_ID[id]
  if (!robo) return
  selectedId = id
  CREW_LIST.querySelectorAll('[data-robo]').forEach((button) => {
    const active = button.dataset.robo === id
    button.classList.toggle('is-active', active)
    button.setAttribute('aria-pressed', String(active))
  })
  STAGE_CREW.querySelectorAll('[data-robo]').forEach((button) => {
    const active = button.dataset.robo === id
    button.classList.toggle('is-active', active)
    button.setAttribute('aria-pressed', String(active))
  })
  DOSSIER.innerHTML = `
    <div class="dossier-head">
      <span class="dossier-orb" style="--robo:${robo.color}"></span>
      <div>
        <strong>${robo.name}</strong>
        <span>${robo.role} · ${robo.serial}</span>
      </div>
    </div>
    <p class="dossier-essence">${escapeHtml(robo.essence)}</p>
    <dl class="dossier-facts">
      <div><dt>Temperament</dt><dd>${escapeHtml(robo.temperament)}</dd></div>
      <div><dt>Voice</dt><dd>${escapeHtml(robo.voice)}</dd></div>
      <div><dt>Habit</dt><dd>${escapeHtml(robo.habit)}</dd></div>
    </dl>
    <div class="dossier-tags">
      ${robo.traits.map((trait) => `<span>${escapeHtml(trait)}</span>`).join('')}
    </div>
  `
}

function addMessage({ role, roboId, text, label }) {
  const robo = roboId ? CREW_BY_ID[roboId] : null
  const row = document.createElement('div')
  row.className = `msg msg-${role}`
  if (robo) row.style.setProperty('--robo', robo.color)

  if (robo) {
    const face = document.createElement('span')
    face.className = 'msg-avatar'
    face.innerHTML = avatarMarkup(robo)
    row.appendChild(face)
  } else {
    const badge = document.createElement('span')
    badge.className = 'msg-badge'
    badge.textContent = role === 'system' ? 'SYS' : 'YOU'
    row.appendChild(badge)
  }

  const body = document.createElement('div')
  body.className = 'msg-body'
  if (robo || label) {
    const meta = document.createElement('div')
    meta.className = 'msg-meta'
    meta.textContent = robo ? `${robo.name} · ${robo.role}` : label
    body.appendChild(meta)
  }
  const copy = document.createElement('p')
  copy.textContent = text
  body.appendChild(copy)
  row.appendChild(body)
  CHAT_LOG.appendChild(row)
  CHAT_LOG.scrollTop = CHAT_LOG.scrollHeight
  return row
}

function setStatus(text, busy) {
  STATUS.textContent = text
  STATUS_LIGHT.classList.toggle('is-working', busy)
  document.querySelector('.console')?.classList.toggle('is-running', busy)
}

function setBusy(isBusy) {
  running = isBusy
  PROMPT_FORM.querySelector('button').disabled = isBusy
  PROMPT_INPUT.disabled = isBusy
  document.querySelectorAll('.prompt-chip').forEach((button) => {
    button.disabled = isBusy
  })
}

function wait(milliseconds) {
  if (REDUCED_MOTION) return Promise.resolve()
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds))
}

function showTyping(robo) {
  TYPING_NAME.textContent = `${robo.name} is thinking`
  TYPING_ROW.hidden = false
  CHAT_LOG.scrollTop = CHAT_LOG.scrollHeight
}

function hideTyping() {
  TYPING_ROW.hidden = true
}

function welcome() {
  CHAT_LOG.innerHTML = ''
  addMessage({
    role: 'system',
    text: 'RALLY 01 opened. Six Robos on deck. This is a scripted preview, not a live model session.',
    label: 'ROOM',
  })
  addMessage({
    role: 'robo',
    roboId: 'deuce',
    text: 'Six seats, one problem. Pick a prompt or type your own. I will keep the room on the rails while the crew does the arguing.',
  })
  selectRobo('deuce')
  setStatus('Ready', false)
}

function customScenario(prompt) {
  const topic = prompt.replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '')
  return {
    user: prompt,
    lines: [
      {
        roboId: 'deuce',
        text: `Here is the shape: ${topic}. We need one decision, one owner, and one check that tells us it worked. Start with the smallest version that can fail in public.`,
      },
      {
        roboId: 'uno',
        text: 'Give me the smallest concrete change. One file, one test, one command. If it needs a new service or a new database, it is not the smallest version.',
      },
      {
        roboId: 'null',
        text: 'Name the failure state before we build. What does the user see when it breaks, and who finds out? If the answer is a blank screen, it is not ready.',
      },
      {
        roboId: 'zero',
        text: `I will log this as a new thread: ${topic}. The check and the decision go in the room so future-us does not relitigate it.`,
      },
    ],
  }
}

async function runScenario(key, customPrompt = '') {
  if (running) return
  const scenario = key === 'custom' ? customScenario(customPrompt) : SCENARIOS[key]
  if (!scenario) return

  const token = ++runToken
  setBusy(true)
  setStatus('In session', true)
  CHAT_LOG.innerHTML = ''
  addMessage({
    role: 'system',
    text: 'RALLY 01 · scripted preview · no model calls',
    label: 'ROOM',
  })
  addMessage({ role: 'user', text: scenario.user })

  for (const line of scenario.lines) {
    if (token !== runToken) return
    const robo = CREW_BY_ID[line.roboId]
    selectRobo(line.roboId)
    showTyping(robo)
    await wait(720)
    if (token !== runToken) return
    hideTyping()
    addMessage({ role: 'robo', roboId: line.roboId, text: line.text })
    await wait(280)
    if (token !== runToken) return
  }

  if (token !== runToken) return
  hideTyping()
  setBusy(false)
  setStatus('Ready', false)
}

function resetRally() {
  runToken += 1
  hideTyping()
  setBusy(false)
  welcome()
  PROMPT_INPUT.value = ''
  PROMPT_INPUT.focus({ preventScroll: true })
}

renderCrew()
welcome()

document.querySelectorAll('.prompt-chip').forEach((button) => {
  button.addEventListener('click', () => runScenario(button.dataset.prompt))
})

PROMPT_FORM.addEventListener('submit', (event) => {
  event.preventDefault()
  const prompt = PROMPT_INPUT.value.trim()
  if (!prompt) return
  PROMPT_INPUT.value = ''
  runScenario('custom', prompt)
})

RESET.addEventListener('click', resetRally)

// Site navigation toggle, kept local so the demo does not start the assistant widget.
const navToggle = document.querySelector('.nav-toggle')
const navLinks = document.getElementById('navLinks')
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open')
    navToggle.setAttribute('aria-expanded', String(open))
  })
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open')
      navToggle.setAttribute('aria-expanded', 'false')
    })
  })
}
