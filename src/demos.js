import './main.js'
import './demos.css'
import { mountBloomstone, mountRally } from './demos/launch.js'
import { mountVivi } from './demos/vivi.js'
import { mountStudioCam } from './demos/studio-cam.js'
import { mountMachineMusician } from './demos/machine-musician.js'
import { mountCue } from './demos/cue.js'
import { mountQuoteDesk } from './demos/quotedesk.js'
import { mountDocumentPortal } from './demos/document-portal.js'
import { mountThreePl } from './demos/threepl-portal.js'
import { mountSellerPortal } from './demos/seller-portal.js'
import { mountClubDesk } from './demos/club-desk.js'
import { mountAudioAnalysis } from './demos/audio-analysis.js'
import { mountGtrtone } from './demos/gtrtone.js'
import { mountMicBridge } from './demos/micbridge.js'
import { mountLegalIntake } from './demos/legal-intake.js'
import { mountMalwareScanner } from './demos/malware-scanner.js'
import { mountKindeAudit } from './demos/kinde-audit.js'

const PREVIEW_NOTE =
  'Scripted browser preview. Sample data only — no live model, plugin, audio engine, or client system is called.'

const DEMOS = [
  {
    id: 'bloomstone',
    name: 'BLOOMSTONE',
    tag: 'Game',
    kind: 'launch',
    caseStudy: '/bloomstone.html',
    blurb:
      'A first-person voxel survival sandbox where you cannot place blocks — only plant living structures while World Stability drains. The full Three.js build has touch controls for phones and tablets.',
    note: 'Opens the full playable build on GitHub Pages. The game now supports touch controls on phones and tablets.',
    mount: mountBloomstone,
  },
  {
    id: 'rally-up-bots',
    name: 'Rally Up Bots (HUDDLE)',
    tag: 'Agentic AI',
    kind: 'launch',
    caseStudy: '/rally-up-bots.html',
    blurb:
      'A local-first six-agent crew console on Ollama and Electron. The roundtable preview on its own page is scripted, with dossiers for every Robo.',
    note: 'Opens the scripted roundtable demo page. The full console runs locally with Ollama.',
    mount: mountRally,
  },
  {
    id: 'vivi',
    name: 'Vivi',
    tag: 'Desktop AI',
    caseStudy: '/vivi.html',
    blurb:
      'A floating local-first desktop companion with an animated face, local chat, screen looks, gated computer control, and a privacy ledger.',
    note: PREVIEW_NOTE,
    mount: mountVivi,
  },
  {
    id: 'studio-cam',
    name: 'Studio Cam',
    tag: 'Swift',
    caseStudy: '/studio-cam.html',
    blurb:
      'A macOS capture app that records 1080p camera video with Logic Pro audio from a Core Audio process tap — no virtual audio cables.',
    note: PREVIEW_NOTE,
    mount: mountStudioCam,
  },
  {
    id: 'machine-musician',
    name: 'Machine Musician',
    tag: 'Audio',
    caseStudy: '/machine-musician.html',
    blurb:
      'A real-time improvising partner in C++20 and JUCE 8 that listens to mic, line, or MIDI input, locks onto pulse and key, and plays along.',
    note: PREVIEW_NOTE,
    mount: mountMachineMusician,
  },
  {
    id: 'cue',
    name: 'Cue',
    tag: 'Local AI',
    caseStudy: '/cue.html',
    blurb:
      'A live interview teleprompter that turns your own story bank into short cue cards — an opening line and three bullets, with local AI by default.',
    note: PREVIEW_NOTE,
    mount: mountCue,
  },
  {
    id: 'quotedesk',
    name: 'Quote Desk',
    tag: 'Cloud',
    caseStudy: '/quotedesk.html',
    blurb:
      'A metalwork estimating platform on Cloudflare Workers, D1, and R2 — line items, waste, labor, margin, and seeded SVG shop drawings.',
    note: PREVIEW_NOTE,
    mount: mountQuoteDesk,
  },
  {
    id: 'client-document-portal',
    name: 'Client Document Portal',
    tag: 'Client Portal',
    caseStudy: '/client-document-portal.html',
    blurb:
      'A dependency-free Node.js portal with private upload links, keyword-scored classification, missing-item chase, and ZIP handoff with a manifest.',
    note: PREVIEW_NOTE,
    mount: mountDocumentPortal,
  },
  {
    id: '3pl-client-portal',
    name: '3PL Client Portal',
    tag: 'Client Portal',
    caseStudy: '/3pl-client-portal.html',
    blurb:
      'A config-driven 3PL client portal for inventory, shipments, orders, and rule-based exception alerts, with per-client thresholds and CSV export.',
    note: PREVIEW_NOTE,
    mount: mountThreePl,
  },
  {
    id: 'seller-portal',
    name: 'Seller Portal',
    tag: 'Client Portal',
    caseStudy: '/seller-portal.html',
    blurb:
      'A customer-facing stock portal with available-to-promise readouts, at-risk verdicts, inbound dates, and reusable brand presets.',
    note: PREVIEW_NOTE,
    mount: mountSellerPortal,
  },
  {
    id: 'club-desk',
    name: 'Club Desk',
    tag: 'Client Portal',
    caseStudy: '/club-desk.html',
    blurb:
      'A service-club back office for retention scoring, rule-based campaigns, and reviewing an after-hours AI receptionist queue.',
    note: PREVIEW_NOTE,
    mount: mountClubDesk,
  },
  {
    id: 'audio-analysis',
    name: 'Audio Analysis Plates',
    tag: 'Audio',
    caseStudy: '/audio-analysis.html',
    blurb:
      'A Python tool that renders six inspection plates per audio file — spectrogram, mel, bands, waveform, MFCC recurrence, and chroma — plus a JSON manifest.',
    note: PREVIEW_NOTE,
    mount: mountAudioAnalysis,
  },
  {
    id: 'gtrtone',
    name: 'GTRTONE ASP',
    tag: 'Audio',
    caseStudy: '/gtrtone.html',
    blurb:
      'A native macOS Audio Unit, CLAP, VST3, and standalone built in Rust that plays Neural Amp Modeler captures and runs an automated sound processor.',
    note: PREVIEW_NOTE,
    mount: mountGtrtone,
  },
  {
    id: 'mic',
    name: 'MicBridge',
    tag: 'Swift',
    caseStudy: '/mic.html',
    blurb:
      'A Swift 6 audio bridge: iOS capture, macOS relay, and a CoreAudio driver with actor-isolated buffering and PCM frame transport.',
    note: PREVIEW_NOTE,
    mount: mountMicBridge,
  },
  {
    id: 'legal-intake',
    name: 'Legal Intake',
    tag: 'Cloud',
    caseStudy: '/legal-intake.html',
    blurb:
      'An intake system with fuzzy party-name conflict screening, severity classification, decision gating, and generated engagement letters.',
    note: PREVIEW_NOTE,
    mount: mountLegalIntake,
  },
  {
    id: 'malware-scanner',
    name: 'Malware Scanner',
    tag: 'Desktop',
    caseStudy: '/malware-scanner.html',
    blurb:
      'A .NET 6 WinForms scanning utility with MD5 signature matching, heuristics for hidden executables and zero-byte binaries, and report export.',
    note: PREVIEW_NOTE,
    mount: mountMalwareScanner,
  },
  {
    id: 'kinde-audit',
    name: 'Kinde Audit',
    tag: 'Tooling',
    caseStudy: '/kinde-audit.html',
    blurb:
      'A read-only Kinde identity audit that flags suspended, never-signed-in, inactive, failed-sign-in, and no-org users via M2M.',
    note: PREVIEW_NOTE,
    mount: mountKindeAudit,
  },
]

