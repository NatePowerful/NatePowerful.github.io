import { useEffect, useRef, useState } from 'react'
import { heroSlides, openingVideo } from './content.js'

const CALM = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// The full-screen opening. It plays src/video/opening.mp4 when that file exists,
// and otherwise fades slowly through photos of things Nathaniel built.
export default function Hero({ children }) {
  const [slide, setSlide] = useState(0)
  const [playing, setPlaying] = useState(() => !CALM())
  const stage = useRef(null), video = useRef(null)

  useEffect(() => {
    if (openingVideo || !playing) return
    const timer = setInterval(() => setSlide((n) => (n + 1) % heroSlides.length), 5500)
    return () => clearInterval(timer)
  }, [playing, slide])

  useEffect(() => { video.current?.[playing ? 'play' : 'pause']()?.catch?.(() => {}) }, [playing])

  // The opening fades away as the page scrolls.
  useEffect(() => {
    const onScroll = () => stage.current.style.setProperty('--gone', Math.min(1, window.scrollY / (window.innerHeight * 0.75)).toFixed(3))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`hero ${playing ? '' : 'still'}`} ref={stage}>
      <div className="backdrop" aria-hidden="true">
        {openingVideo
          ? <video ref={video} src={openingVideo} muted loop playsInline preload="auto" />
          : heroSlides.map((x, i) => <img key={x.src} src={x.src} alt="" className={i === slide ? 'on' : ''} style={{ objectPosition: x.focus }} />)}
      </div>
      <div className="wrap front">{children}</div>
      <div className="wrap reel">
        {!openingVideo && <p key={slide}>{heroSlides[slide].label}</p>}
        <div>
          {!openingVideo && heroSlides.map((x, i) => (
            <button key={x.src} className="dot" aria-label={`Show ${x.label}`} aria-current={i === slide ? 'true' : undefined} onClick={() => setSlide(i)} />
          ))}
          <button className="pause" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
        </div>
      </div>
    </div>
  )
}

// Letters rise into place one at a time. Screen readers get the plain name.
export function RisingName({ text }) {
  let n = 0
  return (
    <h1 aria-label={text}>{text.split(' ').map((word) => (
      <span className="word" key={word} aria-hidden="true">{[...word].map((c, i) => <span key={i} style={{ '--n': n++ }}>{c}</span>)}</span>
    ))}</h1>
  )
}
