import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { CuboidCollider, Physics, RigidBody } from '@react-three/rapier'
import { Line2 } from 'three/examples/jsm/lines/Line2.js'
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import Ending from './Ending.jsx'
import makeSound from './sound.js'
import { intro } from './content.js'

// The playable story: piano, then cello, then circuits, in one continuous 3D scene.
// The same lines stay on screen the whole time. They are the piano lanes, then the cello strings, then the
// circuit traces. That idea comes from the "line carry" recipe in Video ShotCraft, and the physics is React Three Rapier.

// "Ode to Joy" (Beethoven), sung in church as "Joyful, Joyful, We Adore Thee".
const PIANO = [64, 64, 65, 67, 67, 65, 64, 62, 60, 60, 62, 64, 64, 62, 62]
const CELLO = [52, 52, 53, 55, 55, 53, 52, 50, 48, 48, 50, 52, 50, 48, 48]
const LANE = { 60: 0, 62: 1, 64: 2, 65: 3, 67: 3 }
const STEP = 1.75, HIT = 1.7, STROKE = 1.5, POINTS = 40
const C = { ink: '#0b132b', navy: '#1c2541', slate: '#3a506b', aqua: '#5bc0be', white: '#ffffff' }
const WIDE = { size: [14.4, 7.6], start: [-6.1, 0], parts: [[-3, -2.1], [-1.5, 2.2], [1.2, -0.8], [3.6, 2.3], [5.5, -2.1]] }
const TALL = { size: [6.8, 11], start: [0, 4.7], parts: [[-2, 2.5], [2, 1.1], [-1.8, -0.6], [1.9, -2.3], [-1.3, -4.3]] }
const MOVE = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
const smooth = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const mix = (a, b, t) => a + (b - a) * t
const clamp = (x, a, b) => Math.max(a, Math.min(b, x))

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
    if (left <= size[i]) { const k = size[i] ? left / size[i] : 0; return [mix(path[i][0], path[i + 1][0], k), mix(path[i][1], path[i + 1][1], k)] }
    left -= size[i]
  }
  return path.at(-1)
}

