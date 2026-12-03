export type Inline =
  | { type: 'text'; text: string }
  | { type: 'em'; children: Inline[] }
  | { type: 'strong'; children: Inline[] }
  | { type: 'link'; href: string; children: Inline[] }

export type Block =
  | { type: 'p'; children: Inline[] }
  | { type: 'h2'; children: Inline[] }
  | { type: 'h3'; children: Inline[] }
  | { type: 'quote'; children: Inline[] }
  | { type: 'ul'; items: Inline[][] }
  | { type: 'ol'; items: Inline[][] }
  | { type: 'table'; headers: Inline[][]; rows: Inline[][][] }
  | { type: 'hr' }

export type Piece = {
  slug: string
  title: string
  summary: string
  book?: string
  author?: string
  topics: string[]
  /** Calendar date, YYYY-MM-DD. Not a timestamp. */
  date: string
  draft: boolean
  minutes: number
  blocks: Block[]
}

const MONTHS = [
  'Jan.',
  'Feb.',
  'March',
  'April',
  'May',
  'June',
  'July',
  'Aug.',
  'Sept.',
  'Oct.',
  'Nov.',
  'Dec.',
]

export function formatDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return ''
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (month < 1 || month > 12 || day < 1 || day > 31) return ''
  return `${MONTHS[month - 1]} ${day}, ${year}`
}

export function readingLabel(minutes: number): string {
  return `${minutes} min read`
}

function unquote(value: string): string {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2)
  ) {
    return trimmed.slice(1, -1).trim()
  }
  return trimmed
}

function parseTopics(value: string | undefined): string[] {
  if (!value) return []
  const seen = new Set<string>()
  const topics: string[] = []
  for (const part of value.split(',')) {
    const topic = unquote(part)
    const key = topic.toLocaleLowerCase()
    if (!topic || seen.has(key)) continue
    seen.add(key)
    topics.push(topic)
  }
  return topics
}

function isSafeHref(href: string): boolean {
  const value = href.trim()
  if (value.startsWith('#') || value.startsWith('/') || value.startsWith('./')) return true
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' || url.protocol === 'mailto:'
  } catch {
    return false
  }
}

export function parseInlines(input: string): Inline[] {
  const out: Inline[] = []
  let text = ''
  let i = 0

  const flush = () => {
    if (!text) return
    out.push({ type: 'text', text })
    text = ''
  }

  while (i < input.length) {
    if (input.startsWith('**', i)) {
      const end = input.indexOf('**', i + 2)
      if (end > i + 2) {
        flush()
        out.push({ type: 'strong', children: parseInlines(input.slice(i + 2, end)) })
        i = end + 2
        continue
      }
    }

    if (input[i] === '*') {
      const end = input.indexOf('*', i + 1)
      if (end > i + 1) {
        flush()
        out.push({ type: 'em', children: parseInlines(input.slice(i + 1, end)) })
        i = end + 1
        continue
      }
    }

    if (input[i] === '[') {
      const labelEnd = input.indexOf(']', i + 1)
      if (labelEnd > i + 1 && input[labelEnd + 1] === '(') {
        const hrefEnd = input.indexOf(')', labelEnd + 2)
        if (hrefEnd !== -1) {
          const href = input.slice(labelEnd + 2, hrefEnd).trim()
          if (isSafeHref(href)) {
            flush()
            out.push({
              type: 'link',
              href,
              children: parseInlines(input.slice(i + 1, labelEnd)),
            })
            i = hrefEnd + 1
            continue
          }
        }
      }
    }

    text += input[i]
    i += 1
  }

  flush()
  return out
}

function isTableLine(line: string): boolean {
  const trimmed = line.trim()
  return trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.length > 2
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim())
}

function isSeparatorRow(line: string): boolean {
  const cells = splitRow(line)
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell))
}

function isOrderedItem(line: string): boolean {
  return /^\d+\.\s+/.test(line)
}

function isSpecialLine(line: string): boolean {
  const trimmed = line.trim()
  return (
    trimmed === '---' ||
    trimmed === '***' ||
    line.startsWith('## ') ||
    line.startsWith('### ') ||
    line.startsWith('> ') ||
    trimmed === '>' ||
    line.startsWith('- ') ||
    isOrderedItem(line) ||
    isTableLine(line)
  )
}

