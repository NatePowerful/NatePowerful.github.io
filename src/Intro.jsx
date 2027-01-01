import { useEffect, useRef, useState } from 'react'
import { intro, photos } from './content.js'

// "Power up the board": guide a spark to five parts of a circuit. Each one says something about Nathaniel.
// Places are fractions of the board, for wide and tall screens.
const WIDE = { start: [0.08, 0.5], parts: [[0.3, 0.2], [0.4, 0.78], [0.6, 0.36], [0.76, 0.8], [0.9, 0.24]] }
const TALL = { start: [0.5, 0.91], parts: [[0.2, 0.7], [0.8, 0.58], [0.26, 0.4], [0.78, 0.26], [0.32, 0.11]] }
const KEYS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] }
const AQUA = '#5bc0be', SLATE = '#3a506b'

// A circuit-board trace: straight, then 45 degrees, then straight.
function route([ax, ay], [bx, by]) {
  const dx = bx - ax, dy = by - ay, sx = Math.sign(dx), sy = Math.sign(dy)
  const d = Math.min(Math.abs(dx), Math.abs(dy)), lead = (Math.max(Math.abs(dx), Math.abs(dy)) - d) / 2
  const one = Math.abs(dx) > Math.abs(dy) ? [ax + sx * lead, ay] : [ax, ay + sy * lead]
  return [[ax, ay], one, [one[0] + sx * d, one[1] + sy * d], [bx, by]]
}
function along(path, f) {
  const size = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]))
  let left = f * size.reduce((a, b) => a + b, 0)
  for (let i = 0; i < size.length; i++) {
    if (left <= size[i]) { const k = size[i] ? left / size[i] : 0; return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k] }
    left -= size[i]
  }
  return path.at(-1)
}

