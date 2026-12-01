import { type Diagram, questionsFor } from './diagram.ts'

export interface Question {
  mark: string
  node: string
  qs: string[]
}

export interface Topic {
  n: number
  places: Place[]
  qs: string[]
}

interface Place {
  id: string
  label: string
  title: string
}

// The index collects all open questions. Identical questions (same wording) merge into one topic.
// The topics get numbers in the order of registration.
export const createQuestionIndex = () => {
  const topics: Topic[] = []
  const byKey = new Map<string, Topic>()

  const add = (qs: string[], place: Place): Topic => {
    const key = qs.join('\n')
    let topic = byKey.get(key)
    if (!topic) {
      topic = { n: topics.length + 1, places: [], qs }
      topics.push(topic)
      byKey.set(key, topic)
    }
    if (topic.places.every((p) => !(p.id === place.id && p.label === place.label)))
      topic.places.push(place)
    return topic
  }

  const addDiagram = (d: Diagram): Question[] =>
    questionsFor(d).map((q) => ({
      mark: `?${add(q.qs, { id: d.id, label: q.label, title: d.title }).n}`,
      node: q.node,
      qs: q.qs,
    }))

  // "[? question]" in a Markdown page. The label is the last bold text before it, else the section heading.
  const addMarkdown = (md: string, id: string, title: string): void => {
    let heading = ''
    for (const line of md.split('\n')) {
      if (line.startsWith('## ')) heading = line.slice(3).trim()
      for (const m of line.matchAll(/\[\?\s*([^\]]*?)\s*\]/g)) {
        if (!m[1]) continue
        const bold = [...line.slice(0, m.index).matchAll(/\*\*(.+?)\*\*/g)]
          .pop()?.[1]
          ?.replace(/:$/, '')
        add([m[1]], { id, label: bold || heading, title })
      }
    }
  }

  return { addDiagram, addMarkdown, byKey, topics }
}

export type QuestionIndex = ReturnType<typeof createQuestionIndex>
