#!/usr/bin/env node
// Owner check for the Scratch assistant.
//
//   npm run check:chat
//   npm run check:chat -- --url https://2-2-100-entertainment-4dco7u-preview.freebuff.site
//
// Reads .env (GROQ_API_KEY, OPENAI_API_KEY, OPENAI_BASE_URL, CHAT_MODEL,
// IP_HASH_SALT, DISCORD_WEBHOOK_URL) so it can call the model API directly:
// that is what separates a bad key from a bad base URL from a bad model id.
// Secret values are only ever printed as a length.
//
// It also hits the live site: checks health, verifies a foreign Origin is
// rejected, and sends one real message (logged in D1, and alerted in Discord
// when the webhook is configured).

import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const GROQ_BASE = 'https://api.groq.com/openai/v1'
const FREEBUFF_BASE = 'https://freebuff.com/api/v1/paid'
const GROQ_MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen/qwen3.8-27b']
const FREEBUFF_MODELS = ['deepseek-v4-flash', 'gpt-4o-mini', 'gpt-5.4-mini']
const DEFAULT_BASE = GROQ_BASE
const TIMEOUT_MS = 20000
const ENV_KEYS = [
  'GROQ_API_KEY',
  'OPENAI_API_KEY',
  'OPENAI_BASE_URL',
  'CHAT_PROVIDER',
  'CHAT_MODEL',
  'IP_HASH_SALT',
  'DISCORD_WEBHOOK_URL',
  'SITE_URL',
]

const results = []

function log(status, area, message) {
  results.push({ status, area })
  const tag = { pass: 'PASS', warn: 'WARN', fail: 'FAIL', skip: 'SKIP', info: 'INFO' }[status] || 'INFO'
  console.log(`  ${tag.padEnd(4)}  ${area.padEnd(10)}  ${message}`)
}

function section(title) {
  console.log(`\n${title}`)
}

function readDotEnv() {
  const env = {}
  let raw = ''
  try {
    raw = readFileSync(join(ROOT, '.env'), 'utf8')
  } catch {
    return env
  }
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/)
    if (!match) continue
    let value = match[2]
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    env[match[1]] = value
  }
  return env
}

function processEnv() {
  const env = {}
  for (const key of ENV_KEYS) if (process.env[key]) env[key] = process.env[key]
  return env
}

function readSiteUrl() {
  try {
    return JSON.parse(readFileSync(join(ROOT, '.sites.json'), 'utf8')).productionUrl || ''
  } catch {
    return ''
  }
}

function argValue(name) {
  const index = process.argv.indexOf(name)
  return index > -1 ? process.argv[index + 1] || null : null
}

function resolveProvider(env) {
  const requested = String(env.CHAT_PROVIDER || '').trim().toLowerCase()
  const groqKey = env.GROQ_API_KEY
  const freebuffKey = env.OPENAI_API_KEY
  if (requested === 'freebuff') {
    return { name: 'freebuff', base: FREEBUFF_BASE, models: FREEBUFF_MODELS, key: freebuffKey, keyName: 'OPENAI_API_KEY' }
  }
  if (requested === 'groq') {
    return { name: 'groq', base: GROQ_BASE, models: GROQ_MODELS, key: groqKey || freebuffKey, keyName: groqKey ? 'GROQ_API_KEY' : 'OPENAI_API_KEY' }
  }
  if (groqKey) {
    return { name: 'groq', base: GROQ_BASE, models: GROQ_MODELS, key: groqKey, keyName: 'GROQ_API_KEY' }
  }
  if (freebuffKey) {
    return { name: 'freebuff', base: FREEBUFF_BASE, models: FREEBUFF_MODELS, key: freebuffKey, keyName: 'OPENAI_API_KEY' }
  }
  return { name: 'groq', base: GROQ_BASE, models: GROQ_MODELS, key: '', keyName: 'GROQ_API_KEY' }
}

