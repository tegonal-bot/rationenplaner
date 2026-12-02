export interface Diagram {
	file: string
	id: string
	text: string
	title: string
}

const escapeRegExp = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// Returns the value of a "%% <key>: <value>" comment line, or '' when the line is missing.
// The value may continue on following lines that start with "%%" plus at least two
// spaces/tabs; the lines are joined with a single space.
export const meta = (text: string, key: string): string => {
	const pattern = new RegExp(String.raw`^%%[ \t]*${escapeRegExp(key)}:[ \t]*(.+(?:\r?\n%%[ \t]{2,}\S.*)*)`, 'm')
	return (
		text
			.match(pattern)?.[1]
			?.replaceAll(/\r?\n%%[ \t]*/g, ' ')
			.trim() ?? ''
	)
}

export const toDiagram = (file: string, text: string): Diagram => {
	const id = file.replace(/\.mmd$/, '')
	return { file, id, text, title: meta(text, 'title') || id }
}

// Reference boxes [[…]] whose text contains the title of another flow become links to that flow.
export const withLinks = (d: Diagram, all: readonly Diagram[]): string => {
	const lines: string[] = []
	for (const m of d.text.matchAll(/(\w+)\[\["?(.+?)"?\]\]/g)) {
		const [, node = '', label = ''] = m
		const target = all
			.filter((f) => f.id !== d.id && label.includes(f.title))
			.toSorted((a, b) => b.title.length - a.title.length)[0]
		if (target) lines.push(`    click ${node} href "#${target.id}"`, `    class ${node} flowlink`)
	}
	if (lines.length === 0) return d.text
	return `${d.text}\n${lines.join('\n')}\n    classDef flowlink stroke:#1565C0,stroke-width:2px,color:#1565C0\n`
}
