#!/usr/bin/env node
// Build-time grounding for Scratch: turns the site's own HTML into
// public/knowledge.json. Edit the pages, run `npm run build`, deploy — the
// assistant follows the site instead of a hand-maintained prompt.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'public', 'knowledge.json')
const CONTACT_EMAIL = 'tidallchris2@gmail.com'
const SITE_SUFFIX = /\s*[·—]\s*2-2-100 Entertainment(?:\s+LLC)?\s*$/i
const HTML_FILES = readdirSync(ROOT).filter((name) => name.endsWith('.html')).sort()

const ENTITIES = {
  amp: '&',
  apos: "'",
  copy: '©',
  gt: '>',
  hellip: '…',
  larr: '←',
  lt: '<',
  mdash: '—',
  middot: '·',
  nbsp: ' ',
  ndash: '–',
  quot: '"',
  rarr: '→',
}

function decodeEntities(text) {
  return text.replace(/&(#x?[0-9a-f]+|[a-z][a-z0-9]+);/gi, (match, entity) => {
    if (entity[0] === '#') {
      const hex = entity[1].toLowerCase() === 'x'
      const code = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10)
      return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : match
    }
    return ENTITIES[entity.toLowerCase()] ?? match
  })
}

function toText(html) {
  return decodeEntities(String(html).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

function pagePath(file) {
  return file === 'index.html' ? '/' : `/${file.replace(/\.html$/i, '')}`
}

function pageBody(html) {
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || html
  return body
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<header class="site-header"[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer class="site-footer"[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<form\b[\s\S]*?<\/form>/gi, ' ')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
}

// Tech chips are spans, not paragraphs; turn them into readable text.
function expandChips(html) {
  return html.replace(/<div class="chips"[^>]*>([\s\S]*?)<\/div>/gi, (match, inner) => {
    const items = [...inner.matchAll(/<span[^>]*>([\s\S]*?)<\/span>/gi)]
      .map((span) => toText(span[1]))
      .filter(Boolean)
    return items.length ? `<p>Tech: ${items.join(', ')}</p>` : match
  })
}

function sectionsFrom(html, pageTitle) {
  const sections = []
  let current = { heading: pageTitle, parent: '', level: 'title', parts: [] }
  sections.push(current)
  let parent = ''

  for (const match of html.matchAll(/<(h[1-4]|p|li|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const tag = match[1].toLowerCase()
    const text = toText(match[2])
    if (!text) continue
    if (tag === 'p' && /class="eyebrow"/i.test(match[0])) continue
    if (tag === 'h1' || tag === 'h2') {
      parent = tag === 'h2' ? text : ''
      current = { heading: text, parent: '', level: tag, parts: [] }
      sections.push(current)
    } else if (tag === 'h3' || tag === 'h4') {
      current = { heading: text, parent, level: tag, parts: [] }
      sections.push(current)
    } else {
      current.parts.push(text)
    }
  }

  return sections.filter((section) => section.parts.join(' ').trim().length >= 30)
}

function contactSection(html) {
  const rows = [...html.matchAll(/<div class="contact-row">([\s\S]*?)<\/div>/gi)]
    .map((match) => toText(match[1].replace(/<\/span>/gi, ': ')))
    .filter(Boolean)
  return rows.length
    ? { heading: 'Contact details', parent: '', level: 'div', parts: [rows.join(' · ')] }
    : null
}

function splitText(text, size = 1100) {
  if (text.length <= size) return [text]
  const parts = []
  let current = ''
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    if (sentence.length > size) {
      if (current) {
        parts.push(current)
        current = ''
      }
      for (let index = 0; index < sentence.length; index += size) {
        parts.push(sentence.slice(index, index + size))
      }
      continue
    }
    if ((current + ' ' + sentence).trim().length > size) {
      parts.push(current)
      current = sentence
    } else {
      current = current ? `${current} ${sentence}` : sentence
    }
  }
  if (current) parts.push(current)
  return parts.filter(Boolean)
}

function truncate(text, max) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean
}

function pageMeta(html, fallbackPath) {
  const rawTitle = toText(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '')
  const description = toText(
    html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '',
  )
  const h1 = toText(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '')
  return {
    title: rawTitle.replace(SITE_SUFFIX, '').trim() || fallbackPath,
    description,
    h1,
  }
}

function parseProjects(html) {
  return [...html.matchAll(/<article class="project">([\s\S]*?)<\/article>/gi)]
    .map((match) => {
      const block = match[1]
      return {
        name: toText(block.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i)?.[1] || ''),
        path: (block.match(/<h3[^>]*>\s*<a[^>]*href="([^"]+)"/i)?.[1] || '').replace(/\.html$/i, ''),
        description: toText(block.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] || ''),
        tag: toText(block.match(/<span class="tag"[^>]*>([\s\S]*?)<\/span>/i)?.[1] || ''),
      }
    })
    .filter((project) => project.name)
}

function parsePosts(html) {
  return [...html.matchAll(/<article class="card">([\s\S]*?)<\/article>/gi)]
    .map((match) => {
      const block = match[1]
      const title = toText(block.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i)?.[1] || '')
      const paragraphs = [...block.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
        .map((paragraph) => toText(paragraph[1]))
        .filter(Boolean)
      const draft = paragraphs.some((text) => /draft|coming soon/i.test(text))
      const category =
        paragraphs.find((text) => text.length <= 40 && !/draft|coming soon/i.test(text)) || ''
      const description =
        paragraphs
          .filter((text) => !/draft|coming soon/i.test(text))
          .sort((a, b) => b.length - a.length)[0] || ''
      return { title, category, description, status: draft ? 'draft' : 'published' }
    })
    .filter((post) => post.title)
}

function parseStats(html) {
  const list = html.match(/<ul class="hero-stats"[^>]*>([\s\S]*?)<\/ul>/i)?.[1] || ''
  return [...list.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((item) => toText(item[1]))
    .filter(Boolean)
}

function buildCore({ pages, chunks, projects, posts, stats }) {
  const index = pages.find((page) => page.path === '/')
  const services = chunks.filter(
    (chunk) => chunk.path === '/services' && chunk.parent === 'What we build',
  )
  const engagements = chunks.filter(
    (chunk) => chunk.path === '/services' && chunk.parent === 'How we work',
  )
  const projectList = projects.length
    ? projects
    : chunks
        .filter((chunk) => chunk.path === '/work' && chunk.parent === "Projects we've shipped")
        .map((chunk) => ({ name: chunk.heading, path: '', description: chunk.text, tag: '' }))
  const publishedPosts = posts.filter((post) => post.status === 'published')
  const draftPosts = posts.filter((post) => post.status !== 'published')

  const lines = [
    'Company: 2-2-100 Entertainment LLC — an AI/ML engineering studio in Tacoma, WA, founded by Christopher Crawford.',
    index?.description ? `Positioning: ${index.description}` : '',
    stats.length ? `At a glance: ${stats.join(' · ')}.` : '',
    services.length
      ? `Services: ${services
          .map((chunk) => `${chunk.heading} — ${truncate(chunk.text, 150)}`)
          .join(' | ')}`
      : '',
    projectList.length
      ? `Projects: ${projectList
          .map(
            (project) =>
              `${project.name}${project.path ? ` (${project.path})` : ''}${
                project.tag ? ` [${project.tag}]` : ''
              } — ${truncate(project.description, 130)}`,
          )
          .join(' | ')}`
      : '',
    engagements.length
      ? `Engagements: ${engagements
          .map((chunk) => `${chunk.heading} — ${truncate(chunk.text, 120)}`)
          .join(' | ')}`
      : '',
    `Contact: /contact · ${CONTACT_EMAIL} · Tacoma, WA.`,
    publishedPosts.length
      ? `Published posts: ${publishedPosts
          .map((post) => `${post.title} — ${truncate(post.description, 100)}`)
          .join(' | ')}`
      : '',
    draftPosts.length
      ? `Planned posts (drafts, not published yet): ${draftPosts
          .map((post) => `${post.title} — ${truncate(post.description, 100)}`)
          .join(' | ')}`
      : '',
  ].filter(Boolean)

  return truncate(lines.join('\n'), 2800)
}

const pages = []
const chunks = []

for (const file of HTML_FILES) {
  const path = pagePath(file)
  const html = readFileSync(join(ROOT, file), 'utf8')
  const meta = pageMeta(html, path)
  const body = expandChips(pageBody(html))
  const sections = sectionsFrom(body, meta.title)
  if (path === '/contact') {
    const contact = contactSection(html)
    if (contact) sections.push(contact)
  }

  pages.push({
    path,
    title: meta.title,
    description: meta.description,
    h1: meta.h1,
    headings: [...new Set(sections.map((section) => section.heading).filter(Boolean))],
  })

  for (const section of sections) {
    const text = section.parts.join(' ')
    for (const part of splitText(text)) {
      chunks.push({
        id: `${path}#${chunks.length + 1}`,
        path,
        pageTitle: meta.title,
        heading: section.heading || meta.title,
        parent: section.parent || '',
        text: part,
      })
    }
  }
}

const workHtml = readFileSync(join(ROOT, 'work.html'), 'utf8')
const blogHtml = readFileSync(join(ROOT, 'blog.html'), 'utf8')
const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8')
const projects = parseProjects(workHtml)
const posts = parsePosts(blogHtml)
const stats = parseStats(indexHtml)
const core = buildCore({ pages, chunks, projects, posts, stats })

const knowledge = {
  version: 1,
  generatedAt: new Date().toISOString(),
  site: '2-2-100 Entertainment LLC',
  contact: { email: CONTACT_EMAIL, page: '/contact', location: 'Tacoma, WA' },
  core,
  pages,
  projects,
  posts,
  chunks,
}

mkdirSync(join(ROOT, 'public'), { recursive: true })
writeFileSync(OUT, JSON.stringify(knowledge))

const bytes = Buffer.byteLength(JSON.stringify(knowledge))
console.log(
  `knowledge: ${pages.length} pages, ${chunks.length} sections, ${projects.length} projects, ` +
    `${posts.length} posts, core ${core.length} chars, ${(bytes / 1024).toFixed(1)} KB total`,
)
