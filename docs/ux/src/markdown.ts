import { esc } from './html.ts'
import { type QuestionIndex } from './questions.ts'

// The parser knows only "# title", "## section", "- item", paragraphs and **bold**.
// "[? question]" becomes a numbered "?" that links to the question in the "Offene Fragen" tab.

export const markdownTitle = (md: string, fallback: string): string =>
  /^# (.+)$/m.exec(md)?.[1]?.trim() || fallback

const fmt = (s: string): string => esc(s).replaceAll(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')

const inline = (s: string, index: QuestionIndex): string =>
  s
    .split(/(\[\?[^\]]*\])/)
    .map((part) => {
      const m = /^\[\?\s*([^\]]*?)\s*\]$/.exec(part)
      if (!m) return fmt(part)
      const topic = m[1] ? index.byKey.get(m[1]) : undefined
      return topic
        ? `<a class="swatch badge" href="#frage-${topic.n}">?${topic.n}</a> ${fmt(m[1] ?? '')}`
        : '<span class="swatch badge">?</span>'
    })
    .join('')

export const markdownToHtml = (md: string, index: QuestionIndex): string => {
  const out: string[] = []
  let isInList = false
  for (const line of md.split('\n')) {
    const item = /^\s*- (.*)$/.exec(line)
    if (item) {
      if (!isInList) {
        out.push('<ul>')
        isInList = true
      }
      out.push(`<li>${inline(item[1] ?? '', index)}</li>`)
      continue
    }
    if (isInList) {
      out.push('</ul>')
      isInList = false
    }
    if (line.startsWith('## ')) out.push(`<h3>${inline(line.slice(3).trim(), index)}</h3>`)
    else if (line.trim() && !line.startsWith('# ')) out.push(`<p>${inline(line.trim(), index)}</p>`)
  }
  if (isInList) out.push('</ul>')
  return out.join('\n')
}
