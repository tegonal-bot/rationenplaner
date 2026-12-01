import mermaid from 'mermaid'

import { type Diagram, laterNodes, meta, withLinks } from './diagram.ts'
import { FONT } from './html.ts'
import { type Question } from './questions.ts'
import { addMarks, type Mark, titlesBottomLeft } from './svg.ts'

// Boxes with much text are one third wider than Mermaid's default (200 px).
// securityLevel "loose" is necessary for the links inside the diagrams.
mermaid.initialize({
  flowchart: { htmlLabels: false, padding: 24, wrappingWidth: 267 },
  fontFamily: FONT,
  htmlLabels: false,
  securityLevel: 'loose',
  startOnLoad: false,
  theme: 'neutral',
  themeVariables: { fontFamily: FONT },
})

export const renderDiagram = async (
  d: Diagram,
  all: readonly Diagram[],
  questions: readonly Question[],
): Promise<string> => {
  const svgId = `svg-${d.id}`
  const warn = (message: string): void => console.warn(`${d.file}: ${message}`)
  let { svg } = await mermaid.render(svgId, withLinks(d, all))
  if (meta(d.text, 'gruppentitel') === 'unten-links') svg = titlesBottomLeft(svg, warn)
  const marks: Mark[] = [
    ...questions.map((q): Mark => ({
      href: `#frage-${q.mark.slice(1)}`,
      kind: 'frage',
      node: q.node,
      text: q.mark,
      title: q.qs.join('\n'),
    })),
    ...laterNodes(d).map((node): Mark => ({
      href: '#spaeter',
      kind: 'spaeter',
      node,
      text: 'später',
      title: 'Später: ans Ende verschoben',
    })),
  ]
  return marks.length > 0 ? addMarks(svg, svgId, marks, warn) : svg
}