const DEFAULT_DEMO = 'vivi'
const nav = document.getElementById('demoNav')
const panel = document.getElementById('demoPanel')
const count = document.getElementById('demoCount')
const sidebarLinks = new Map()
let cleanup = null
let currentId = null

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch])
}

if (nav && panel) {
  DEMOS.forEach((demo, index) => {
    const link = document.createElement('a')
    link.className = 'demo-nav-link'
    link.href = `#${demo.id}`
    link.dataset.demo = demo.id
    const num = document.createElement('span')
    num.className = 'demo-nav-num'
    num.textContent = String(index + 1).padStart(2, '0')
    const copy = document.createElement('span')
    copy.className = 'demo-nav-copy'
    const strong = document.createElement('strong')
    strong.textContent = demo.name
    const tag = document.createElement('span')
    tag.textContent = demo.tag
    copy.append(strong, tag)
    link.append(num, copy)
    nav.append(link)
    sidebarLinks.set(demo.id, link)
  })
  if (count) count.textContent = String(DEMOS.length)

  const renderDemo = (requestedId, { scroll = false } = {}) => {
    const demo = DEMOS.find((item) => item.id === requestedId) || DEMOS.find((item) => item.id === DEFAULT_DEMO) || DEMOS[0]
    if (!demo) return
    if (typeof cleanup === 'function') {
      try {
        cleanup()
      } catch (error) {
        console.error(error)
      }
    }
    cleanup = null
    currentId = demo.id

    sidebarLinks.forEach((link, id) => {
      const active = id === demo.id
      link.classList.toggle('is-active', active)
      if (active) link.setAttribute('aria-current', 'page')
      else link.removeAttribute('aria-current')
    })

    panel.innerHTML = `
      <header class="demo-panel-head">
        <div>
          <p class="eyebrow">${demo.kind === 'launch' ? 'Playable demo' : 'Scripted preview'} · ${escapeHtml(demo.tag)}</p>
          <h2>${escapeHtml(demo.name)}</h2>
          <p class="demo-panel-blurb">${escapeHtml(demo.blurb)}</p>
        </div>
        <a class="btn btn-ghost" href="${demo.caseStudy}">Read case study</a>
      </header>
      <div class="demo-frame">
        <div class="demo-frame-bar">
          <span class="demo-live-dot" aria-hidden="true"></span>
          <span>${demo.kind === 'launch' ? 'Full demo' : 'Interactive preview'}</span>
          <span class="demo-frame-tag">${demo.kind === 'launch' ? 'OPENS SEPARATE DEMO' : 'SAMPLE DATA · NO LIVE MODEL'}</span>
        </div>
        <div class="demo-frame-body"></div>
      </div>
      <p class="demo-footnote"><span aria-hidden="true">◆</span><span>${escapeHtml(demo.note)}</span></p>`

    const body = panel.querySelector('.demo-frame-body')
    try {
      cleanup = demo.mount(body) || null
    } catch (error) {
      console.error('demo failed', error)
      body.innerHTML = '<p class="demo-reply">This preview failed to load. Refresh the page to try again.</p>'
    }
    document.title = `${demo.name} demo · 2-2-100 Entertainment LLC`
    if (scroll) panel.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  window.addEventListener('hashchange', () => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id === currentId) return
    renderDemo(id, { scroll: window.matchMedia('(max-width: 900px)').matches })
  })

  const initial = decodeURIComponent(location.hash.slice(1))
  renderDemo(initial || DEFAULT_DEMO)
}
