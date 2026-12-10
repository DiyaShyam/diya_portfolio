import { useEffect, useRef } from 'react'

const reveals = [
  'main section[id] .section-title', 'main section[id] .section-title + *',
  '#about .editorial-copy', '#about article', '#about h3', '#about h3 + p',
  '#skills article', '#work .editorial-copy', '.project h3', '.project h3 + p',
  '.project h3 ~ details', '.project .eyebrow', '.project ul[aria-label]',
  'main section[id] .placeholder', '#experience li', '#achievements details',
  '#achievements h3', '#contact .editorial-copy', '#contact .button', '#contact-links', 'footer > div',
].join(',')

export function PortfolioMotion() {
  const progress = useRef<HTMLDivElement>(null)
  const cursor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = progress.current!
    const pointer = cursor.current!
    const dot = pointer.children[0] as HTMLElement
    const ring = pointer.children[1] as HTMLElement
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = matchMedia('(hover: hover) and (pointer: fine)')
    const hero = document.querySelector<HTMLElement>('.hero')!
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a'))
    let current = ''
    let scrollFrame = 0
    let cursorFrame = 0
    let x = 0, y = 0, rx = 0, ry = 0
    let hovered: HTMLElement | null = null

    function updateScroll() {
      scrollFrame = 0
      const max = document.documentElement.scrollHeight - innerHeight
      bar.style.scale = `${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0} 1`
      let next = ''
      for (const section of sections) if (section.getBoundingClientRect().top <= innerHeight * .36) next = section.id
      if (next !== current) {
        current = next
        for (const link of links) {
          if (link.hash === `#${current}`) link.setAttribute('aria-current', 'location')
          else link.removeAttribute('aria-current')
        }
      }
    }
    const schedule = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll) }
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()

    const observed = Array.from(document.querySelectorAll<HTMLElement>(reveals))
    const reveal = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
      visible.forEach((entry, index) => {
        reveal.unobserve(entry.target)
        const element = entry.target as HTMLElement
        element.style.setProperty('--beat', `${Math.min(index, 4) * 55}ms`)
        element.dataset.entered = ''
      })
    }, { threshold: .06 })
    observed.forEach(element => reveal.observe(element))

    function follow() {
      cursorFrame = 0
      rx += (x - rx) * .24
      ry += (y - ry) * .24
      ring.style.translate = `${rx}px ${ry}px`
      if (Math.hypot(x - rx, y - ry) > .35) cursorFrame = requestAnimationFrame(follow)
    }
    function resetPreview() {
      hovered?.style.removeProperty('--px')
      hovered?.style.removeProperty('--py')
      hovered = null
      hero.style.removeProperty('--px')
      hero.style.removeProperty('--py')
    }
    function hide() {
      delete pointer.dataset.visible
      delete pointer.dataset.down
      cancelAnimationFrame(cursorFrame)
      cursorFrame = 0
      resetPreview()
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || !desktop.matches || reduce.matches) return hide()
      if (!(event.target instanceof Element)) return
      x = event.clientX
      y = event.clientY
      if (!pointer.hasAttribute('data-visible')) { rx = x; ry = y }
      pointer.dataset.visible = ''
      const preview = event.target.closest<HTMLElement>('.placeholder')
      pointer.dataset.kind = event.target.closest('button, .button, summary') ? 'button'
        : event.target.closest('a') ? 'link' : preview?.closest('.project') ? 'project' : preview ? 'image' : ''
      dot.style.translate = `${x}px ${y}px`
      if (!cursorFrame) cursorFrame = requestAnimationFrame(follow)
      if (hovered !== preview) resetPreview()
      hovered = preview
      const depth = hovered ?? (hero.contains(event.target) ? hero : null)
      if (depth) {
        const box = depth.getBoundingClientRect()
        depth.style.setProperty('--px', `${(x - box.left - box.width / 2) / box.width * 12}px`)
        depth.style.setProperty('--py', `${(y - box.top - box.height / 2) / box.height * 12}px`)
      }
    }
    const down = (event: PointerEvent) => { if (event.pointerType === 'mouse') pointer.dataset.down = '' }
    const up = () => { delete pointer.dataset.down }
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerdown', down, { passive: true })
    document.addEventListener('pointerup', up)
    document.addEventListener('pointercancel', hide)
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    reduce.addEventListener('change', hide)
    desktop.addEventListener('change', hide)
    return () => {
      reveal.disconnect()
      resize.disconnect()
      cancelAnimationFrame(scrollFrame)
      hide()
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('pointerup', up)
      document.removeEventListener('pointercancel', hide)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduce.removeEventListener('change', hide)
      desktop.removeEventListener('change', hide)
    }
  }, [])

  return <><div ref={progress} className="reading-progress" aria-hidden="true" /><div ref={cursor} className="editorial-cursor" aria-hidden="true"><i /><i /></div></>
}