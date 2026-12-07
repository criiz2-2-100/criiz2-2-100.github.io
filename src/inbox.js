import './style.css'
import './inbox.css'

const els = {
  status: document.getElementById('inboxStatus'),
  auth: document.getElementById('inboxAuth'),
  authTitle: document.getElementById('inboxAuthTitle'),
  authText: document.getElementById('inboxAuthText'),
  authViewer: document.getElementById('inboxAuthViewer'),
  signIn: document.getElementById('inboxSignIn'),
  retry: document.getElementById('inboxRetry'),
  app: document.getElementById('inboxApp'),
  viewer: document.getElementById('inboxViewer'),
  refresh: document.getElementById('inboxRefresh'),
  count: document.getElementById('inboxCount'),
  list: document.getElementById('inboxList'),
  detail: document.getElementById('inboxDetail'),
}

const state = {
  conversations: [],
  selectedId: null,
  viewer: null,
}

const shortDate = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

const fullDate = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

function formatDate(value, formatter = shortDate) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Unknown time' : formatter.format(date)
}

function previewText(conversation) {
  const text = conversation.firstMessage || conversation.messages?.[0]?.content || 'No messages yet'
  return String(text).replace(/\s+/g, ' ').trim().slice(0, 180)
}

function contactLink(contact) {
  if (!contact) return null
  const link = document.createElement('a')
  link.className = 'inbox-contact'
  link.textContent = contact
  if (contact.includes('@')) {
    link.href = `mailto:${contact}`
  } else {
    const phone = contact.replace(/[^\d+]/g, '')
    link.href = phone ? `tel:${phone}` : '#'
  }
  return link
}

function viewerLabel(viewer) {
  if (!viewer) return ''
  return [viewer.name, viewer.email].filter(Boolean).join(' · ') || (viewer.sub ? `Freebuff account ${viewer.sub}` : '')
}

function setSignOutVisible(visible) {
  document.querySelectorAll('[data-signout]').forEach((form) => {
    form.hidden = !visible
  })
}

function showStatus(text) {
  els.status.textContent = text
  els.status.hidden = false
}

function hideStatus() {
  els.status.hidden = true
}

function showAuth({ title, text, viewer = null, canSignIn = false, canSignOut = false, canRetry = false }) {
  els.app.hidden = true
  els.auth.hidden = false
  hideStatus()
  els.authTitle.textContent = title
  els.authText.textContent = text
  const label = viewerLabel(viewer)
  els.authViewer.textContent = label
  els.authViewer.hidden = !label
  els.signIn.hidden = !canSignIn
  els.retry.hidden = !canRetry
  setSignOutVisible(canSignOut)
}

function showApp() {
  els.auth.hidden = true
  els.app.hidden = false
  hideStatus()
  setSignOutVisible(true)
}

function emptyState(text) {
  const node = document.createElement('p')
  node.className = 'inbox-empty muted'
  node.textContent = text
  return node
}

function badge(text) {
  const node = document.createElement('span')
  node.className = 'inbox-badge'
  node.textContent = text
  return node
}

function renderList() {
  els.list.replaceChildren()
  for (const conversation of state.conversations) {
    const item = document.createElement('button')
    item.type = 'button'
    item.className = 'inbox-item'
    if (conversation.id === state.selectedId) item.classList.add('is-active')
    item.setAttribute('aria-current', conversation.id === state.selectedId ? 'true' : 'false')

    const top = document.createElement('span')
    top.className = 'inbox-item-top'
    const who = document.createElement('span')
    who.className = 'inbox-item-who'
    who.textContent = conversation.contact || 'Anonymous visitor'
    const when = document.createElement('time')
    when.className = 'inbox-item-time'
    when.dateTime = new Date(conversation.updatedAt).toISOString()
    when.textContent = formatDate(conversation.updatedAt)
    top.append(who, when)

    const preview = document.createElement('span')
    preview.className = 'inbox-item-preview'
    preview.textContent = previewText(conversation)

    const meta = document.createElement('span')
    meta.className = 'inbox-item-meta'
    if (conversation.page) meta.append(badge(conversation.page))
    if (conversation.country) meta.append(badge(conversation.country))
    const messageCount = conversation.messages?.length || 0
    meta.append(badge(`${messageCount} message${messageCount === 1 ? '' : 's'}`))

    item.append(top, preview, meta)
    item.addEventListener('click', () => {
      state.selectedId = conversation.id
      renderList()
      renderDetail(conversation)
    })
    els.list.append(item)
  }
}

