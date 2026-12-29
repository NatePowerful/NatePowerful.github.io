import { useRef } from 'react'

export default function Collage({ items, onOpen }) {
  const strip = useRef(null)
  const move = (dir) => strip.current.scrollBy({ left: dir * strip.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <section className="collage" aria-label="Photo collage">
      <div className="strip" ref={strip} tabIndex={0} role="group" aria-label="Photos, scroll sideways">
        {items.map((item, i) => (
          <button key={item.src} className={`tile ${item.size}`} onClick={() => onOpen(items, i)} aria-label={`Open photo: ${item.caption}`}>
            <img src={item.src} alt="" />
          </button>
        ))}
      </div>
      <div className="wrap arrows">
        <button onClick={() => move(-1)} aria-label="Scroll photos left">←</button>
        <button onClick={() => move(1)} aria-label="Scroll photos right">→</button>
        <span>Scroll through, or tap a photo to enlarge it</span>
      </div>
    </section>
  )
}
