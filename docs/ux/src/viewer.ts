export const initViewer = (): void => {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('nav a')]
  const ids = links.map((a) => a.getAttribute('href')?.slice(1) ?? '')
  const target = (): HTMLElement | null => {
    const id = location.hash.slice(1)
    return id ? document.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : null
  }
  const current = (): number => {
    const section = target()?.closest('main > section')
    return Math.max(section ? ids.indexOf(section.id) : -1, 0)
  }
  const mark = (): void => {
    const c = current()
    for (const [i, a] of links.entries()) a.classList.toggle('on', i === c)
  }
  const jump = (): void => {
    const t = target()
    if (t && t.tagName !== 'SECTION') t.scrollIntoView({ block: 'center' })
    else window.scrollTo(0, 0)
  }

  window.addEventListener('hashchange', () => {
    mark()
    jump()
  })
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    // Modified keys stay with the browser, e.g. Cmd+Left is "Back" in Safari.
    // A diagram at full size scrolls sideways with the arrow keys instead.
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.shiftKey ||
      [...document.querySelectorAll<HTMLElement>('.chart.full')].some(
        (c) => c.offsetParent !== null,
      )
    )
      return
    const n = (current() + (e.key === 'ArrowRight' ? 1 : -1) + ids.length) % ids.length
    location.hash = ids[n] ?? ''
  })
  document.querySelectorAll<HTMLElement>('.chart').forEach((chart) => {
    chart.addEventListener('click', (e) => {
      if (e.target instanceof Element && e.target.closest('a')) return
      const isFull = chart.classList.toggle('full')
      const svg = chart.querySelector('svg')
      if (svg) svg.style.width = isFull ? `${svg.viewBox.baseVal.width}px` : ''
    })
  })

  mark()
  if (target() && target()?.tagName !== 'SECTION') jump()
}
