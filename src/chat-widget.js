import './chat-widget.css'

const SESSION_KEY = 'fb_chat_session'
const PRODUCTION_API = 'https://2-2-100-entertainment-4dco7u.freebuff.site'
const API_BASE = /\.github\.io$/i.test(location.hostname) ? PRODUCTION_API : ''
const GREETING =
  "Hey, I'm Scratch — the record-spinning assistant for 2-2-100 Entertainment. Ask me about what we build, our projects, or starting one."
const DEFAULT_SUGGESTIONS = ['What do you build?', 'Tell me about GTRTONE', 'How do I start a project?']
const PAGE_SUGGESTIONS = {
  '/': ['What does 2-2-100 build?', 'Tell me about GTRTONE', 'How do I start a project?'],
  '/services': ['Which service fits an AI chatbot?', 'Do you build multi-agent systems?', 'How do engagements work?'],
  '/work': ['What have you shipped?', 'Tell me about Rally Up Bots', 'Can you build something like Vivi?'],
  '/gtrtone': ['What formats does GTRTONE support?', 'How does it handle NAM captures?', 'Can you build audio software?'],
  '/rally-up-bots': ['How do the six agents work?', 'What does Studio mode do?', 'Can you build a local agent console?'],
  '/vivi': ['What can Vivi do on screen?', 'How does the privacy ledger work?', 'Can you build a desktop AI app?'],
  '/mic': ['What does Mic do?', 'What was built in Swift?', 'Can you build macOS tooling?'],
  '/studio-cam': ['What does Studio Cam record?', 'How does it capture Logic Pro audio?', 'Can you build a macOS capture app?'],
  '/machine-musician': ['How does Machine Musician listen?', 'Which plugins can it host?', 'Can you build a JUCE audio app?'],
  '/cue': ['How does Cue build cue cards?', 'Does Cue work offline?', 'Can you build a local AI interview tool?'],
  '/club-desk': ['What does Club Desk do?', 'How are health scores calculated?', 'Can you build a retention dashboard?'],
  '/3pl-client-portal': ['What does the 3PL portal show?', 'How do exception rules work?', 'Can you build a multi-tenant portal?'],
  '/seller-portal': ['What does Seller Portal show?', 'How is at-risk stock calculated?', 'Can you build a customer stock portal?'],
  '/client-document-portal': ['How does document classification work?', 'What does the client upload link do?', 'Can you build a document intake portal?'],
  '/sonic-chroma': ['How does Sonic Chroma work?', 'What makes visualizations repeatable?', 'Can you build a music visualization?'],
  '/audio-analysis': ['What plates does the audio analyzer make?', 'What audio metrics does it report?', 'Can you build audio analysis tooling?'],
  '/kinde-audit': ['What does Kinde Audit check?', 'How does the identity audit work?', 'Can you audit our auth setup?'],
  '/about': ['Who is behind 2-2-100?', "What's the studio's background?", 'Where are you based?'],
  '/blog': ['What do you write about?', 'Tell me about the HUDDLE post', 'Can you build an agent system?'],
  '/contact': ['How do I start a project?', 'What are the engagement models?', 'What services do you offer?'],
  '/demo': ['What can Scratch do?', 'What does 2-2-100 build?', 'How do I start a project?'],
  '/demos': ['Show me the Studio Cam demo', 'Which projects have demos?', 'Tell me about Machine Musician'],
}

function suggestionsForPath() {
  const path = location.pathname
    .replace(/\/index\.html?$/i, '/')
    .replace(/\.html?$/i, '')
    .replace(/\/+$/, '')
  return PAGE_SUGGESTIONS[path || '/'] || DEFAULT_SUGGESTIONS
}
const ERROR_TEXT = {
  not_configured: "Scratch isn't connected to a model yet, so I can't answer. Email tidallchris2@gmail.com and Christopher will reply.",
  rate_limited: "That's a lot of messages for now — give it a few minutes, or email tidallchris2@gmail.com.",
  default: "I couldn't reach the model just then. Try again in a moment, or email tidallchris2@gmail.com.",
}

function getSessionId() {
  let id = sessionStorage.getItem(SESSION_KEY)
  if (!id) {
    id = (crypto.randomUUID?.() || String(Date.now()) + Math.random()).replace(/[^a-zA-Z0-9]/g, '').slice(0, 24)
    sessionStorage.setItem(SESSION_KEY, id)
  }
  return id
}

