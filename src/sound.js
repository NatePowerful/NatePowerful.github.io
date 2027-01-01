// A tiny piano and cello made with the browser's own sound engine, so there are no audio files to load.
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12)

export default function makeSound() {
  const Ctx = window.AudioContext ?? window.webkitAudioContext
  const ctx = Ctx && new Ctx()
  if (!ctx) return { piano() {}, wrong() {}, bow() {}, chime() {}, mute() {}, stop() {} }
  const out = ctx.createGain(); out.gain.value = 0.5
  const limit = ctx.createDynamicsCompressor(); out.connect(limit).connect(ctx.destination)
  let cello
  const tone = (f, type, loud, long, at = ctx.currentTime) => {
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.type = type; o.frequency.value = f
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(loud, at + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, at + long)
    o.connect(g).connect(out); o.start(at); o.stop(at + long + 0.05)
  }
  const piano = (midi, at) => { const f = hz(midi); tone(f, 'triangle', 0.5, 1.6, at); tone(f * 2, 'sine', 0.16, 0.9, at); tone(f * 3, 'sine', 0.06, 0.5, at) }
  return {
    piano,
    wrong() { tone(hz(46), 'triangle', 0.22, 0.25); tone(hz(47), 'triangle', 0.18, 0.25) },
    chime(i) { piano(72 + [0, 4, 7, 12, 16][i % 5]) },
    // loud follows how fast the bow moves
    bow(midi, loud) {
      if (!cello) {
        const g = ctx.createGain(), low = ctx.createBiquadFilter(), a = ctx.createOscillator(), b = ctx.createOscillator(), shake = ctx.createOscillator(), depth = ctx.createGain()
        low.type = 'lowpass'; low.frequency.value = 900; g.gain.value = 0; a.type = b.type = 'sawtooth'; b.detune.value = 6
        shake.frequency.value = 5.2; depth.gain.value = 7; shake.connect(depth); depth.connect(a.detune); depth.connect(b.detune)
        a.connect(low); b.connect(low); low.connect(g).connect(out); a.start(); b.start(); shake.start()
        cello = { g, a, b }
      }
      const t = ctx.currentTime
      cello.a.frequency.setTargetAtTime(hz(midi), t, 0.03); cello.b.frequency.setTargetAtTime(hz(midi), t, 0.03)
      cello.g.gain.setTargetAtTime(loud * 0.3, t, 0.07)
    },
    mute(quiet) { out.gain.setTargetAtTime(quiet ? 0 : 0.5, ctx.currentTime, 0.03) },
    stop() { out.gain.setTargetAtTime(0, ctx.currentTime, 0.12); setTimeout(() => ctx.close(), 700) },
  }
}
