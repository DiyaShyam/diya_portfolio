import { useEffect, useRef } from 'react'

export function Robot() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    let f = 0, nx = 0, ny = 0
    const move = (e: PointerEvent) => {
      nx = (e.clientX / innerWidth - 0.5) * 2; ny = (e.clientY / innerHeight - 0.5) * 2
      cancelAnimationFrame(f)
      f = requestAnimationFrame(() => { el.style.setProperty('--nx', String(nx)); el.style.setProperty('--ny', String(ny)) })
    }
    addEventListener('pointermove', move)
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(f) }
  }, [])
  return <div ref={ref} className="robot" aria-hidden="true">
    <svg viewBox="0 0 300 380">
      <defs><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5ee0ff" /><stop offset=".35" stopColor="#8b6cff" /><stop offset=".7" stopColor="#ff7a59" /><stop offset="1" stopColor="#ffd24a" /></linearGradient></defs>
      <path d="M40 380c0-70 40-110 110-110s110 40 110 110z" fill="#b9b2a8" />
      <circle cx="105" cy="335" r="5" fill="#5ee0ff" /><circle cx="150" cy="335" r="5" fill="#8b6cff" /><circle cx="195" cy="335" r="5" fill="#ff7a59" />
      <rect x="125" y="238" width="50" height="40" rx="10" fill="#8d877f" />
      <g className="head">
        <circle cx="38" cy="130" r="20" fill="#9c968d" /><circle cx="262" cy="130" r="20" fill="#9c968d" />
        <rect x="48" y="28" width="204" height="208" rx="44" fill="url(#rim)" />
        <rect x="64" y="44" width="172" height="176" rx="32" fill="#0c0c11" />
        <g className="eyes"><rect className="eye" x="98" y="104" width="30" height="46" rx="14" /><rect className="eye" x="172" y="104" width="30" height="46" rx="14" /></g>
        <path className="smile" d="M128 180q22 14 44 0" />
      </g>
    </svg>
  </div>
}
