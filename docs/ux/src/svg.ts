type Warn = (message: string) => void

// The line "%% gruppentitel: unten-links" moves the subgraph titles from the top centre to the bottom left.
// The pattern depends on Mermaid's SVG markup. If an update changes it, nothing matches and we warn.
// The browser serialises an empty element as <rect …></rect>, an XML serialiser as <rect …/>.
export const titlesBottomLeft = (svg: string, warn: Warn): string => {
	let moved = 0
	const out = svg.replaceAll(
		/(<g class="cluster[^"]*"[^>]*>\s*<rect[^>]*?x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)"[^>]*?(?:\/>|><\/rect>)\s*<g class="cluster-label[^"]*" transform=")translate\([\d.-]+, [\d.-]+\)/g,
		(_all, head: string, x: string, y: string, _w: string, h: string) => {
			moved++
			return `${head}translate(${+x + 12}, ${+y + +h - 26})`
		},
	)
	if (!moved) warn('«gruppentitel: unten-links» is set, but no subgraph was found')
	return out
}
