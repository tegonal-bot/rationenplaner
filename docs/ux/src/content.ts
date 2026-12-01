import { type Diagram, toDiagram } from './diagram.ts'

// Vite bundles the content files as raw strings. In the dev server, a change to a file reloads the page.
const diagramSources = import.meta.glob<string>('../content/diagrams/*.mmd', {
  eager: true,
  import: 'default',
  query: '?raw',
})
const markdownSources = import.meta.glob<string>('../content/*.md', {
  eager: true,
  import: 'default',
  query: '?raw',
})

const fileName = (path: string): string => path.slice(path.lastIndexOf('/') + 1)

// The first diagram in file name order is the overview.
export const diagrams: Diagram[] = Object.keys(diagramSources)
  .toSorted((a, b) => a.localeCompare(b))
  .map((path) => toDiagram(fileName(path), diagramSources[path] ?? ''))

export const markdown = (name: string): string | undefined => markdownSources[`../content/${name}`]
