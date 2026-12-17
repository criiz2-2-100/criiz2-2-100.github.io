import './style.css'
import './chat-widget.js'

const toggle = document.querySelector('.nav-toggle')
const links = document.getElementById('navLinks')

if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open')
    toggle.setAttribute('aria-expanded', String(open))
  })
  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('open')
      toggle.setAttribute('aria-expanded', 'false')
    })
  })
}

// Work page tag filtering.
const workGrid = document.getElementById('workGrid')
const workFilters = document.getElementById('workFilters')
if (workGrid && workFilters) {
  const cards = Array.from(workGrid.querySelectorAll('.project'))
  const tags = ['All', ...new Set(cards.map((c) => c.querySelector('.tag')?.textContent?.trim()).filter(Boolean))]
  let active = 'All'
  const render = () => {
    cards.forEach((c) => {
      const t = c.querySelector('.tag')?.textContent?.trim()
      c.style.display = active === 'All' || t === active ? '' : 'none'
    })
  }
  tags.forEach((tag) => {
    const btn = document.createElement('button')
    btn.textContent = tag
    btn.className = tag === active ? 'active' : ''
    btn.addEventListener('click', () => {
      active = tag
      workFilters.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn))
      render()
    })
    workFilters.appendChild(btn)
  })
  render()
}

// Contact form -> worker (stored in D1, announced in Discord).
const CONTACT_API = /\.github\.io$/i.test(location.hostname) ? 'https://2-2-100-entertainment-4dco7u.freebuff.site' : ''
const contactForm = document.getElementById('contactForm')
if (contactForm) {
  const status = document.getElementById('formStatus')
  const submit = contactForm.querySelector('button[type="submit"]')
  const loadedAt = Date.now()
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

  const setStatus = (text, isError = false) => {
    if (!status) return
    status.textContent = text
    status.classList.toggle('form-error', isError)
  }

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (contactForm.dataset.sending === 'true') return

    const data = new FormData(contactForm)
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      type: String(data.get('type') || '').trim(),
      message: String(data.get('message') || '').trim(),
      company_website: String(data.get('company_website') || ''),
      page: location.pathname,
      elapsedMs: Date.now() - loadedAt,
    }

    if (payload.name.length < 2) return setStatus('Please add your name.', true)
    if (!EMAIL_RE.test(payload.email)) return setStatus('Please add a valid email address.', true)
    if (payload.message.length < 5) return setStatus('Please add a short project note.', true)

    const label = submit ? submit.textContent : ''
    contactForm.dataset.sending = 'true'
    if (submit) {
      submit.disabled = true
      submit.textContent = 'Sending…'
    }
    setStatus('Sending your message…')

    try {
      const response = await fetch(`${CONTACT_API}/api/contact`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        if (response.status === 429) throw new Error('rate_limited')
        if (result.error === 'delivery_failed') throw new Error('delivery_failed')
        throw new Error(result.error || 'request_failed')
      }

      contactForm.reset()
      setStatus('Thanks — your message is with Christopher. He will reply to the email you provided.')
    } catch (error) {
      if (error.message === 'rate_limited') {
        setStatus('That is a few messages too many for now. Please try again in an hour, or email tidallchris2@gmail.com.', true)
      } else if (error.message === 'delivery_failed') {
        setStatus('The form could not deliver just now. Please email tidallchris2@gmail.com instead.', true)
      } else {
        setStatus('Something went wrong sending that. Please try again, or email tidallchris2@gmail.com.', true)
      }
    } finally {
      contactForm.dataset.sending = 'false'
      if (submit) {
        submit.disabled = false
        submit.textContent = label
      }
    }
  })
}

// Add the project demos link to every nav that does not have it in the HTML yet.
if (links && !links.querySelector('a[href="/demos.html"]')) {
  const demoLink = document.createElement('a')
  demoLink.href = '/demos.html'
  demoLink.textContent = 'Demos'
  const workLink = links.querySelector('a[href="/work.html"]')
  if (workLink) workLink.after(demoLink)
  else links.prepend(demoLink)
}

// Highlight the active nav link for the current page (works on /page and /page.html).
const normalizePath = (value) => (value || '').replace(/\.html?$/i, '').replace(/^\/+|\/+$/g, '') || 'index'
const path = normalizePath(location.pathname.split('/').pop() || '')
links?.querySelectorAll('a').forEach((a) => {
  const rawHref = a.getAttribute('href') || ''
  if (/^https?:/i.test(rawHref)) return
  const href = normalizePath(rawHref.split('/').pop() || '')
  if (href === path) a.classList.add('active')
})
