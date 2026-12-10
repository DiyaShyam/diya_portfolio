import { useEffect, useRef } from 'react'

export function ScrollSculpture() {
  const surface = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = surface.current
    if (!host) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let generation = 0
    let dispose: (() => void) | undefined

    async function start() {
      const token = ++generation
      dispose?.()
      dispose = undefined
      if (!host || motion.matches) return

      try {
        const T = await import('three')
        if (token !== generation) return
        const renderer = new T.WebGLRenderer({ alpha: true, antialias: true })
        const scene = new T.Scene()
        const camera = new T.OrthographicCamera(-2, 2, 2, -2, .1, 20)
        camera.position.z = 6
        const sculpture = new T.Group()
        const material = new T.LineBasicMaterial({ color: 0xcbb9a5, transparent: true, opacity: .72 })

        for (let i = 0; i < 26; i++) {
          const phase = i * Math.PI / 26
          const points = Array.from({ length: 112 }, (_, j) => {
            const a = j * Math.PI * 2 / 112
            const ripple = 1 + .09 * Math.sin(a * 3 + phase * 2)
            return new T.Vector3(Math.cos(a) * 1.29 * ripple, Math.sin(a) * 1.53 * ripple, .16 * Math.sin(a * 2 + phase))
          })
          const loop = new T.LineLoop(new T.BufferGeometry().setFromPoints(points), material)
          loop.rotation.y = phase
          loop.rotation.z = phase * .19
          sculpture.add(loop)
        }
        scene.add(sculpture)
        host.append(renderer.domElement)
        let frame = 0
        function draw() {
          frame = 0
          if (!host) return
          const { top, bottom, width, height } = host.getBoundingClientRect()
          if (!width || !height || bottom <= 0 || top >= innerHeight) return
          const progress = Math.min(1, Math.max(0, -top / height + .32))
          camera.left = -2 * width / height
          camera.right = 2 * width / height
          camera.updateProjectionMatrix()
          renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
          renderer.setSize(width, height, false)
          sculpture.rotation.set(.21 + progress * 1.2, -.55 + progress * 2.7, -.36 + progress * .8)
          renderer.render(scene, camera)
          host.dataset.ready = 'true'
        }
        const schedule = () => { if (!frame) frame = requestAnimationFrame(draw) }
        const fallback = () => { delete host.dataset.ready }
        const observer = new ResizeObserver(schedule)
        observer.observe(host)
        window.addEventListener('scroll', schedule, { passive: true })
        renderer.domElement.addEventListener('webglcontextlost', fallback)
        dispose = () => {
          cancelAnimationFrame(frame)
          observer.disconnect()
          window.removeEventListener('scroll', schedule)
          renderer.domElement.removeEventListener('webglcontextlost', fallback)
          sculpture.children.forEach(child => (child as InstanceType<typeof T.LineLoop>).geometry.dispose())
          material.dispose()
          renderer.dispose()
          renderer.domElement.remove()
          fallback()
        }
        schedule()
      } catch {
        // The existing SVG remains visible when WebGL isn't available.
      }
    }

    void start()
    motion.addEventListener('change', start)
    return () => {
      generation++
      motion.removeEventListener('change', start)
      dispose?.()
    }
  }, [])

  return <div ref={surface} aria-hidden="true" className="scroll-sculpture" />
}