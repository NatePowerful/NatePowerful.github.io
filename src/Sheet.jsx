import { useEffect, useRef, useState } from 'react'
import PulseDemo from './PulseDemo.jsx'

// The full project story, opened from a card or from the timeline.
export default function Sheet({ item, onClose, onPhoto }) {
  const box = useRef(null)
  const [shown, setShown] = useState(0)
  useEffect(() => { box.current.showModal() }, [])
  const main = item.gallery?.[shown]
  return (
    <dialog ref={box} className="sheet" aria-labelledby="sheet-title" onClose={onClose} onClick={(e) => e.target === box.current && box.current.close()}>
      <div className="sheet-in">
        <button className="x" onClick={() => box.current.close()} aria-label="Close project">×</button>
        <p className="label">{item.label}</p>
        <h2 id="sheet-title">{item.title}</h2>
        <p className="soft">{item.where}</p>
        <p className="intro">{item.intro}</p>
        {main && (
          <div className="gallery">
            <button className={`main ${item.fit ? 'fit' : ''}`} onClick={() => onPhoto(item.gallery, shown)} aria-label={`Enlarge photo: ${main.caption}`}><img src={main.src} alt="" /></button>
            <p className="soft" aria-live="polite">{main.caption}</p>
            {item.gallery.length > 1 && <div className="thumbs">{item.gallery.map((g, i) => (
              <button key={g.src} aria-pressed={i === shown} aria-label={`Show: ${g.caption}`} onClick={() => setShown(i)}><img src={g.src} alt="" /></button>
            ))}</div>}
          </div>
        )}
        {item.facts && <dl className="facts">{item.facts.map(([n, t]) => <div key={n}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>}
        {item.quote && <figure className="quote"><blockquote>“{item.quote}”</blockquote><figcaption>From my project report</figcaption></figure>}
        <ul>{item.points.map((x) => <li key={x}>{x}</li>)}</ul>
        {item.video && (
          <figure className="video">
            <video src={item.video.src} poster={item.video.poster} controls playsInline preload="metadata" />
            <figcaption className="soft">The amplifier playing music through its speaker.</figcaption>
          </figure>
        )}
        {item.demo && <PulseDemo />}
        <div className="links">
          {item.link && <a className="button" href={item.link[1]} target="_blank" rel="noreferrer">{item.link[0]}</a>}
          {item.report && <a href={item.report[1]} target="_blank" rel="noreferrer">{item.report[0]}</a>}
          {item.slides && <button className="text" onClick={() => onPhoto(item.slides, 0)}>View our slides</button>}
          {item.code && <a href={item.code[1]} target="_blank" rel="noreferrer">{item.code[0]}</a>}
        </div>
      </div>
    </dialog>
  )
}
