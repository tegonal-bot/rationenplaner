import './style.css'
import { diagrams } from './content.ts'
import { navHtml, sectionHtml } from './page.ts'
import { renderDiagram } from './render.ts'
import { initViewer } from './viewer.ts'

if (diagrams.length === 0) throw new Error('No diagrams found in content/diagrams/*.mmd')

document.querySelector('#tabs')!.innerHTML = navHtml(diagrams)
document.querySelector('#pages')!.innerHTML = diagrams.map((d) => sectionHtml(d, diagrams)).join('\n')
initViewer()

for (const d of diagrams) {
	const chart = document.querySelector<HTMLElement>(`.chart[data-diagram="${CSS.escape(d.id)}"]`)
	if (!chart) continue
	try {
		chart.innerHTML = await renderDiagram(d, diagrams)
	} catch (error) {
		console.error(`${d.file}:`, error)
		chart.innerHTML = `<p class="chart-error">Diagramm konnte nicht dargestellt werden: ${d.file}</p>`
	}
}
