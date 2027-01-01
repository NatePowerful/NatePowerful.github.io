import { useEffect, useRef } from 'react'

// Counts up to a number the first time it is seen.
export default function Count({ to }) {
  const el = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const places = (String(to).split('.')[1] ?? '').length
    let frame
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      watch.disconnect()
      const began = performance.now()
      const tick = (now) => {
        const f = Math.min(1, (now - began) / 1400)
        el.current.textContent = (to * (1 - (1 - f) ** 3)).toFixed(places)
        if (f < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    watch.observe(el.current)
    return () => { watch.disconnect(); cancelAnimationFrame(frame) }
  }, [to])
  return <span ref={el}>{to}</span>
}
