import { esc, FONT } from './html.ts'

export interface Mark {
  href: string
  kind: 'frage' | 'spaeter'
  node: string
  text: string
  title: string
}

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

// Mermaid can write numbers like 1.5e-7.
const num = (el: string, attr: string): number =>
  +(el.match(new RegExp(String.raw`\s${attr}="([\d.eE+-]+)"`))?.[1] ?? NaN)

// The function finds the top right corner of a rectangle or polygon node in the SVG.
// The result includes the offset of the shape itself.
const nodeCorner = (
  svg: string,
  svgId: string,
  node: string,
  warn: Warn,
): null | { right: number; top: number } => {
  const start = svg.search(
    new RegExp(String.raw`<g class="node[^"]*"[^>]*id="${svgId}-flowchart-${node}-\d+"`),
  )
  if (start < 0) return null
  const head = svg.slice(start, svg.indexOf('>', start))
  // A clickable node (a link) carries its position on the enclosing <a>.
  const wrap = svg.slice(svg.lastIndexOf('<a', start), start)
  const translate = /translate\(([\d.e-]+)[,\s]+([\d.e-]+)\)/
  const pos = translate.exec(head) ?? (/^<a[^>]*>\s*$/.test(wrap) ? translate.exec(wrap) : null)
  if (!pos) {
    warn(`«${node}» has no position: ${head.slice(0, 160)}`)
    return null
  }
  const tx = Number(pos[1])
  const ty = Number(pos[2])
  // Look only inside this node: up to the next node, or to the end for the last one.
  const next = svg.indexOf('class="node', start + 10)
  const body = svg.slice(start, next === -1 ? undefined : next)
  // Rectangles and polygons get a marker. Rounded start and end shapes are paths and get none.
  const el = /<rect[^>]*label-container[^>]*>/.exec(body)?.[0] ?? /<polygon[^>]*>/.exec(body)?.[0]
  if (!el) return null
  const offset = /transform="translate\(([\d.eE+-]+),\s*([\d.eE+-]+)\)"/.exec(el)
  const ox = Number(offset?.[1] ?? 0)
  const oy = Number(offset?.[2] ?? 0)
  let right: number
  let top: number
  if (el.startsWith('<rect')) {
    right = tx + ox + num(el, 'x') + num(el, 'width')
    top = ty + oy + num(el, 'y')
  } else {
    const p = (/points="([^"]+)"/.exec(el)?.[1] ?? '')
      .trim()
      .split(/[\s,]+/)
      .map(Number)
    right = tx + ox + Math.max(...p.filter((_, i) => i % 2 === 0))
    top = ty + oy + Math.min(...p.filter((_, i) => i % 2 === 1))
  }
  return Number.isFinite(right) && Number.isFinite(top) ? { right, top } : null
}

// Markers at a node's top right corner: a yellow "?N" (open question) or a grey "später". Both are links.
export const addMarks = (
  svg: string,
  svgId: string,
  marks: readonly Mark[],
  warn: Warn,
): string => {
  const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1]
  if (!viewBox) return svg
  let [vx = 0, vy = 0, vw = 0, vh = 0] = viewBox.split(/\s+/).map(Number)
  let extra = ''
  for (const m of marks) {
    const c = nodeCorner(svg, svgId, m.node, warn)
    if (!c) {
      warn(`node «${m.node}» not found or shape not recognised, no marker added`)
      continue
    }
    let shape: string
    let box: [number, number, number, number]
    if (m.kind === 'frage') {
      const r = 12
      const cx = c.right - 2
      const cy = c.top + 2
      shape =
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFD84D" stroke="#C99A00" stroke-width="1.5"/>` +
        `<text x="${cx}" y="${cy}" dy="0.35em" text-anchor="middle" font-family='${FONT}' font-size="${m.text.length > 2 ? 10 : 12}" font-weight="bold" fill="#5C4600">${m.text}</text>`
      box = [cx - r, cy - r, cx + r, cy + r]
    } else {
      const w = 56
      const h = 20
      const x = c.right - w + 10
      const y = c.top - h / 2
      shape =
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#E0E0E0" stroke="#9E9E9E" stroke-width="1.5"/>` +
        `<text x="${x + w / 2}" y="${y + h / 2}" dy="0.35em" text-anchor="middle" font-family='${FONT}' font-size="11" font-weight="bold" fill="#424242">später</text>`
      box = [x, y, x + w, y + h]
    }
    extra += `<a href="${m.href}" xlink:href="${m.href}"><g class="${m.kind}"><title>${esc(m.title)}</title>${shape}</g></a>`
    const nx = Math.min(vx, box[0] - 2)
    const ny = Math.min(vy, box[1] - 2)
    vw = Math.max(vx + vw, box[2] + 2) - nx
    vh = Math.max(vy + vh, box[3] + 2) - ny
    vx = nx
    vy = ny
  }
  // Replacer functions: a "$&" or "$'" in a question text must stay literal text.
  return svg
    .replace(/viewBox="[^"]+"/, () => `viewBox="${vx} ${vy} ${vw} ${vh}"`)
    .replace(/max-width: [\d.]+px/, () => `max-width: ${vw}px`)
    .replace(/<\/svg>\s*$/, () => `${extra}</svg>`)
}
