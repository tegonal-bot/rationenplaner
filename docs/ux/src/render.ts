import mermaid from 'mermaid'

import { type Diagram, meta, withLinks } from './diagram.ts'
import { FONT } from './html.ts'
import { titlesBottomLeft } from './svg.ts'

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

export const renderDiagram = async (d: Diagram, all: readonly Diagram[]): Promise<string> => {
	const warn = (message: string): void => console.warn(`${d.file}: ${message}`)
	const { svg } = await mermaid.render(`svg-${d.id}`, withLinks(d, all))
	return meta(d.text, 'gruppentitel') === 'unten-links' ? titlesBottomLeft(svg, warn) : svg
}