export default function Intro({ resume, onClose }) {
  const box = useRef(null), board = useRef(null), canvas = useRef(null), game = useRef(null), next = useRef(null)
  const [tall, setTall] = useState(false)
  const [lit, setLit] = useState([])
  const [shown, setShown] = useState(null)
  const [bumped, setBumped] = useState(false)
  const [done, setDone] = useState(null)
  const [round, setRound] = useState(0)
  const layout = tall ? TALL : WIDE
  const all = lit.length === intro.length

  useEffect(() => { box.current.showModal() }, [])

  useEffect(() => {
    if (done !== null) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = board.current, cv = canvas.current, ctx = cv.getContext('2d')
    const g = game.current = { keys: new Set(), lit: new Set(), trail: [], began: null, ended: null, shock: 0 }
    let W, H, places, start, frame, last = performance.now()

    const fit = () => {
      const ow = W, oh = H
      W = el.clientWidth; H = el.clientHeight
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      cv.width = W * ratio; cv.height = H * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const use = H > W ? TALL : WIDE
      setTall(use === TALL)
      places = use.parts.map(([x, y]) => [x * W, y * H]); start = [use.start[0] * W, use.start[1] * H]
      g.places = places
      if (!g.pos) { g.pos = [...start]; g.to = [...start] } else { g.pos = [g.pos[0] * W / ow, g.pos[1] * H / oh]; g.to = [...g.pos] }
    }
    fit()
    const noise = calm ? [] : Array.from({ length: W < 600 ? 2 : 3 }, (_, i) => {
      const a = 1 + i * 2.1, v = Math.min(W, H) * 0.16
      return { p: [W * (0.35 + 0.2 * i), H * (0.5 + 0.08 * i)], v: [Math.cos(a) * v, Math.sin(a) * v] }
    })
    const watch = new ResizeObserver(fit); watch.observe(el)

    const trace = (path, color, width) => {
      ctx.beginPath(); path.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p))
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke()
    }
    const ball = ([x, y], r, color) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = color; ctx.fill() }

    const tick = (now) => {
      const dt = Math.min(0.04, (now - last) / 1000); last = now
      const top = Math.max(W, H) * 0.36
      const push = [...g.keys].reduce((s, k) => [s[0] + KEYS[k][0], s[1] + KEYS[k][1]], [0, 0])
      if (push[0] || push[1]) {
        const n = Math.hypot(...push), v = Math.max(W, H) * 0.34
        g.pos = [g.pos[0] + push[0] / n * v * dt, g.pos[1] + push[1] / n * v * dt]; g.to = [...g.pos]
      } else {
        const dx = g.to[0] - g.pos[0], dy = g.to[1] - g.pos[1], far = Math.hypot(dx, dy)
        if (far > 0.5) { const go = Math.min(far, Math.min(top, far * 6) * dt); g.pos = [g.pos[0] + dx / far * go, g.pos[1] + dy / far * go] }
      }
      g.pos = [Math.max(10, Math.min(W - 10, g.pos[0])), Math.max(10, Math.min(H - 10, g.pos[1]))]

      places.forEach((p, i) => {
        if (g.near === i || Math.hypot(p[0] - g.pos[0], p[1] - g.pos[1]) >= 38) return
        g.near = i; setShown(i); setBumped(false)
        if (g.lit.has(i)) return
        g.lit.add(i); setLit([...g.lit])
        if (g.lit.size === places.length) g.ended = now
      })
      g.shock = Math.max(0, g.shock - dt)
      for (const n of noise) {
        n.p = [n.p[0] + n.v[0] * dt, n.p[1] + n.v[1] * dt]
        ;[W, H].forEach((m, k) => { if (n.p[k] < 24 || n.p[k] > m - 24) { n.v[k] = Math.abs(n.v[k]) * (n.p[k] < 24 ? 1 : -1) } })
        const dx = g.pos[0] - n.p[0], dy = g.pos[1] - n.p[1], far = Math.hypot(dx, dy) || 1
        if (far < 30 && !g.shock && g.began && !g.ended) {
          g.shock = 1; g.pos = [g.pos[0] + dx / far * 80, g.pos[1] + dy / far * 80]; setBumped(true)
        }
      }

      ctx.clearRect(0, 0, W, H); ctx.lineJoin = ctx.lineCap = 'round'
      for (let x = 24; x < W; x += 44) for (let y = 24; y < H; y += 44) ball([x, y], 1.5, 'rgb(91 192 190/.16)')
      places.forEach((p, i) => {
        const path = route(start, p), on = g.lit.has(i)
        trace(path, on ? 'rgb(91 192 190/.25)' : 'rgb(58 80 107/.55)', on ? 14 : 8)
        trace(path, on ? AQUA : SLATE, on ? 4 : 3)
        if (on && !calm) for (let k = 0; k < 3; k++) ball(along(path, (now / 1700 + k / 3) % 1), 4, '#fff')
      })
      ball(start, 20, AQUA); ball(start, 12, '#0b132b')
      for (const n of noise) {
        ctx.beginPath()
        for (let k = 0; k <= 14; k++) { const a = k / 14 * 6.283, r = (k % 2 ? 11 : 19) + Math.sin(now / 70 + k * 3) * 2.5; ctx[k ? 'lineTo' : 'moveTo'](n.p[0] + Math.cos(a) * r, n.p[1] + Math.sin(a) * r) }
        ctx.strokeStyle = 'rgb(255 255 255/.75)'; ctx.lineWidth = 2; ctx.stroke()
      }
      if (!calm) { g.trail.push([...g.pos]); if (g.trail.length > 22) g.trail.shift(); g.trail.forEach((p, i) => ball(p, 2 + i * 0.35, `rgb(91 192 190/${i / 60})`)) }
      const beat = calm ? 0 : Math.sin(now / 160) * 2
      ball(g.pos, 24 + beat, g.shock ? 'rgb(255 255 255/.35)' : 'rgb(91 192 190/.3)'); ball(g.pos, 11, '#fff')
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); watch.disconnect() }
  }, [round, done])

  useEffect(() => { if (all) next.current?.focus() }, [all, done])

  const begin = () => { game.current.began ??= performance.now() }
  const aim = (e) => {
    const r = board.current.getBoundingClientRect()
    begin(); game.current.to = [e.clientX - r.left, e.clientY - r.top]
  }
  const keyName = (e) => (e.key.length === 1 ? e.key.toLowerCase() : e.key)
  const onKeyDown = (e) => { const k = keyName(e); if (done === null && KEYS[k]) { e.preventDefault(); begin(); game.current.keys.add(k) } }
  const finish = () => setDone(Math.round((game.current.ended - game.current.began) / 1000))
  const again = () => { setLit([]); setShown(null); setBumped(false); setDone(null); setRound(round + 1) }
  const leave = (to) => { box.current.close(to ?? '') }
  const part = intro[shown]

  return (
    <dialog ref={box} className="intro-game" aria-labelledby="game-title" onKeyDown={onKeyDown} onBlur={() => game.current?.keys.clear()}
      onKeyUp={(e) => game.current.keys.delete(keyName(e))} onClose={() => onClose(box.current.returnValue)}>
      <div className="game-bar">
        <p id="game-title"><b>Power up the board</b></p>
        <p className="meter" aria-label={`${lit.length} of ${intro.length} parts lit`}>{intro.map((x, i) => <i key={x.name} className={i < lit.length ? 'on' : ''} />)}</p>
        <button className="skip" onClick={() => leave()}>{done === null ? 'Skip' : 'Close'}</button>
      </div>
      {done === null ? <>
        <div className="board" ref={board} onPointerMove={aim} onPointerDown={aim}>
          <canvas ref={canvas} aria-hidden="true" />
          {intro.map((x, i) => (
            <button key={x.name} className={`part ${lit.includes(i) ? 'on' : ''}`} style={{ left: `${layout.parts[i][0] * 100}%`, top: `${layout.parts[i][1] * 100}%` }}
              onClick={() => { begin(); game.current.to = [...game.current.places[i]] }}>{x.name}</button>
          ))}
        </div>
        <div className="readout" aria-live="polite">
          {part
            ? <div className="fact" key={part.name}><img src={part.photo.src} alt="" /><div><h3>{part.title}</h3><p>{part.text}</p></div></div>
            : <div className="fact"><div><h3>Meet Nathaniel in 30 seconds</h3><p>Guide the spark to all five parts. Move your mouse, drag your finger or use the arrow keys.</p></div></div>}
          {all ? <div className="end"><p className="hint">Touch a part to see it again</p><button ref={next} className="button" onClick={finish}>Finish</button></div> : <p className="hint">{bumped ? 'Static! Keep going.' : part ? `${intro.length - lit.length} to go` : ''}</p>}
        </div>
      </> : (
        <div className="powered">
          <img src={photos.headshot.src} alt={photos.headshot.alt} />
          <p className="label">Board powered in {done} seconds</p>
          <h2>Nice to meet you. I’m Nathaniel.</h2>
          <p className="intro">I learn by building, test what I build, and want all of it to serve other people.</p>
          <div className="links"><button ref={next} className="button" onClick={() => leave('projects')}>See my work</button><a href={resume}>Resume</a><button className="text" onClick={again}>Play again</button></div>
        </div>
      )}
    </dialog>
  )
}