function renderDetail(conversation) {
  els.detail.replaceChildren()
  if (!conversation) {
    els.detail.append(emptyState('Select a conversation to read it.'))
    return
  }

  const head = document.createElement('header')
  head.className = 'inbox-detail-head'

  const title = document.createElement('h2')
  title.textContent = conversation.contact || 'Anonymous visitor'
  head.append(title)

  if (conversation.contact) {
    const link = contactLink(conversation.contact)
    if (link) head.append(link)
  } else {
    const noContact = document.createElement('p')
    noContact.className = 'inbox-no-contact muted'
    noContact.textContent = 'No email or phone was captured in this conversation.'
    head.append(noContact)
  }

  const meta = document.createElement('p')
  meta.className = 'inbox-detail-meta'
  meta.textContent = [
    `Started ${formatDate(conversation.createdAt, fullDate)}`,
    conversation.page ? `Page ${conversation.page}` : null,
    conversation.country ? conversation.country : null,
    `${conversation.messages?.length || 0} messages`,
  ]
    .filter(Boolean)
    .join(' · ')
  head.append(meta)

  const body = document.createElement('div')
  body.className = 'inbox-detail-body'

  if (!conversation.messages?.length) {
    body.append(emptyState('No messages were stored for this conversation.'))
  } else {
    for (const message of conversation.messages) {
      const article = document.createElement('article')
      article.className = `inbox-message is-${message.role === 'assistant' ? 'assistant' : 'user'}`

      const messageHead = document.createElement('div')
      messageHead.className = 'inbox-message-head'
      const role = document.createElement('span')
      role.className = 'inbox-message-role'
      role.textContent = message.role === 'assistant' ? 'Scratch' : 'Visitor'
      const time = document.createElement('time')
      time.dateTime = new Date(message.createdAt).toISOString()
      time.textContent = formatDate(message.createdAt)
      messageHead.append(role, time)

      const text = document.createElement('p')
      text.className = 'inbox-message-body'
      text.textContent = message.content

      article.append(messageHead, text)
      body.append(article)
    }
  }

  els.detail.append(head, body)
  requestAnimationFrame(() => {
    body.scrollTop = body.scrollHeight
  })
}

function render() {
  const label = viewerLabel(state.viewer)
  els.viewer.textContent = label
  els.viewer.hidden = !label

  const count = state.conversations.length
  els.count.textContent = `${count} conversation${count === 1 ? '' : 's'}`
  showApp()

  if (!count) {
    els.list.replaceChildren(emptyState('No conversations yet.'))
    els.detail.replaceChildren(emptyState('New chats will appear here.'))
    return
  }

  if (!state.conversations.some((conversation) => conversation.id === state.selectedId)) {
    state.selectedId = state.conversations[0].id
  }
  renderList()
  renderDetail(state.conversations.find((conversation) => conversation.id === state.selectedId))
}

async function loadSession() {
  try {
    const response = await fetch('/auth/freebuff/session', {
      headers: { accept: 'application/json' },
      credentials: 'same-origin',
    })
    if (!response.ok) return null
    const data = await response.json()
    return data.user || null
  } catch {
    return null
  }
}

async function loadInbox() {
  els.refresh.disabled = true
  if (!state.conversations.length) {
    showStatus('Loading inbox…')
    els.auth.hidden = true
    els.app.hidden = true
  }

  try {
    const response = await fetch('/api/inbox', {
      headers: { accept: 'application/json' },
      credentials: 'same-origin',
    })
    const data = await response.json().catch(() => ({}))

    if (response.status === 401) {
      showAuth({
        title: 'Sign in to view the inbox',
        text: 'Use the owner Freebuff account. Only the owner can read these conversations.',
        canSignIn: true,
      })
      return
    }

    if (response.status === 403) {
      const viewer = await loadSession()
      showAuth({
        title: 'This account is not authorized',
        text: 'The inbox is limited to its owner. Sign out and sign in with the owner Freebuff account.',
        viewer,
        canSignOut: Boolean(viewer),
      })
      return
    }

    if (response.status === 503 && data.error === 'owner_not_configured') {
      const viewer = await loadSession()
      showAuth({
        title: 'Inbox owner is not configured',
        text: 'Add OWNER_EMAILS in Sites → Secrets, then sign in with the owner account.',
        viewer,
        canSignOut: Boolean(viewer),
      })
      return
    }

    if (!response.ok) throw new Error(data.error || `HTTP ${response.status}`)

    state.viewer = data.viewer || null
    state.conversations = Array.isArray(data.conversations) ? data.conversations : []
    render()
  } catch {
    const viewer = await loadSession()
    showAuth({
      title: 'Inbox unavailable',
      text: 'The inbox could not be loaded. Try again in a moment.',
      viewer,
      canSignOut: Boolean(viewer),
      canRetry: true,
    })
  } finally {
    els.refresh.disabled = false
  }
}

els.refresh.addEventListener('click', loadInbox)
els.retry.addEventListener('click', loadInbox)
loadInbox()
