import { useRef } from 'react'

// A sideways-scrolling row with round arrow buttons, used for photos and project cards.
export default function Scroller({ className, label, children }) {
  const strip = useRef(null)
  const move = (dir) => strip.current.scrollBy({ left: dir * strip.current.clientWidth * 0.75, behavior: 'smooth' })
  return (
    <>
      <div className={`scroller ${className}`} ref={strip} tabIndex={0} role="group" aria-label={`${label}, scroll sideways`}>{children}</div>
      <div className="wrap arrows">
        <button onClick={() => move(-1)} aria-label={`Scroll ${label} left`}><Chevron left /></button>
        <button onClick={() => move(1)} aria-label={`Scroll ${label} right`}><Chevron /></button>
      </div>
    </>
  )
}

export const Chevron = ({ left }) => (
  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d={left ? 'M12.5 4 6.5 10l6 6' : 'm7.5 4 6 6-6 6'} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
)
