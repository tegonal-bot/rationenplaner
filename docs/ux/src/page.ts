import { type Diagram, withLinks } from './diagram.ts'
import { esc } from './html.ts'

// The legend labels are German because they appear in the viewer.
const CLASS_LABELS: Record<string, string> = {
	app: 'Bringt die App mit',
	err: 'Fehler: muss korrigiert werden',
	input: 'Gibt der Betrieb ein',
	out: 'Erhält der Betrieb',
	saved: 'Wird gespeichert',
	warn: 'Warnung: man kann weiterarbeiten',
}

interface LegendRow {
	double?: boolean
	fill: string
	label: string
	stroke: string
}

// Only the colours that the diagram uses. "Schritt" and "Berechnung" use Mermaid's default grey.
const legendRows = (d: Diagram, all: readonly Diagram[]): LegendRow[] => {
	const used = new Set([...d.text.matchAll(/:::(\w+)/g)].map((m) => m[1]))
	for (const m of d.text.matchAll(/^\s*class\s+[\w,]+\s+(\w+)\s*$/gm)) used.add(m[1])
	const defs = new Map(
		[...d.text.matchAll(/classDef\s+(\w+)\s+fill:\s*(#\w+),\s*stroke:\s*(#\w+)/g)].map((m) => [
			m[1],
			{ fill: m[2] ?? '', stroke: m[3] ?? '' },
		]),
	)
	const rows: LegendRow[] = []
	if (!used.has('app') && !used.has('input'))
		rows.push({ fill: '#eee', label: 'Schritt oder Entscheidung', stroke: '#999' })
	for (const [cls, label] of Object.entries(CLASS_LABELS)) {
		const def = defs.get(cls)
		if (def && used.has(cls)) rows.push({ ...def, label })
	}
	if (/\[\["?Berechnung/.test(d.text))
		rows.push({ double: true, fill: '#eee', label: 'Berechnung durch die App (WebAssembly)', stroke: '#999' })
	if (withLinks(d, all) !== d.text)
		rows.push({ double: true, fill: '#eee', label: 'Link zu einem anderen Ablauf', stroke: '#1565C0' })
	return rows
}

const legendHtml = (d: Diagram, all: readonly Diagram[]): string => {
	const items = legendRows(d, all).map(
		(r) =>
			`<li><span class="swatch${r.double ? ' double' : ''}" style="background:${r.fill};border-color:${r.stroke}"></span>${esc(r.label)}</li>`,
	)
	return `<aside class="legend"><strong>Legende</strong><ul>${items.join('')}</ul></aside>`
}

export const navHtml = (all: readonly Diagram[]): string =>
	all.map((d) => `<a href="#${d.id}">${esc(d.title)}</a>`).join('\n')

const REPO = 'https://github.com/tegonal/rationenplaner/tree/main/docs'

// The first diagram is the overview. Only the overview links to the decision directories.
const decisionsHtml = `<p class="entscheide">Entscheide auf GitHub:
<a href="${REPO}/architecture/09-architecture-decisions" target="_blank" rel="noopener">Architekturentscheide (ADR)</a>,
<a href="${REPO}/requirements" target="_blank" rel="noopener">fachliche Entscheide (BDR)</a></p>`

// A diagram section gets an empty chart container. main.ts fills it after Mermaid renders the SVG.
export const sectionHtml = (d: Diagram, all: readonly Diagram[]): string => `<section id="${d.id}">
<div class="intro">
<div><h2>${esc(d.title)}</h2>${d === all[0] ? decisionsHtml : ''}</div>
${legendHtml(d, all)}
</div>
<div class="chart" data-diagram="${d.id}"></div>
</section>`