export function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n')
  const blocks: Block[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (line.trim() === '') {
      i += 1
      continue
    }

    const trimmed = line.trim()
    if (trimmed === '---' || trimmed === '***') {
      blocks.push({ type: 'hr' })
      i += 1
      continue
    }

    if (line.startsWith('### ')) {
      blocks.push({ type: 'h3', children: parseInlines(line.slice(4).trim()) })
      i += 1
      continue
    }

    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', children: parseInlines(line.slice(3).trim()) })
      i += 1
      continue
    }

    if (line.startsWith('> ') || trimmed === '>') {
      const parts: string[] = []
      while (i < lines.length && (lines[i].startsWith('> ') || lines[i].trim() === '>')) {
        parts.push(lines[i].replace(/^>\s?/, '').trim())
        i += 1
      }
      const quote = parts.join(' ').trim()
      if (quote) blocks.push({ type: 'quote', children: parseInlines(quote) })
      continue
    }

    if (line.startsWith('- ')) {
      const items: Inline[][] = []
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(parseInlines(lines[i].slice(2).trim()))
        i += 1
      }
      if (items.length) blocks.push({ type: 'ul', items })
      continue
    }

    if (isOrderedItem(line)) {
      const items: Inline[][] = []
      while (i < lines.length && isOrderedItem(lines[i])) {
        items.push(parseInlines(lines[i].replace(/^\d+\.\s+/, '').trim()))
        i += 1
      }
      if (items.length) blocks.push({ type: 'ol', items })
      continue
    }

    if (isTableLine(line) && i + 1 < lines.length && isSeparatorRow(lines[i + 1])) {
      const headers = splitRow(line).map((cell) => parseInlines(cell))
      const rows: Inline[][][] = []
      i += 2
      while (i < lines.length && isTableLine(lines[i]) && !isSeparatorRow(lines[i])) {
        rows.push(splitRow(lines[i]).map((cell) => parseInlines(cell)))
        i += 1
      }
      blocks.push({ type: 'table', headers, rows })
      continue
    }

    const parts: string[] = []
    while (i < lines.length && lines[i].trim() !== '' && !isSpecialLine(lines[i])) {
      parts.push(lines[i].trim())
      i += 1
    }
    const paragraph = parts.join(' ').trim()
    if (paragraph) blocks.push({ type: 'p', children: parseInlines(paragraph) })
  }

  return blocks
}

function inlineText(nodes: Inline[]): string {
  return nodes
    .map((node) => {
      if (node.type === 'text') return node.text
      return inlineText(node.children)
    })
    .join('')
}

function blockText(blocks: Block[]): string {
  return blocks
    .map((block) => {
      if (block.type === 'hr') return ''
      if (block.type === 'ul' || block.type === 'ol') {
        return block.items.map((item) => inlineText(item)).join(' ')
      }
      if (block.type === 'table') {
        return [...block.headers, ...block.rows.flat()].map((cell) => inlineText(cell)).join(' ')
      }
      return inlineText(block.children)
    })
    .join(' ')
}

function readingMinutes(blocks: Block[]): number {
  const words = blockText(blocks)
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  if (words === 0) return 1
  return Math.max(1, Math.round(words / 230))
}

function splitFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  if (!text.startsWith('---\n')) return { meta: {}, body: text }
  const end = text.indexOf('\n---\n', 4)
  if (end === -1) return { meta: {}, body: text }
  const meta: Record<string, string> = {}
  for (const line of text.slice(4, end).split('\n')) {
    const sep = line.indexOf(':')
    if (sep === -1) continue
    const key = line.slice(0, sep).trim().toLowerCase()
    if (!key) continue
    meta[key] = unquote(line.slice(sep + 1))
  }
  return { meta, body: text.slice(end + 5) }
}

export function parsePiece(slug: string, raw: string): Piece {
  const { meta, body } = splitFrontmatter(raw)
  const blocks = parseBlocks(body)
  const title = meta.title || slug
  const summary = meta.summary || meta.dek || ''
  const book = meta.book || undefined
  const author = meta.author || undefined
  const date = /^\d{4}-\d{2}-\d{2}$/.test(meta.date ?? '') ? meta.date : ''
  const draft = /^(true|yes|draft)$/i.test(meta.draft ?? '') || !meta.title

  return {
    slug,
    title,
    summary,
    book,
    author,
    topics: parseTopics(meta.topics),
    date,
    draft,
    minutes: readingMinutes(blocks),
    blocks,
  }
}

export function pieceHasTopic(piece: Piece, topic: string): boolean {
  const key = topic.trim().toLocaleLowerCase()
  if (!key) return true
  return piece.topics.some((item) => item.toLocaleLowerCase() === key)
}