function failReason(probe, base, provider) {
  if (probe.kind === 'network') {
    return [
      'base URL',
      `Could not reach ${base} (${probe.detail}). Check OPENAI_BASE_URL — this is a base-URL/network problem, not the key.`,
    ]
  }
  if (probe.status === 401 || probe.status === 403) {
    return [
      'key',
      `Upstream rejected the key with HTTP ${probe.status}${probe.apiMessage ? `: ${probe.apiMessage}` : ''}. The base URL and model id are fine — fix ${provider.keyName}.`,
    ]
  }
  if (probe.status === 429) {
    return [
      'key',
      'The key works, but the account is rate-limited or its free daily quota is exhausted (HTTP 429). Wait for the quota to reset or use another provider.',
    ]
  }
  if (probe.status >= 500) {
    return [
      'base URL',
      `Upstream returned HTTP ${probe.status}; the API host answered but is failing. Retry later — the key and model id could not be judged.`,
    ]
  }
  if (probe.status === 404) {
    if (/model/i.test(probe.apiMessage)) {
      return [
        'model id',
        `Model "${probe.model}" was not found (HTTP 404: ${probe.apiMessage}). Set CHAT_MODEL to a model your key can use.`,
      ]
    }
    if (/<html/i.test(probe.text) || !/json/i.test(probe.contentType)) {
      return [
        'base URL',
        `HTTP 404 at ${base}/chat/completions returned a web page, not the API. OPENAI_BASE_URL is wrong.`,
      ]
    }
    return [
      'base URL',
      `HTTP 404 at ${base}/chat/completions${probe.apiMessage ? `: ${probe.apiMessage}` : ''}. Either the base URL is missing a path segment or the model id is unknown — compare with ${DEFAULT_BASE}.`,
    ]
  }
  if (probe.status === 400) {
    if (/model/i.test(probe.apiMessage)) {
      return ['model id', `Model "${probe.model}" was rejected (HTTP 400: ${probe.apiMessage}).`]
    }
    return [
      'model id',
      `The API answered but rejected the request (HTTP 400${probe.apiMessage ? `: ${probe.apiMessage}` : ''}). Usually the model id; the key and base URL work.`,
    ]
  }
  if (probe.ok && !probe.reply) {
    return [
      'base URL',
      `HTTP 200 but no choices[0].message.content — ${base} answered as something other than an OpenAI-style chat API.`,
    ]
  }
  return ['model id', `Unexpected HTTP ${probe.status}${probe.apiMessage ? `: ${probe.apiMessage}` : ''}.`]
}

async function probeModel({ base, key, model, provider }) {
  try {
    const res = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: 'Reply with the single word: pong.' }],
        ...(provider.name === 'groq'
          ? { max_completion_tokens: 256, ...(model.includes('gpt-oss') ? { reasoning_effort: 'low' } : {}) }
          : { max_tokens: 8 }),
        stream: false,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    const text = await res.text()
    let data = null
    try {
      data = JSON.parse(text)
    } catch {
      data = null
    }
    const errorValue = data?.error
    const apiMessage = String(
      (typeof errorValue === 'string' ? errorValue : errorValue?.message) || data?.message || '',
    ).slice(0, 300)
    const reply = data?.choices?.[0]?.message?.content
    return {
      model,
      status: res.status,
      ok: res.ok,
      contentType: res.headers.get('content-type') || '',
      apiMessage,
      text: text.slice(0, 400),
      reply: typeof reply === 'string' ? reply.trim() : '',
    }
  } catch (error) {
    return { model, kind: 'network', detail: error?.cause?.code || error?.message || String(error) }
  }
}

async function checkUpstream(env, base, provider) {
  section('1. Model API — called directly with your local key')
  const key = provider.key
  if (!key) {
    log(
      'warn',
      'key',
      `${provider.keyName} is not in .env. Copy it there (.env is gitignored and server-side only) so this check can tell a key problem from a base-URL problem.`,
    )
    return
  }
  log('info', 'provider', `${provider.name} (${base})`)
  log('info', 'key', `${provider.keyName} is set (${key.length} chars, value not printed)`)

  const requested = env.CHAT_MODEL || ''
  const models = [...new Set([requested, ...provider.models].filter(Boolean))]
  const attempts = []
  for (const model of models) {
    const probe = await probeModel({ base, key, model, provider })
    attempts.push(probe)
    if (probe.ok && probe.reply) break
    if (
      probe.kind === 'network' ||
      probe.status === 401 ||
      probe.status === 403 ||
      probe.status === 429 ||
      probe.status >= 500
    ) {
      break
    }
  }

  const good = attempts.find((attempt) => attempt.ok && attempt.reply)
  if (good) {
    if (good.model !== models[0]) {
      log(
        'warn',
        'model id',
        `"${models[0]}" was rejected, but "${good.model}" works. The worker retries automatically; set CHAT_MODEL=${good.model} to skip the failed call.`,
      )
    }
    log('pass', 'key', `Key accepted (HTTP 200 using "${good.model}").`)
    log('pass', 'base URL', `Correct: ${base}/chat/completions is the OpenAI-compatible endpoint.`)
    log('pass', 'model id', `"${good.model}" produced a reply.`)
    return
  }

  const probe = attempts[attempts.length - 1]
  const [area, reason] = failReason(probe, base, provider)
  log('fail', area, reason)
}

