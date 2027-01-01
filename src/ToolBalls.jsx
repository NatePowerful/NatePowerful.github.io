import { useEffect, useRef } from 'react'

const NAMES = ['KiCad', 'Altium', 'Cadence', 'Vivado', 'LTspice', 'HSPICE', 'Python', 'MATLAB', 'Arduino', 'VHDL', 'MQTT', 'Verilog', 'Soldering', 'Scopes']

// Tool names as balls that drift to the middle and scatter from the cursor. The list below them has the details.
export default function ToolBalls() {
  const pen = useRef(null)
  useEffect(() => {
    const el = pen.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.hidden = true; return }
    let W, H, frame = 0, last, mouse = null
    const balls = [...el.children].map((node, i) => ({ node, i, x: 0, y: 0, vx: 0, vy: 0 }))
    const fit = () => {
      const fresh = !W
      W = el.clientWidth; H = el.clientHeight
      const scale = W < 600 ? 0.74 : 1
      for (const b of balls) {
        b.r = (46 + (b.i * 7) % 20) * scale
        b.node.style.width = b.node.style.height = `${b.r * 2}px`; b.node.style.fontSize = `${Math.max(12, b.r * 0.3)}px`
        if (fresh) { b.x = W * ((b.i + 0.5) / balls.length); b.y = b.i % 2 ? b.r : H - b.r }
      }
    }
    const tick = (now) => {
      const dt = Math.min(0.03, (now - (last ?? now)) / 1000); last = now
      for (const b of balls) {
        b.vx += (W / 2 - b.x) * 1.1 * dt; b.vy += (H / 2 - b.y) * 3.2 * dt
        if (mouse) {
          const dx = b.x - mouse[0], dy = b.y - mouse[1], far = Math.hypot(dx, dy) || 1, reach = b.r + 60
          if (far < reach) { const f = (reach - far) * 60 * dt; b.vx += dx / far * f; b.vy += dy / far * f }
        }
        const drag = Math.exp(-1.3 * dt)
        b.vx *= drag; b.vy *= drag; b.x += b.vx * dt; b.y += b.vy * dt
      }
      for (let pass = 0; pass < 3; pass++) for (const a of balls) {
        for (const b of balls) {
          if (b.i <= a.i) continue
          const dx = b.x - a.x, dy = b.y - a.y, far = Math.hypot(dx, dy) || 1, over = a.r + b.r + 3 - far
          if (over <= 0) continue
          const nx = dx / far, ny = dy / far, hit = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
          a.x -= nx * over / 2; a.y -= ny * over / 2; b.x += nx * over / 2; b.y += ny * over / 2
          if (hit < 0) { const j = hit * 0.8; a.vx += nx * j; a.vy += ny * j; b.vx -= nx * j; b.vy -= ny * j }
        }
        if (a.x < a.r || a.x > W - a.r) { a.x = Math.max(a.r, Math.min(W - a.r, a.x)); a.vx *= -0.6 }
        if (a.y < a.r || a.y > H - a.r) { a.y = Math.max(a.r, Math.min(H - a.r, a.y)); a.vy *= -0.6 }
      }
      for (const b of balls) b.node.style.transform = `translate(${b.x - b.r}px,${b.y - b.r}px)`
      frame = requestAnimationFrame(tick)
    }
    const move = (e) => { const r = el.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top] }
    const gone = () => { mouse = null }
    fit()
    const size = new ResizeObserver(fit); size.observe(el)
    // Only runs while it can be seen.
    const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); last = undefined; if (e.isIntersecting) frame = requestAnimationFrame(tick) })
    seen.observe(el)
    el.addEventListener('pointermove', move); el.addEventListener('pointerdown', move)
    el.addEventListener('pointerleave', gone); el.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && gone())
    el.addEventListener('pointercancel', gone)
    return () => { cancelAnimationFrame(frame); size.disconnect(); seen.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', move); el.removeEventListener('pointerleave', gone); el.removeEventListener('pointercancel', gone) }
  }, [])
  return <div className="balls" ref={pen} aria-hidden="true">{NAMES.map((x) => <span key={x}>{x}</span>)}</div>
}