// A word printed on a clear square, for keys and chips.
function useWord(text, color, size = 120) {
  return useMemo(() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256
    const g = c.getContext('2d'); g.fillStyle = color; g.font = `650 ${size}px "Inter Variable",Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 132)
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
    return t
  }, [text, color, size])
}

// ---------- The camera and the lines that carry from scene to scene ----------
const VIEWS = [
  { look: [0, 0, 2.1], from: [0, 0.82, 0.57], need: [2.45, 4.3] },
  { look: [0, 0, 0.5], from: [0, 0.88, 0.48], need: [3, 3.7] },
  { look: [0, 0, 0], from: [0, 0.95, 0.32], need: null },
]
function Director({ g, layout }) {
  const { camera, size } = useThree()
  const look = useRef(new THREE.Vector3(0, 0, 2.1))
  useFrame((state, step) => {
    const s = g.current, dt = Math.min(step, 0.04), tan = Math.tan((camera.fov / 2) * Math.PI / 180), ratio = size.width / size.height
    s.t = Math.min(1, s.t + dt / 1.9)
    const view = (n) => {
      const v = VIEWS[n], need = v.need ?? [layout.size[0] / 2 + 0.3, layout.size[1] / 2 + 0.3]
      const far = Math.max(need[0] / (tan * ratio), need[1] / tan), d = new THREE.Vector3(...v.from).normalize()
      return [new THREE.Vector3(...v.look), d.multiplyScalar(far).add(new THREE.Vector3(...v.look))]
    }
    const a = view(s.from), b = view(s.act), t = smooth(s.t)
    look.current.copy(a[0]).lerp(b[0], t)
    camera.position.copy(a[1]).lerp(b[1], t)
    // A low swing through the middle of each move, and a slow drift at rest.
    camera.position.y += Math.sin(t * Math.PI) * 1.4
    camera.position.x += Math.sin(state.clock.elapsedTime * 0.35) * 0.14
    camera.lookAt(look.current)
  }, -2)
  return null
}

function Lines({ g, layout, lit }) {
  const paths = useMemo(() => layout.parts.map((p) => route(layout.start, p)), [layout])
  const lines = useMemo(() => paths.map(() => {
    const geo = new LineGeometry(); geo.setPositions(new Float32Array(POINTS * 3))
    const line = new Line2(geo, new LineMaterial({ color: C.slate, linewidth: 0.05, worldUnits: true })); line.frustumCulled = false
    return line
  }), []) // eslint-disable-line
  const dots = useRef([])
  const hue = useMemo(() => [new THREE.Color(C.slate), new THREE.Color('#e9edf5'), new THREE.Color('#5a7396'), new THREE.Color(C.aqua)], [])
  const place = (act, i, f, now) => {
    const s = g.current, k = Math.min(i, 3)
    if (act === 0) return [k - 1.5, 0.02, 2.6 - f * 30]
    if (act === 1) return [(k - 1.5) * 0.26 + (s.string === k ? Math.sin(now * 90) * s.loud * 0.06 * Math.sin(f * Math.PI) : 0), 0.5, 3.3 - f * 11]
    const [x, z] = along(paths[i], f); return [x, 0.06, z]
  }
  useFrame(({ clock }) => {
    const s = g.current, t = smooth(s.t), now = clock.elapsedTime, xyz = new Float32Array(POINTS * 3)
    lines.forEach((line, i) => {
      for (let n = 0; n < POINTS; n++) {
        const f = n / (POINTS - 1), a = place(s.from, i, f, now), b = place(s.act, i, f, now)
        for (let c = 0; c < 3; c++) xyz[n * 3 + c] = mix(a[c], b[c], t)
      }
      line.geometry.setPositions(xyz)
      line.material.color.copy(hue[s.from]).lerp(hue[s.act], t)
      if (lit.includes(i)) line.material.color.copy(hue[3])
      const wide = [0.05, 0.05 - Math.min(i, 3) * 0.008, 0.1]
      line.material.linewidth = mix(wide[s.from], wide[s.act], t) + (lit.includes(i) ? 0.03 : 0)
      for (let k = 0; k < 3; k++) {
        const dot = dots.current[i * 3 + k]; dot.visible = lit.includes(i)
        if (dot.visible) { const [x, z] = along(paths[i], (now / 1.8 + k / 3) % 1); dot.position.set(x, 0.14, z) }
      }
    })
  })
  return <>
    {lines.map((l, i) => <primitive key={i} object={l} />)}
    {Array.from({ length: 15 }, (_, i) => <mesh key={i} ref={(m) => { dots.current[i] = m }} visible={false}><sphereGeometry args={[0.09, 12, 12]} /><meshBasicMaterial color="#fff" /></mesh>)}
  </>
}

// Slides a group in when its scene starts and away when it ends.
function Set({ g, act, away, children }) {
  const el = useRef(null)
  useFrame(() => {
    const s = g.current, t = smooth(s.t)
    const here = s.act === act ? (s.from === act ? 1 : smooth(clamp(s.t * 1.5 - 0.5, 0, 1))) : s.from === act ? 1 - smooth(clamp(s.t * 1.7, 0, 1)) : 0
    el.current.visible = here > 0.001
    el.current.position.set(away[0] * (1 - here), away[1] * (1 - here), away[2] * (1 - here)); void t
  })
  return <group ref={el} visible={false}>{children}</group>
}

// ---------- Piano ----------
const WHITE = Array.from({ length: 22 }, (_, i) => i - 9)
function Key({ g, n }) {
  const el = useRef(null), mat = useRef(null), word = useWord(String(n + 1), '#5b6785', 110)
  const live = n >= 0 && n < 4
  useFrame((_, dt) => {
    const s = g.current, down = live && s.pressed[n] > 0
    if (live) s.pressed[n] = Math.max(0, s.pressed[n] - dt)
    el.current.rotation.x = mix(el.current.rotation.x, down ? 0.09 : 0, Math.min(1, dt * 22))
    const next = live && s.act === 0 && LANE[PIANO[s.note]] === n
    mat.current.color.lerp(KEY[s.wrong === n && down ? 2 : next ? 1 : 0], Math.min(1, dt * 12))
  })
  return (
    <group position={[n - 1.5, -0.2, 2.75]} ref={el}>
      <mesh position={[0, 0, 1.5]} castShadow receiveShadow><boxGeometry args={[0.95, 0.34, 3]} /><meshStandardMaterial ref={mat} color="#f7f8fb" roughness={0.25} /></mesh>
      {live && <mesh position={[0, 0.18, 1.5]} rotation-x={-Math.PI / 2}><planeGeometry args={[1, 0.5]} /><meshBasicMaterial map={word} transparent /></mesh>}
    </group>
  )
}
const KEY = [new THREE.Color('#f7f8fb'), new THREE.Color('#8fdedb'), new THREE.Color('#9aa3b8')]
function Piano({ g }) {
  const tiles = useRef(null), each = useRef([])
  useFrame((_, dt) => {
    const s = g.current
    s.scroll = mix(s.scroll, s.note * STEP, 1 - Math.exp(-dt * 13))
    tiles.current.position.z = s.scroll
    each.current.forEach((m, i) => {
      m.visible = i >= s.note
      m.material.color.set(i === s.note ? C.aqua : '#4d6a92'); m.material.emissive.set(i === s.note ? '#1d6f6d' : '#000')
      m.position.y = 0.12 + (i === s.note ? Math.sin(performance.now() / 180) * 0.03 : 0)
    })
  })
  return (
    <Set g={g} act={0} away={[0, -5, 7]}>
      {WHITE.map((n) => <Key key={n} g={g} n={n} />)}
      {WHITE.filter((n) => ![2, 6].includes(((n % 7) + 7) % 7)).map((n) => <mesh key={n} position={[n - 1, 0.1, 3.3]} castShadow><boxGeometry args={[0.52, 0.42, 1.2]} /><meshStandardMaterial color="#10151f" roughness={0.3} /></mesh>)}
      <mesh position={[1, -0.05, 2.62]}><boxGeometry args={[22, 0.3, 0.12]} /><meshStandardMaterial color={C.aqua} /></mesh>
      <mesh position={[0, -0.06, -12]} receiveShadow><boxGeometry args={[4.3, 0.06, 29]} /><meshStandardMaterial color={C.navy} roughness={0.7} /></mesh>
      <group ref={tiles}>{PIANO.map((m, i) => <mesh key={i} ref={(x) => { each.current[i] = x }} position={[LANE[m] - 1.5, 0.12, HIT - i * STEP]} castShadow><boxGeometry args={[0.88, 0.2, 1.55]} /><meshStandardMaterial color="#4d6a92" roughness={0.35} /></mesh>)}</group>
    </Set>
  )
}
// Each tile breaks into pieces that fall and bounce.
function Shards({ bursts }) {
  return bursts.map((b) => <group key={b.id}>{Array.from({ length: 8 }, (_, i) => {
    const a = (i * 2.4 + b.id) % 6.28, x = b.x + ((i % 2) - 0.5) * 0.42, z = HIT + (Math.floor(i / 2) - 1.5) * 0.36
    return (
      <RigidBody key={i} position={[x, 0.4, z]} linearVelocity={[Math.cos(a) * 2.2, 4 + (i % 3) * 1.1, Math.sin(a) * 1.4 - 1.2]} angularVelocity={[a * 2, 3 - a, a]} restitution={0.5} colliders="cuboid">
        <mesh castShadow><boxGeometry args={[0.34, 0.18, 0.3]} /><meshStandardMaterial color={i % 3 ? C.aqua : C.white} emissive={i % 3 ? '#1d6f6d' : '#000'} roughness={0.3} /></mesh>
      </RigidBody>
    )
  })}</group>)
}

// ---------- Cello ----------
function Cello({ g }) {
  const bow = useRef(null)
  const body = useMemo(() => {
    const right = [[0, -3.2, 1.2, -3.2, 1.95, -2.7, 1.9, -1.7], [1.86, -1, 1.5, -0.75, 1.62, -0.45], [1, -0.4, 0.95, 0.6, 1.42, 0.85], [1.3, 1, 1.62, 1.3, 1.55, 1.95], [1.5, 2.7, 0.8, 2.75, 0.3, 3]]
    const s = new THREE.Shape(); s.moveTo(0, -3.2)
    s.bezierCurveTo(...right[0].slice(2)); right.slice(1).forEach((c) => s.bezierCurveTo(...c)); s.lineTo(-0.3, 3)
    const ends = [[1.9, -1.7], [1.62, -0.45], [1.42, 0.85], [1.55, 1.95]]
    for (let i = 4; i > 0; i--) { const c = right[i], e = ends[i - 1]; s.bezierCurveTo(-c[2], c[3], -c[0], c[1], -e[0], e[1]) }
    s.bezierCurveTo(-1.95, -2.7, -1.2, -3.2, 0, -3.2)
    return new THREE.ExtrudeGeometry(s, { depth: 0.34, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 4, curveSegments: 28 })
  }, [])
  const hole = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.13, 0, -0.62], [0.02, 0, -0.68], [-0.02, 0, -0.5], [0.06, 0, 0], [0.14, 0, 0.5], [0.1, 0, 0.68], [-0.01, 0, 0.62]].map((p) => new THREE.Vector3(...p))), 40, 0.038, 8), [])
  useFrame((_, dt) => {
    const s = g.current
    if (s.act === 1) {
      const push = (s.keys.has('ArrowRight') ? 1 : 0) - (s.keys.has('ArrowLeft') ? 1 : 0)
      if (push) s.aimBow = clamp(s.aimBow + push * 8 * dt, -2.3, 2.3)
      const was = s.bow; s.bow = mix(s.bow, s.aimBow, 1 - Math.exp(-dt * 12))
      const went = Math.abs(s.bow - was), ready = s.t > 0.85 && s.bowed < CELLO.length * STROKE
      s.loud = mix(s.loud, ready ? clamp(went / dt / 5, 0, 1) : 0, 1 - Math.exp(-dt * 10))
      if (ready) { s.bowed += went; s.onBow(Math.floor(s.bowed / STROKE)) }
      const midi = CELLO[clamp(Math.floor(s.bowed / STROKE), 0, CELLO.length - 1)]
      s.string = midi > 53 ? 3 : midi > 51 ? 2 : midi > 49 ? 1 : 0
      s.sound.bow(midi, s.loud)
    } else s.loud = 0
    bow.current.position.x = s.bow; bow.current.rotation.y = s.bow * 0.02
  })
  return (
    <Set g={g} act={1} away={[0, -9, 2]}>
      <mesh geometry={body} rotation-x={-Math.PI / 2} position={[0, -0.42, 0.4]} castShadow receiveShadow><meshStandardMaterial color="#9a4f24" roughness={0.28} metalness={0.05} /></mesh>
      {[1, -1].map((m) => <mesh key={m} geometry={hole} position={[m * 0.82, 0.04, 0.85]} scale={[m, 0.4, 1]}><meshBasicMaterial color="#1a0d06" /></mesh>)}
      <mesh position={[0, 0.27, 0.95]} castShadow><boxGeometry args={[1.05, 0.42, 0.1]} /><meshStandardMaterial color="#e2b77d" /></mesh>
      <mesh position={[0, 0.24, -5.2]} castShadow><boxGeometry args={[0.98, 0.2, 9]} /><meshStandardMaterial color="#14161f" roughness={0.3} /></mesh>
      <mesh position={[0, 0.3, 2.7]} castShadow><boxGeometry args={[0.95, 0.16, 1.5]} /><meshStandardMaterial color="#14161f" roughness={0.3} /></mesh>
      <group ref={bow} position={[0, 0.66, 0.1]}>
        <mesh rotation-z={Math.PI / 2} position={[0, 0.2, 0]} castShadow><cylinderGeometry args={[0.055, 0.075, 7.4, 12]} /><meshStandardMaterial color="#6d3217" roughness={0.3} /></mesh>
        <mesh><boxGeometry args={[7, 0.03, 0.15]} /><meshStandardMaterial color="#fdfaf0" /></mesh>
        <mesh position={[3.3, 0.1, 0]}><boxGeometry args={[0.45, 0.24, 0.18]} /><meshStandardMaterial color="#14161f" /></mesh>
      </group>
    </Set>
  )
}

// ---------- Circuit ----------
function Chip({ at, name, on, drop }) {
  const light = useWord(name, '#ffffff', 124), dark = useWord(name, C.ink, 124)
  return (
    <RigidBody position={[at[0], 5 + drop * 1.7, at[1]]} rotation={[0.3, 0, drop % 2 ? 0.28 : -0.28]} enabledTranslations={[false, true, false]} enabledRotations={[true, false, true]} restitution={0.45} angularDamping={1.5}>
      <mesh castShadow><boxGeometry args={[1.8, 0.4, 1]} /><meshStandardMaterial color={on ? C.aqua : '#31456a'} emissive={on ? '#1f7876' : '#000'} roughness={0.35} /></mesh>
      <mesh position={[0, 0.205, 0]} rotation-x={-Math.PI / 2}><planeGeometry args={[1.8, 0.9]} /><meshBasicMaterial map={on ? dark : light} transparent /></mesh>
      {[-1, 1].flatMap((side) => [-0.6, -0.2, 0.2, 0.6].map((x) => <mesh key={`${side}${x}`} position={[x, -0.13, side * 0.58]}><boxGeometry args={[0.16, 0.1, 0.2]} /><meshStandardMaterial color="#cfd7e6" metalness={0.7} roughness={0.3} /></mesh>))}
    </RigidBody>
  )
}
function Circuit({ g, layout, lit, active }) {
  const spark = useRef(null), halo = useRef(null), noise = useRef([]), lamp = useRef(null), [W, H] = layout.size, holes = useRef(null)
  const [land, setLand] = useState(false)
  useEffect(() => { if (!active) return setLand(false); const t = setTimeout(() => setLand(true), 1500); return () => clearTimeout(t) }, [active])
  const spots = useMemo(() => { const a = []; for (let x = -W / 2 + 0.5; x < W / 2; x += 0.8) for (let z = -H / 2 + 0.5; z < H / 2; z += 0.8) a.push([x, z]); return a }, [W, H])
  useEffect(() => { const m = new THREE.Matrix4(); spots.forEach(([x, z], i) => holes.current.setMatrixAt(i, m.makeTranslation(x, 0.012, z))); holes.current.instanceMatrix.needsUpdate = true }, [spots])
  useEffect(() => {
    const s = g.current; s.pos = [...layout.start]; s.to = [...layout.start]
    s.static = [0, 1, 2].slice(0, W < 8 ? 2 : 3).map((i) => ({ p: [(i - 1) * W * 0.24, (i % 2 ? 1 : -1) * H * 0.12], v: [Math.cos(1 + i * 2.1) * 1.5, Math.sin(1 + i * 2.1) * 1.5] }))
  }, [layout, g, W, H])
  useFrame(({ clock }, step) => {
    const s = g.current, dt = Math.min(step, 0.04), now = clock.elapsedTime, ready = s.act === 2 && land
    const grow = mix(spark.current.scale.x, s.act === 2 && s.t > 0.7 ? 1 : 0.001, Math.min(1, dt * 6)); spark.current.scale.setScalar(grow)
    if (ready) {
      const push = [...s.keys].reduce((a, k) => (MOVE[k] ? [a[0] + MOVE[k][0], a[1] + MOVE[k][1]] : a), [0, 0]), v = Math.max(W, H) * 0.36 * dt
      if (push[0] || push[1]) { const n = Math.hypot(...push); s.pos = [s.pos[0] + push[0] / n * v, s.pos[1] + push[1] / n * v]; s.to = [...s.pos] }
      else { const dx = s.to[0] - s.pos[0], dz = s.to[1] - s.pos[1], far = Math.hypot(dx, dz); if (far > 0.01) { const go = Math.min(far, Math.min(v, far * 6 * dt)); s.pos = [s.pos[0] + dx / far * go, s.pos[1] + dz / far * go] } }
      s.pos = [clamp(s.pos[0], -W / 2 + 0.2, W / 2 - 0.2), clamp(s.pos[1], -H / 2 + 0.2, H / 2 - 0.2)]
      layout.parts.forEach((p, i) => { if (s.near !== i && Math.abs(p[0] - s.pos[0]) < 0.95 && Math.abs(p[1] - s.pos[1]) < 0.65) { s.near = i; s.onPart(i) } })
      s.shock = Math.max(0, s.shock - dt)
    }
    s.static.forEach((n, i) => {
      const m = noise.current[i]; if (!m) return
      if (ready) {
        n.p = [n.p[0] + n.v[0] * dt, n.p[1] + n.v[1] * dt]
        ;[W, H].forEach((d, k) => { if (Math.abs(n.p[k]) > d / 2 - 0.5) n.v[k] = -Math.sign(n.p[k]) * Math.abs(n.v[k]) })
        const dx = s.pos[0] - n.p[0], dz = s.pos[1] - n.p[1], far = Math.hypot(dx, dz) || 1
        if (far < 0.6 && !s.shock && !s.done) { s.shock = 1; s.pos = [s.pos[0] + dx / far * 1.3, s.pos[1] + dz / far * 1.3]; s.onShock() }
      }
      m.position.set(n.p[0], 0.75, n.p[1]); m.rotation.set(now * 2 + i, now * 2.6, 0); m.scale.setScalar(ready && !s.done ? 1 + Math.sin(now * 22 + i) * 0.1 : 0.001)
    })
    spark.current.position.set(s.pos[0], 0.75, s.pos[1]); lamp.current.position.set(s.pos[0], 1.6, s.pos[1]); lamp.current.intensity = grow * 14
    halo.current.scale.setScalar(1 + Math.sin(now * 6) * 0.1 + s.shock * 0.6)
  })
  return <>
    <Set g={g} act={2} away={[0, -10, 0]}>
      <mesh position={[0, -0.16, 0]} receiveShadow><boxGeometry args={[W, 0.3, H]} /><meshStandardMaterial color={C.navy} roughness={0.55} /></mesh>
      <instancedMesh ref={holes} key={spots.length} args={[null, null, spots.length]} frustumCulled={false}><cylinderGeometry args={[0.035, 0.035, 0.01, 8]} /><meshBasicMaterial color="#3f6d83" /></instancedMesh>
      <mesh position={[layout.start[0], 0.05, layout.start[1]]}><cylinderGeometry args={[0.42, 0.42, 0.12, 32]} /><meshStandardMaterial color={C.aqua} emissive="#1f7876" /></mesh>
      {[0, 1, 2].map((i) => <mesh key={i} ref={(m) => { noise.current[i] = m }} scale={0.001}><icosahedronGeometry args={[0.34, 0]} /><meshBasicMaterial color="#fff" wireframe /></mesh>)}
    </Set>
    <group ref={spark} scale={0.001}><mesh><sphereGeometry args={[0.2, 24, 24]} /><meshBasicMaterial color="#fff" /></mesh><mesh ref={halo}><sphereGeometry args={[0.38, 24, 24]} /><meshBasicMaterial color={C.aqua} transparent opacity={0.35} depthWrite={false} /></mesh></group>
    <pointLight ref={lamp} color={C.aqua} intensity={0} distance={6} />
    {land && <><RigidBody type="fixed" colliders={false}><CuboidCollider args={[W, 0.5, H]} position={[0, -0.5, 0]} /></RigidBody>{layout.parts.map((p, i) => <Chip key={`${W}${i}`} at={p} name={intro[i].name} on={lit.includes(i)} drop={i} />)}</>}
  </>
}

function Scene({ g, act, lit, bursts, onTap, onReady }) {
  const { size } = useThree(), layout = size.height > size.width ? TALL : WIDE
  useEffect(() => { onReady() }, []) // eslint-disable-line
  const aim = (e) => { const s = g.current; if (s.act === 1) s.aimBow = clamp(e.point.x * 1.15, -2.3, 2.3); if (s.act === 2) s.to = [e.point.x, e.point.z] }
  return <>
    <color attach="background" args={['#2c4163']} /><fog attach="fog" args={['#2c4163', 17, 36]} />
    <ambientLight intensity={1.1} /><directionalLight position={[-5, 11, 5]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-9} />
    <Director g={g} layout={layout} />
    <mesh rotation-x={-Math.PI / 2} position={[0, 0.2, 0]} onPointerMove={aim} onPointerDown={(e) => { aim(e); if (g.current.act === 0) onTap(Math.round(e.point.x + 1.5)) }}><planeGeometry args={[60, 60]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>
    <Lines g={g} layout={layout} lit={lit} />
    <Piano g={g} /><Shards bursts={bursts} /><Cello g={g} /><Circuit g={g} layout={layout} lit={lit} active={act === 2} />
  </>
}

const SCENES = [
  { name: 'Piano', title: 'It started at the piano', text: 'I grew up playing in front of my church. Tap the glowing key, or press 1 to 4.', after: 'Wrong notes taught me to listen, adjust and try again.' },
  { name: 'Cello', title: 'Then came the cello', text: 'I played through most of middle school and into high school. Slide side to side to bow.', after: 'Practice turned mistakes into music.' },
  { name: 'Circuits', title: 'Now I build circuits', text: 'At Howard, I study electrical engineering. Guide the spark to all five parts.' },
]

export default function Story({ resume, onClose }) {
  const box = useRef(null), next = useRef(null), g = useRef(null), timer = useRef(null)
  const [act, setAct] = useState(0), [note, setNote] = useState(0), [stroke, setStroke] = useState(0)
  const [bursts, setBursts] = useState([]), [lit, setLit] = useState([]), [shown, setShown] = useState(null)
  const [say, setSay] = useState(''), [quiet, setQuiet] = useState(false), [done, setDone] = useState(false), [ready, setReady] = useState(false), [leaving, setLeaving] = useState(false)
  const fresh = () => ({ act: 0, from: 0, t: 1, note: 0, scroll: -7, pressed: [0, 0, 0, 0], wrong: null, keys: new window.Set(), bow: -2, aimBow: -2, bowed: 0, loud: 0, string: 0, pos: [0, 0], to: [0, 0], static: [], shock: 0, near: null, done: false })
  if (!g.current) g.current = fresh()
  const s = g.current

  useEffect(() => { const sound = g.current.sound = makeSound(); box.current.showModal(); return () => { clearTimeout(timer.current); sound.stop() } }, [])

  const go = (to) => {
    clearTimeout(timer.current); timer.current = null
    if (s.act === 1) s.sound.bow(CELLO.at(-1), 0)
    s.from = s.act; s.act = to; s.t = 0; s.near = null; s.keys.clear(); setSay(''); setAct(to)
  }
  const later = (to) => { if (!timer.current) timer.current = setTimeout(() => go(to), 2000) }
  const tap = (lane) => {
    if (s.act !== 0 || s.note >= PIANO.length || lane < 0 || lane > 3) return
    s.pressed[lane] = 0.16
    if (lane !== LANE[PIANO[s.note]]) { s.wrong = lane; s.sound.wrong(); return setSay('Not quite. Try again.') }
    s.wrong = null; s.sound.piano(PIANO[s.note])
    const id = s.burst = (s.burst ?? 0) + 1
    setBursts((b) => [...b.slice(-7), { id, x: lane - 1.5 }]); setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 2200)
    s.note++; setNote(s.note); setSay('')
    if (s.note === PIANO.length) later(1)
  }
  s.onBow = (n) => { if (n !== s.heard) { s.heard = n; setStroke(Math.min(n, CELLO.length)); if (n >= CELLO.length) later(2) } }
  s.onShock = () => setSay('Static! Keep going.')
  s.onPart = (i) => { setShown(i); setSay(''); setLit((l) => { if (l.includes(i)) return l; s.sound.chime(l.length); const all = [...l, i]; s.done = all.length === intro.length; return all }) }

  const all = lit.length === intro.length, last = act === 2
  useEffect(() => { if (all) next.current?.focus({ preventScroll: true }) }, [all, done])
  const again = () => { const sound = s.sound; g.current = { ...fresh(), sound }; setAct(0); setNote(0); setStroke(0); setLit([]); setShown(null); setSay(''); setDone(false) }
  const leave = (to) => { setLeaving(true); setTimeout(() => box.current?.close(to ?? ''), 650) }
  const onKeyDown = (e) => {
    if (done) return
    if (act === 0 && '1234'.includes(e.key) && !e.repeat) tap(Number(e.key) - 1)
    if (act > 0 && MOVE[e.key]) { e.preventDefault(); s.keys.add(e.key) }
  }
  const fact = last && shown !== null ? intro[shown] : null, scene = SCENES[act]
  const part = [note / PIANO.length, stroke / CELLO.length, lit.length / intro.length]
  const over = (act === 0 && note === PIANO.length) || (act === 1 && stroke >= CELLO.length)

  return (
    <dialog ref={box} className={`intro-game story ${leaving ? 'leaving' : ''}`} aria-labelledby="game-title" data-lane={act === 0 ? LANE[PIANO[note]] : undefined} onKeyDown={onKeyDown} onKeyUp={(e) => s.keys.delete(e.key)} onBlur={() => s.keys.clear()}
      onCancel={(e) => { e.preventDefault(); leave() }} onClose={() => onClose(box.current.returnValue)}>
      <div className="stage" aria-hidden="true">
        <Canvas shadows dpr={[1, 1.75]} camera={{ fov: 42, position: [0, 5, 7] }}><Suspense fallback={null}><Physics gravity={[0, -14, 0]}><Scene g={g} act={act} lit={lit} bursts={bursts} onTap={tap} onReady={() => setReady(true)} /></Physics></Suspense></Canvas>
        {!ready && <p className="tuning">Tuning up…</p>}
      </div>
      <div className="game-bar">
        <h2 id="game-title" className="acts">{SCENES.map((x, i) => <span key={x.name} className={i === act ? 'now' : ''}><em>{x.name}</em><i style={{ '--f': i < act || done ? 1 : i === act ? part[i] : 0 }} /></span>)}</h2>
        <button className="quiet" aria-pressed={quiet} onClick={() => { s.sound.mute(!quiet); setQuiet(!quiet) }}>{quiet ? 'Sound off' : 'Sound on'}</button>
        <button className="quiet" onClick={() => leave()}>Close</button>
      </div>
      {done
        ? <Ending label="Piano, cello, then circuits" resume={resume} first={next} onWork={() => leave('about')} onAgain={again} />
        : <div className="readout">
            <div className="fact" key={fact ? fact.name : `${act}${over}`} aria-live="polite">
              {fact && <img src={fact.photo.src} alt="" />}
              <div><h3>{fact ? fact.title : scene.title}</h3><p>{fact ? fact.text : over ? scene.after : scene.text}</p></div>
            </div>
            <div className="end"><p className="hint" aria-live="polite">{say}</p>
              {all ? <button ref={next} className="button" onClick={() => setDone(true)}>Finish</button>
                : !last && !over && <button className="quiet" onClick={() => go(act + 1)}>Skip to {SCENES[act + 1].name.toLowerCase()}</button>}
            </div>
          </div>}
    </dialog>
  )
}