async function getJson(url) {
  try {
    const res = await fetch(url, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    const text = await res.text()
    let data = null
    try {
      data = JSON.parse(text)
    } catch {
      data = null
    }
    return { status: res.status, ok: res.ok, data, text: text.slice(0, 200) }
  } catch (error) {
    return { error: error?.cause?.code || error?.message || String(error) }
  }
}

async function postChat(siteUrl, { origin, sessionId, page, messages }) {
  try {
    const res = await fetch(`${siteUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(origin ? { origin } : {}),
      },
      body: JSON.stringify({ sessionId, page, messages }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    const text = await res.text()
    let data = null
    try {
      data = JSON.parse(text)
    } catch {
      data = null
    }
    return { status: res.status, ok: res.ok, data, text: text.slice(0, 300) }
  } catch (error) {
    return { error: error?.cause?.code || error?.message || String(error) }
  }
}

async function checkLive(env, siteUrl) {
  section('2. Live site — what visitors will hit')
  const origin = siteUrl.replace(/\/+$/, '')
  log('info', 'site', origin)

  const health = await getJson(`${origin}/api/health`)
  if (health.error) {
    log('fail', 'site', `${origin}/api/health is unreachable (${health.error}).`)
    return { alertsConfigured: false }
  }
  if (health.status !== 200 || !health.data) {
    log('fail', 'site', `/api/health returned HTTP ${health.status} without JSON — is this the right site URL?`)
    return { alertsConfigured: false }
  }

  const h = health.data
  const latest = Object.hasOwn(h, 'saltConfigured')
  if (!latest) {
    log('warn', 'deploy', 'The live worker is an older build (no salt/origin fields). Redeploy to apply the hardening.')
  }
  if (!Object.hasOwn(h, 'provider')) {
    log('warn', 'deploy', 'The live worker predates provider selection. Redeploy to enable the free Groq provider.')
  }

  const providerLabel = h.provider ? ` (${h.provider}${h.model ? ` / ${h.model}` : ''})` : ''
  const keyHint = h.provider === 'freebuff' ? 'OPENAI_API_KEY' : 'GROQ_API_KEY'
  log(
    h.modelConfigured ? 'pass' : 'fail',
    'key',
    h.modelConfigured
      ? `The deployed worker has a model key${providerLabel}.`
      : `The deployed worker has no model key${providerLabel} — add ${keyHint} in Sites → Secrets.`,
  )
  if (latest) {
    log(
      h.saltConfigured ? 'pass' : 'fail',
      'salt',
      h.saltConfigured
        ? 'IP hashes are salted with IP_HASH_SALT.'
        : 'IP_HASH_SALT is missing or shorter than 16 characters. The chat refuses requests until it is set in Sites → Secrets.',
    )
  }
  log(
    h.databaseBound ? 'pass' : 'warn',
    'database',
    h.databaseBound ? 'D1 is bound; conversations and messages are logged.' : 'No D1 binding — chats will not be stored.',
  )
  log(
    h.alertsConfigured ? 'pass' : 'warn',
    'alerts',
    h.alertsConfigured
      ? 'DISCORD_WEBHOOK_URL is set on the worker.'
      : 'No Discord webhook on the worker — alerts will not arrive.',
  )

  const knowledge = await getJson(`${origin}/knowledge.json`)
  if (knowledge.error || knowledge.status !== 200 || !Array.isArray(knowledge.data?.chunks)) {
    log('fail', 'knowledge', 'Grounding data is missing at /knowledge.json — run npm run build and redeploy.')
  } else {
    log(
      'pass',
      'knowledge',
      `${knowledge.data.chunks.length} sections from ${knowledge.data.pages?.length || 0} pages; the assistant answers from the site content.`,
    )
  }

  const guard = await postChat(origin, {
    origin: 'https://example-not-the-site.invalid',
    sessionId: `check${Date.now().toString(36)}guard`,
    page: '/check',
    messages: [{ role: 'user', content: 'ping' }],
  })
  if (guard.error) {
    log('fail', 'origin', `Could not test the Origin guard (${guard.error}).`)
  } else if (guard.status === 403 && guard.data?.error === 'origin_not_allowed') {
    log('pass', 'origin', 'A foreign Origin is rejected with 403 before the model is called.')
  } else {
    log(
      'fail',
      'origin',
      `A request with a foreign Origin was not rejected (HTTP ${guard.status}${guard.data?.error ? ` ${guard.data.error}` : ''}). Redeploy the hardened worker.`,
    )
  }

  const sessionId = `check${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
  log('info', 'chat', 'Sending one real test message (it is logged in D1 and alerts Discord if configured)…')
  const live = await postChat(origin, {
    origin,
    sessionId,
    page: '/check',
    messages: [{ role: 'user', content: 'Owner health check: reply with the single word pong.' }],
  })

  if (live.error) {
    log('fail', 'site', `POST /api/chat could not be reached (${live.error}).`)
  } else if (live.status === 200 && typeof live.data?.reply === 'string' && live.data.reply.trim()) {
    log('pass', 'chat', `End-to-end reply received: "${live.data.reply.trim().slice(0, 80)}"`)
  } else if (live.status === 503) {
    const missing = Array.isArray(live.data?.missing) ? live.data.missing.join(', ') : 'unknown secrets'
    log('fail', 'secrets', `The worker is not configured (missing: ${missing}). Set them in Sites → Secrets.`)
  } else if (live.status === 403) {
    log('fail', 'origin', `The worker rejected its own site Origin (${origin}). Add that origin to ALLOWED_ORIGINS.`)
  } else if (live.status === 502) {
    log(
      'fail',
      'model',
      'The worker reached the model API and the call failed. If step 1 passed, the secret in Sites differs from .env (or the deployed base URL/model differs).',
    )
  } else if (live.status === 429) {
    log('warn', 'chat', 'The worker rate limit answered (HTTP 429). The key and model were not exercised.')
  } else {
    log('fail', 'chat', `Unexpected HTTP ${live.status}${live.data?.error ? ` (${live.data.error})` : ''}.`)
  }

  return { alertsConfigured: Boolean(h.alertsConfigured) }
}

async function checkAlerts(env, workerHasAlerts) {
  section('3. Discord alerts')
  const url = env.DISCORD_WEBHOOK_URL
  if (!url) {
    log(
      workerHasAlerts ? 'pass' : 'warn',
      'alerts',
      workerHasAlerts
        ? 'The worker has a webhook; it is not in .env so it cannot be validated from here.'
        : 'No webhook in .env or on the worker — alerts will not arrive.',
    )
    return
  }
  if (!/^https:\/\/(?:[a-z]+\.)?discord(?:app)?\.com\/api\/webhooks\//i.test(url)) {
    log('fail', 'alerts', 'DISCORD_WEBHOOK_URL is not a Discord webhook URL. Re-copy it from Discord → Server Settings → Integrations.')
    return
  }
  const res = await getJson(url)
  if (res.error) {
    log('fail', 'alerts', `Webhook unreachable (${res.error}). Check network access and the URL.`)
  } else if (res.ok) {
    const name = res.data?.name ? ` ("${res.data.name}")` : ''
    log('pass', 'alerts', `Webhook is valid${name}. No test alert was posted by this check.`)
  } else if (res.status === 404) {
    log('fail', 'alerts', 'Webhook not found (HTTP 404) — it was deleted or the URL is wrong. Create a new one in Discord.')
  } else if (res.status === 401 || res.status === 403) {
    log('fail', 'alerts', `Webhook rejected the check (HTTP ${res.status}) — re-copy the URL from Discord.`)
  } else {
    log('warn', 'alerts', `Webhook returned HTTP ${res.status}; it may still deliver.`)
  }
}

function summarize() {
  const failures = results.filter((result) => result.status === 'fail')
  const warnings = results.filter((result) => result.status === 'warn')
  console.log('')
  if (failures.length) {
    const areas = [...new Set(failures.map((failure) => failure.area))].join(', ')
    console.log(`Result: FAIL — fix: ${areas}.`)
    process.exitCode = 1
  } else if (warnings.length) {
    console.log(`Result: PASS with ${warnings.length} warning(s).`)
  } else {
    console.log('Result: PASS — key, base URL, model id, Origin guard and live chat all work.')
  }
}

function printHelp() {
  console.log(`Usage: npm run check:chat [-- options]

Options:
  --url <origin>   Site to test (default: productionUrl from .sites.json)
  --base <url>     Model API base URL (default: OPENAI_BASE_URL from .env)
  --no-live        Only test the model API, skip the live site
  --help           Show this help

Reads .env so it can call the model API directly. Secret values are never printed.

The live test sends one message: it is stored in D1 and, when the Discord
webhook is configured, arrives as a "New chat on the site" alert.`)
}

async function main() {
  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    printHelp()
    return
  }
  const env = { ...readDotEnv(), ...processEnv() }
  const provider = resolveProvider(env)
  const base = (argValue('--base') || env.OPENAI_BASE_URL || provider.base).replace(/\/+$/, '')
  const site = (argValue('--url') || env.SITE_URL || readSiteUrl() || '').replace(/\/+$/, '')
  const skipLive = process.argv.includes('--no-live')

  console.log(`Scratch assistant check — ${new Date().toISOString()}`)

  await checkUpstream(env, base, provider)

  let live = { alertsConfigured: false }
  if (skipLive) {
    section('2. Live site')
    log('skip', 'site', 'Skipped (--no-live).')
  } else if (!site) {
    section('2. Live site')
    log('warn', 'site', 'No site URL. Add productionUrl to .sites.json or pass --url https://…')
  } else {
    live = await checkLive(env, site)
  }

  await checkAlerts(env, live.alertsConfigured)
  summarize()
}

main().catch((error) => {
  console.error('Check crashed:', error)
  process.exitCode = 1
})
