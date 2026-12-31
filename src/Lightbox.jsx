import { useEffect, useRef } from 'react'
import { Chevron } from './Scroller.jsx'

export default function Lightbox({ items, index, onMove, onClose }) {
  const box = useRef(null)
  useEffect(() => { box.current.showModal() }, [])
  const step = (d) => onMove((index + d + items.length) % items.length)
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  const item = items[index]
  return (
    <dialog ref={box} className="lightbox" aria-label="Photo viewer" onClose={onClose} onKeyDown={onKeyDown}
      onClick={(e) => e.target === box.current && box.current.close()}>
      <figure>
        <img src={item.src} alt={item.alt} />
        <figcaption aria-live="polite">{item.caption}</figcaption>
      </figure>
      <div className="arrows">
        <button className="close" onClick={() => box.current.close()}>Close</button>
        {items.length > 1 && <button onClick={() => step(-1)} aria-label="Previous photo"><Chevron left /></button>}
        {items.length > 1 && <button onClick={() => step(1)} aria-label="Next photo"><Chevron /></button>}
      </div>
    </dialog>
  )
}
