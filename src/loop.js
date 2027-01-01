import { intro, photos } from './content.js'

// The circuit both intros share: battery, inductor, capacitor, AND gate chip, resistor, LED, switch, and back to the battery.
// The inductor and capacitor steady the supply, the chip drives the LED through the resistor, and nothing has power until the switch closes.
export const stops = [...intro, { name: 'Home', photo: photos.headshot, title: 'The loop is complete', text: 'Learning, building, testing, leading and serving. Together, they make me who I am.', logic: 'Closed circuit: current flows only when every piece connects.' }]
export const HOME = intro.length

// One path per stop. bends[i] holds the corners on the way to stop i, and the last path returns to the start.
export const loopPaths = ({ start, parts, bends }) => [...parts, start].map((to, i) => [i ? parts[i - 1] : start, ...bends[i], to])
const size = (path) => path.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0)
export function along(path, f) {
  let left = f * size(path)
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (left <= d) { const k = d ? left / d : 0; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] }
    left -= d
  }
  return path.at(-1)
}
// A point on the whole loop, and which path it is on, so the current moves at one steady speed.
export function around(paths, f) {
  const sizes = paths.map(size); let left = (f % 1) * sizes.reduce((a, b) => a + b, 0), i = 0
  while (i < paths.length - 1 && left > sizes[i]) left -= sizes[i++]
  return [i, along(paths[i], sizes[i] ? left / sizes[i] : 0)]
}
export const hintFor = (count) => (count >= stops.length ? '' : count === HOME ? 'Now bring the spark home to close the loop.' : `Follow the wire. ${stops[count].name} is next.`)
