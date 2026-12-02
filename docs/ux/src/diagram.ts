export interface Diagram {
	desc: string
	file: string
	id: string
	text: string
	title: string
}

interface NodeQuestions {
	label: string
	node: string
	qs: string[]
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
	return { desc: meta(text, 'desc'), file, id, text, title: meta(text, 'title') || id }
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

// The function returns the text of a node, e.g. inRezept["Eingabe: Name (optional), …"] or waehlt[Wählt Rezepte].
// A quoted label can contain ) ] }.
export const nodeLabel = (text: string, node: string): string => {
	const m = text.match(new RegExp(String.raw`(?:^|[^\w])${node}\s*[\[({]+(?:"([^"]*)"|([^\])}]+))`, 'm'))
	return (m?.[1] ?? m?.[2])?.replaceAll(/<br\s*\/?>/g, ' ').trim() ?? node
}

// A "%% frage: <node-id> | <question>" line adds a question to a node. A node can have several lines.
export const questionsFor = (d: Diagram): NodeQuestions[] => {
	const groups = new Map<string, string[]>()
	for (const [, node = '', q = ''] of d.text.matchAll(/^%%\s*frage:\s*(\w+)\s*\|\s*(.+)$/gm)) {
		const qs = groups.get(node) ?? []
		qs.push(q.trim())
		groups.set(node, qs)
	}
	return [...groups].map(([node, qs]) => ({ label: nodeLabel(d.text, node), node, qs }))
}

// A "%% spaeter: <node-id>" line moves the node to the end of the queue.
export const laterNodes = (d: Diagram): string[] =>
	[...d.text.matchAll(/^%%\s*spaeter:\s*(\w+)\s*$/gm)].map((m) => m[1] ?? '')

// A "%% spaeter-ablauf: <text>" line defers the whole flow.
export const laterFlowNote = (d: Diagram): string => meta(d.text, 'spaeter-ablauf')

// A "%% eckdaten: <label> | <text>" line adds a key fact below the title.
export const facts = (d: Diagram): [label: string, text: string][] =>
	[...d.text.matchAll(/^%%\s*eckdaten:\s*([^|]+?)\s*\|\s*(.+)$/gm)].map((m) => [m[1] ?? '', (m[2] ?? '').trim()])
