import './style.css'
import { diagrams, markdown } from './content.ts'
import { markdownTitle, markdownToHtml } from './markdown.ts'
import { navHtml, type Page, questionsPage, sectionHtml } from './page.ts'
import { createQuestionIndex, type Question } from './questions.ts'
import { renderDiagram } from './render.ts'
import { initViewer } from './viewer.ts'

const [overview, ...flows] = diagrams
if (!overview) throw new Error('No diagrams found in content/diagrams/*.mmd')

// The question numbers follow the tab order: overview, definitions, then the flows.
const index = createQuestionIndex()
const questions = new Map<string, Question[]>()
questions.set(overview.id, index.addDiagram(overview))
const definitions = markdown('definitionen.md')
const definitionsTitle = definitions ? markdownTitle(definitions, 'Definitionen') : ''
if (definitions) index.addMarkdown(definitions, 'definitionen', definitionsTitle)
for (const d of flows) questions.set(d.id, index.addDiagram(d))

const markdownPage = (file: string, id: string, fallback: string): null | Page => {
  const md = markdown(file)
  return md
    ? { html: markdownToHtml(md, index), id, kind: 'doc', title: markdownTitle(md, fallback) }
    : null
}

const diagramPage = (d: (typeof diagrams)[number]): Page => ({
  diagram: d,
  id: d.id,
  kind: 'diagram',
  title: d.title,
})

const pages = [
  diagramPage(overview),
  definitions
    ? {
        html: markdownToHtml(definitions, index),
        id: 'definitionen',
        kind: 'doc',
        title: definitionsTitle,
      }
    : null,
  ...flows.map(diagramPage),
  markdownPage('spaeter.md', 'spaeter', 'Später'),
  markdownPage('aenderungen.md', 'aenderungen', 'Änderungen'),
  questionsPage(index),
].filter((p): p is Page => p !== null)

document.querySelector('#tabs')!.innerHTML = navHtml(pages)
document.querySelector('#pages')!.innerHTML = pages.map((p) => sectionHtml(p, diagrams)).join('\n')
initViewer()

for (const d of diagrams) {
  const chart = document.querySelector<HTMLElement>(`.chart[data-diagram="${CSS.escape(d.id)}"]`)
  if (!chart) continue
  try {
    chart.innerHTML = await renderDiagram(d, diagrams, questions.get(d.id) ?? [])
  } catch (error) {
    console.error(`${d.file}:`, error)
    chart.innerHTML = `<p class="chart-error">Diagramm konnte nicht dargestellt werden: ${d.file}</p>`
  }
}
