import { useEffect, useRef, useState } from 'react'
import Ending from './Ending.jsx'
import { HOME, around, hintFor, loopPaths, stops } from './loop.js'

// The flat version of the circuit: follow the wire through five parts, then close the loop.
// Places are fractions of the board, for wide and tall screens.
const WIDE = { start: [0.08, 0.5], parts: [[0.28, 0.2], [0.53, 0.2], [0.79, 0.2], [0.72, 0.8], [0.36, 0.8]], bends: [[[0.08, 0.2]], [], [], [[0.93, 0.2], [0.93, 0.8]], [], [[0.08, 0.8]]] }
const TALL = { start: [0.25, 0.84], parts: [[0.25, 0.6], [0.25, 0.34], [0.75, 0.24], [0.75, 0.48], [0.75, 0.72]], bends: [[], [], [[0.25, 0.1], [0.75, 0.1]], [], [], [[0.75, 0.94], [0.25, 0.94]]] }
const KEYS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] }
const AQUA = '#5bc0be'

export default function Intro({ resume, onClose }) {
  const box = useRef(null), board = useRef(null), canvas = useRef(null), game = useRef(null), next = useRef(null)
  const [tall, setTall] = useState(false)
  const [lit, setLit] = useState([])
  const [shown, setShown] = useState(null)
  const [ahead, setAhead] = useState(false)
  const [done, setDone] = useState(null)
  const [round, setRound] = useState(0)
  const layout = tall ? TALL : WIDE
  const all = lit.length === stops.length

  useEffect(() => { box.current.showModal() }, [])

  useEffect(() => {
    if (done !== null) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = board.current, cv = canvas.current, ctx = cv.getContext('2d')
    const g = game.current = { keys: new Set(), lit: new Set(), trail: [], began: null, ended: null }
    let W, H, places, paths, start, frame, last = performance.now()

    const fit = () => {
      const ow = W, oh = H
      W = el.clientWidth; H = el.clientHeight
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      cv.width = W * ratio; cv.height = H * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const use = H > W ? TALL : WIDE
      setTall(use === TALL)
      places = use.parts.map(([x, y]) => [x * W, y * H]); start = [use.start[0] * W, use.start[1] * H]
      g.places = places
      paths = loopPaths({ start, parts: places, bends: use.bends.map((b) => b.map(([x, y]) => [x * W, y * H])) })
      if (!g.pos) { g.pos = [...start]; g.to = [...start] } else { const move = ([x, y]) => [x * W / ow, y * H / oh]; g.pos = move(g.pos); g.to = move(g.to) }
    }
    fit()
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

      g.off ||= Math.hypot(g.pos[0] - start[0], g.pos[1] - start[1]) > 60
      ;[...places, start].forEach((p, i) => {
        if (g.near === i || (i === HOME && !g.off) || Math.hypot(p[0] - g.pos[0], p[1] - g.pos[1]) >= 38) return
        if (i > g.lit.size) { if (i < HOME) setAhead(true); return }
        g.near = i; setShown(i); setAhead(false)
        if (g.lit.has(i)) return
        g.lit.add(i); setLit([...g.lit])
        if (g.lit.size === stops.length) g.ended = now
      })
      ctx.clearRect(0, 0, W, H); ctx.lineJoin = ctx.lineCap = 'round'
      for (let x = 24; x < W; x += 44) for (let y = 24; y < H; y += 44) ball([x, y], 1.5, 'rgb(91 192 190/.16)')
      paths.forEach((path, i) => { const on = g.lit.has(i); const live = g.lit.has(HOME); trace(path, live ? 'rgb(91 192 190/.25)' : 'rgb(58 80 107/.55)', live ? 14 : 8); trace(path, live ? AQUA : on ? '#fff' : '#7d93b5', on ? 4 : 3) })
      if (!calm && g.lit.has(HOME)) for (let k = 0; k < 18; k++) ball(around(paths, now / 12000 + k / 18)[1], 4, '#fff')
      ball(start, 20, AQUA); ball(start, 12, '#0b132b')
      if (!calm) { g.trail.push([...g.pos]); if (g.trail.length > 22) g.trail.shift(); g.trail.forEach((p, i) => ball(p, 2 + i * 0.35, `rgb(91 192 190/${i / 60})`)) }
      const beat = calm ? 0 : Math.sin(now / 160) * 2
      ball(g.pos, 24 + beat, 'rgb(91 192 190/.3)'); ball(g.pos, 11, '#fff')
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); watch.disconnect() }
  }, [round, done])

  useEffect(() => { if (all) next.current?.focus() }, [all, done])

  const begin = () => { game.current.began ??= performance.now() }
  const aim = (e) => {
    // The browser also reports a "move" when the page shifts under a mouse that is resting.
    if (e.type === 'pointermove' && e.pointerType === 'mouse' && !e.movementX && !e.movementY) return
    const r = board.current.getBoundingClientRect()
    begin(); game.current.to = [e.clientX - r.left, e.clientY - r.top]
  }
  const keyName = (e) => (e.key.length === 1 ? e.key.toLowerCase() : e.key)
  const onKeyDown = (e) => { const k = keyName(e); if (done === null && KEYS[k]) { e.preventDefault(); begin(); game.current.keys.add(k) } }
  const finish = () => setDone(Math.round((game.current.ended - game.current.began) / 1000))
  const again = () => { setLit([]); setShown(null); setAhead(false); setDone(null); setRound(round + 1) }
  const leave = (to) => { box.current.close(to ?? '') }
  const part = stops[shown], parts = stops.slice(0, HOME)

  return (
    <dialog ref={box} className="intro-game" aria-labelledby="game-title" onKeyDown={onKeyDown} onBlur={() => game.current?.keys.clear()}
      onKeyUp={(e) => game.current.keys.delete(keyName(e))} onClose={() => onClose(box.current.returnValue)}>
      <div className="game-bar">
        <p id="game-title"><b>Complete the loop</b></p>
        <p className="meter" aria-label={`${lit.length} of ${stops.length} steps done`}>{stops.map((x, i) => <i key={x.name} className={i < lit.length ? 'on' : ''} />)}</p>
        <button className="skip" onClick={() => leave()}>{done === null ? 'Skip' : 'Close'}</button>
      </div>
      {done === null ? <>
        <div className="board" ref={board} onPointerMove={aim} onPointerDown={aim}>
          <canvas ref={canvas} aria-hidden="true" />
          {parts.map((x, i) => (
            <button key={x.name} className={`part ${lit.includes(i) ? 'on' : ''} ${all ? 'live' : ''}`} style={{ left: `${layout.parts[i][0] * 100}%`, top: `${layout.parts[i][1] * 100}%` }}
              onClick={() => { begin(); game.current.to = [...game.current.places[i]] }}>{x.name}<small>{x.kind}</small></button>
          ))}
          <button className="home" aria-label="Battery: close the loop" style={{ left: `${layout.start[0] * 100}%`, top: `${layout.start[1] * 100}%` }} onClick={(e) => { begin(); const r = board.current.getBoundingClientRect(), b = e.currentTarget.getBoundingClientRect(); game.current.to = [b.x + b.width / 2 - r.x, b.y + b.height / 2 - r.y] }} />
        </div>
        <div className="readout" aria-live="polite">
          {part
            ? <div className="fact" key={part.name}><img src={part.photo.src} alt="" /><div><h3>{part.title}</h3><p>{part.text}</p><p className="logic">{part.logic}</p></div></div>
            : <div className="fact"><div><h3>Meet Nathaniel in 30 seconds</h3><p>Follow the wire from part to part and complete the loop. Move your mouse, drag your finger or use the arrow keys.</p></div></div>}
          {all ? <div className="end"><p className="hint">Touch a part to see it again</p><button ref={next} className="button" onClick={finish}>Finish</button></div> : <p className="hint">{part ? hintFor(lit.length) : ahead ? hintFor(lit.length) : ''}</p>}
        </div>
      </> : (
        <Ending label={`Loop completed in ${done} seconds`} resume={resume} first={next} onWork={() => leave('about')} onAgain={again} />
      )}
    </dialog>
  )
}