async function ask(messages) {
  const res = await fetch(`${API_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ sessionId: getSessionId(), page: location.pathname, messages }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const error = new Error(data.error || 'request_failed')
    error.code = data.error
    throw error
  }
  return data.reply
}

function el(tag, className, text) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text != null) node.textContent = text
  return node
}

// One chat engine, used by both the floating panel and the /demo inline chat.
function createChat({ log, form, input, seed = [], suggestions = suggestionsForPath() }) {
  const history = []
  let busy = false

  function bubble(role, text, pending = false) {
    const row = el('div', `chat-msg chat-msg-${role}`)
    if (role === 'assistant') {
      const face = el('img', 'chat-msg-face')
      face.src = '/assistant-avatar.webp'
      face.alt = ''
      face.width = 28
      face.height = 28
      row.append(face)
    }
    const body = el('div', 'chat-msg-body')
    if (pending) {
      body.append(el('span', 'chat-dot'), el('span', 'chat-dot'), el('span', 'chat-dot'))
      body.classList.add('is-typing')
    } else {
      body.textContent = text
    }
    row.append(body)
    log.append(row)
    log.scrollTop = log.scrollHeight
    return row
  }

  function seedGreeting() {
    if (log.childElementCount) return
    bubble('assistant', GREETING)
    const chips = el('div', 'chat-chips')
    suggestions.forEach((text) => {
      const chip = el('button', 'chat-chip', text)
      chip.type = 'button'
      chip.addEventListener('click', () => send(text))
      chips.append(chip)
    })
    log.append(chips)
  }

  async function send(raw) {
    const text = String(raw || '').trim()
    if (!text || busy) return
    busy = true
    input.value = ''
    log.querySelector('.chat-chips')?.remove()
    bubble('user', text)
    history.push({ role: 'user', content: text })
    const pendingRow = bubble('assistant', '', true)

    try {
      const reply = await ask(history.slice(-12))
      pendingRow.remove()
      bubble('assistant', reply)
      history.push({ role: 'assistant', content: reply })
    } catch (error) {
      pendingRow.remove()
      bubble('assistant', ERROR_TEXT[error.code] || ERROR_TEXT.default)
      if (error.code === 'invalid_request' || error.code === 'upstream') history.pop()
    } finally {
      busy = false
      input.focus()
    }
  }

  seed.forEach((message) => {
    bubble(message.role, message.content)
    history.push(message)
  })
  if (!seed.length) seedGreeting()

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    send(input.value)
  })

  return { send }
}

function mountPanel() {
  const wrap = el('div', 'assistant')
  wrap.innerHTML = `
    <button class="assistant-launcher" type="button" aria-label="Chat with Scratch, the studio assistant" aria-expanded="false">
      <span class="assistant-launcher-ring"></span>
      <img src="/assistant-avatar.webp" alt="" width="64" height="64" />
    </button>
    <section class="assistant-panel" role="dialog" aria-label="Chat with Scratch" hidden>
      <header class="assistant-head">
        <img class="assistant-face" src="/assistant-avatar.webp" alt="" width="48" height="48" />
        <div class="assistant-id">
          <strong>Scratch</strong>
          <span>2-2-100 assistant · replies in seconds</span>
        </div>
        <button class="assistant-close" type="button" aria-label="Close chat">✕</button>
      </header>
      <div class="assistant-log" role="log" aria-live="polite" aria-label="Conversation"></div>
      <form class="assistant-form" autocomplete="off">
        <input class="assistant-input" type="text" name="message" placeholder="Ask about a project, timeline or quote…" maxlength="1500" aria-label="Your message" />
        <button class="assistant-send" type="submit" aria-label="Send message">↑</button>
      </form>
      <p class="assistant-foot">Live AI assistant. Leave your email and Christopher will follow up.</p>
    </section>`

  const launcher = wrap.querySelector('.assistant-launcher')
  const panel = wrap.querySelector('.assistant-panel')
  const close = wrap.querySelector('.assistant-close')
  const log = wrap.querySelector('.assistant-log')
  const form = wrap.querySelector('.assistant-form')
  const input = wrap.querySelector('.assistant-input')

  createChat({ log, form, input })

  const setOpen = (open) => {
    panel.hidden = !open
    launcher.setAttribute('aria-expanded', String(open))
    wrap.classList.toggle('is-open', open)
    if (open) {
      requestAnimationFrame(() => input.focus())
    } else {
      launcher.focus({ preventScroll: true })
    }
  }

  launcher.addEventListener('click', () => setOpen(panel.hidden))
  close.addEventListener('click', () => setOpen(false))
  wrap.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false)
  })

  document.body.append(wrap)
}

// The /demo page has a full-size chat on the page; elsewhere a floating panel mounts.
const demoLog = document.getElementById('chat')
const demoForm = document.getElementById('chatForm')
const demoInput = document.getElementById('chatInput')

if (demoLog && demoForm && demoInput) {
  createChat({ log: demoLog, form: demoForm, input: demoInput })
} else {
  mountPanel()
}
