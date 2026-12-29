import { useState } from 'react'

const WIDTH = 1000, PULSES = 26, MID = 100, HEIGHT = 80
const triangle = (x) => { const t = (x * PULSES / WIDTH) % 1; return t < 0.5 ? 4 * t - 1 : 3 - 4 * t }

function waves(volume) {
  let audio = '', tri = '', pulses = '', was = null
  for (let x = 0; x <= WIDTH; x++) {
    const a = volume * Math.sin(2 * Math.PI * x / WIDTH), t = triangle(x), on = a > t, cmd = x ? 'L' : 'M'
    audio += `${cmd}${x} ${(MID - HEIGHT * a).toFixed(1)}`
    tri += `${cmd}${x} ${(MID - HEIGHT * t).toFixed(1)}`
    if (was === null) pulses = `M0 ${on ? 10 : 80}`
    else if (on !== was) pulses += `H${x}V${on ? 10 : 80}`
    was = on
  }
  return { audio, tri, pulses: `${pulses}H${WIDTH}` }
}

export default function PulseDemo() {
  const [volume, setVolume] = useState(75)
  const w = waves(volume / 100), high = Math.round(50 + volume / 2)
  return (
    <div className="demo">
      <h4>Try it: how sound becomes pulses</h4>
      <p>The amplifier compares the sound with a fast triangle wave. Whenever the sound is higher, the output switches on.</p>
      <p className="axis">Sound and triangle wave</p>
      <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path className="tri" d={w.tri} /><path className="audio" d={w.audio} /></svg>
      <p className="axis">Output pulses</p>
      <svg className="low" viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true"><path className="pulses" d={w.pulses} /></svg>
      <label>Volume<input type="range" min="0" max="95" value={volume} onChange={(e) => setVolume(+e.target.value)} /></label>
      <output>{volume ? `On ${high}% of the time at the loudest point, ${100 - high}% at the lowest` : 'Silent: every pulse is the same width'}</output>
    </div>
  )
}
