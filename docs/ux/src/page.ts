import {
  type Diagram,
  facts,
  laterFlowNote,
  laterNodes,
  questionsFor,
  withLinks,
} from './diagram.ts'
import { esc } from './html.ts'
import { type QuestionIndex, type Topic } from './questions.ts'

export type Page =
  | { diagram: Diagram; id: string; kind: 'diagram'; title: string }
  | { html: string; id: string; kind: 'doc'; title: string }

// The legend labels are German because they appear in the viewer.
const CLASS_LABELS: Record<string, string> = {
  app: 'Bringt die App mit',
  err: 'Fehler: muss korrigiert werden',
  input: 'Gibt der Betrieb ein',
  out: 'Erhält der Betrieb',
  saved: 'Wird gespeichert',
  warn: 'Warnung: man kann weiterarbeiten',
}

type LegendRow =
  | { double?: boolean; fill: string; label: string; stroke: string; type: 'swatch' }
  | { label: string; type: 'later' }
  | { label: string; type: 'question' }

// Only the colours that the diagram uses. "Schritt" and "Berechnung" use Mermaid's default grey.
const legendRows = (d: Diagram, all: readonly Diagram[]): LegendRow[] => {
  const used = new Set([...d.text.matchAll(/:::(\w+)/g)].map((m) => m[1]))
  for (const m of d.text.matchAll(/^\s*class\s+[\w,]+\s+(\w+)\s*$/gm)) used.add(m[1])
  const defs = new Map(
    [...d.text.matchAll(/classDef\s+(\w+)\s+fill:(#\w+),stroke:(#\w+)/g)].map((m) => [
      m[1],
      { fill: m[2] ?? '', stroke: m[3] ?? '' },
    ]),
  )
  const rows: LegendRow[] = []
  if (!used.has('app') && !used.has('input'))
    rows.push({ fill: '#eee', label: 'Schritt oder Entscheidung', stroke: '#999', type: 'swatch' })
  for (const [cls, label] of Object.entries(CLASS_LABELS)) {
    const def = defs.get(cls)
    if (def && used.has(cls)) rows.push({ type: 'swatch', ...def, label })
  }
  if (/\[\["?Berechnung/.test(d.text))
    rows.push({
      double: true,
      fill: '#eee',
      label: 'Berechnung durch die App (WebAssembly)',
      stroke: '#999',
      type: 'swatch',
    })
  if (withLinks(d, all) !== d.text)
    rows.push({
      double: true,
      fill: '#eee',
      label: 'Link zu einem anderen Ablauf',
      stroke: '#1565C0',
      type: 'swatch',
    })
  if (questionsFor(d).length > 0)
    rows.push({ label: 'Offene Frage, noch zu klären', type: 'question' })
  if (laterNodes(d).length > 0 || laterFlowNote(d))
    rows.push({ label: 'Später: ans Ende verschoben', type: 'later' })
  return rows
}

const legendHtml = (d: Diagram, all: readonly Diagram[]): string => {
  const items = legendRows(d, all).map((r) => {
    if (r.type === 'question')
      return `<li><a class="swatch badge" href="#fragen">?</a><a href="#fragen">${esc(r.label)}</a></li>`
    if (r.type === 'later')
      return `<li><a class="pill" href="#spaeter">später</a><a href="#spaeter">${esc(r.label)}</a></li>`
    return `<li><span class="swatch${r.double ? ' double' : ''}" style="background:${r.fill};border-color:${r.stroke}"></span>${esc(r.label)}</li>`
  })
  return `<aside class="legend"><strong>Legende</strong><ul>${items.join('')}</ul></aside>`
}

const factsHtml = (d: Diagram): string => {
  const rows = facts(d)
  return rows.length > 0
    ? `<dl class="eckdaten">${rows.map(([dt, dd]) => `<dt>${esc(dt)}</dt><dd>${esc(dd)}</dd>`).join('')}</dl>`
    : ''
}

const laterNoteHtml = (d: Diagram): string => {
  const note = laterFlowNote(d)
  return note
    ? `<p class="spaeter-hinweis"><a class="pill" href="#spaeter">später</a> ${esc(note)}</p>`
    : ''
}

const isLater = (p: Page): boolean => p.kind === 'diagram' && laterFlowNote(p.diagram) !== ''

export const navHtml = (pages: readonly Page[]): string =>
  pages
    .map((p) => `<a href="#${p.id}"${isLater(p) ? ' class="spaeter"' : ''}>${esc(p.title)}</a>`)
    .join('\n')

// A diagram section gets an empty chart container. main.ts fills it after Mermaid renders the SVG.
export const sectionHtml = (p: Page, all: readonly Diagram[]): string => {
  if (p.kind === 'doc') {
    return `<section id="${p.id}"><div class="intro"><div><h2>${esc(p.title)}</h2></div></div><div class="doc">${p.html}</div></section>`
  }
  const d = p.diagram
  return `<section id="${p.id}">
<div class="intro">
<div><h2>${esc(d.title)}</h2>
${laterNoteHtml(d)}
${factsHtml(d)}
<p>${esc(d.desc)}</p></div>
${legendHtml(d, all)}
</div>
<div class="chart" data-diagram="${d.id}"></div>
</section>`
}

const quoted = (label: string): string => (/^«[^«»]*»$/.test(label) ? label : `«${label}»`)

const placeLinks = (t: Topic): string =>
  t.places
    .map(
      (p) => `<a href="#${p.id}">${esc(p.title)}</a>${p.label ? ` ${esc(quoted(p.label))}` : ''}`,
    )
    .join(' · ')

export const questionsPage = (index: QuestionIndex): null | Page =>
  index.topics.length > 0
    ? {
        html:
          '<p>Alle offenen Punkte an einem Ort. Die Nummer entspricht dem «?» in den Abläufen; ein Klick auf ein «?» führt hierher.</p>\n' +
          index.topics
            .map(
              (t) =>
                `<div class="frage-punkt" id="frage-${t.n}"><span class="swatch badge">?${t.n}</span><div><ul>${t.qs.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>` +
                `<p class="betrifft">Betrifft: ${placeLinks(t)}</p></div></div>`,
            )
            .join('\n'),
        id: 'fragen',
        kind: 'doc',
        title: 'Offene Fragen',
      }
    : null
