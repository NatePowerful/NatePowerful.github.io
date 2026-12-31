import { useEffect, useRef, useState } from 'react'
import { Chevron } from './Scroller.jsx'

const FILTERS = ['All', 'Work', 'Project', 'Leadership']

export default function Timeline({ items, onPhoto, onProject }) {
  const [filter, setFilter] = useState('All')
  const [picked, setPicked] = useState(items.find((x) => x.title === 'The Aerospace Corporation'))
  const rail = useRef(null)
  const shown = filter === 'All' ? items : items.filter((x) => x.kind === filter)
  const index = shown.indexOf(picked)

  // Keep the chosen milestone in the middle of the rail.
  useEffect(() => {
    const dot = rail.current.querySelector('[aria-current]')
    if (!dot) return
    const d = dot.getBoundingClientRect(), r = rail.current.getBoundingClientRect()
    rail.current.scrollBy({ left: d.left + d.width / 2 - r.left - r.width / 2, behavior: 'smooth' })
  }, [picked, filter])

  const choose = (kind) => {
    const next = kind === 'All' ? items : items.filter((x) => x.kind === kind)
    setFilter(kind)
    if (!next.includes(picked)) setPicked(next.at(-1))
  }
  const step = (d) => {
    const next = shown[index + d]
    if (next) setPicked(next)
  }
  const onKeyDown = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!d || !shown[index + d]) return
    e.preventDefault()
    step(d)
    rail.current.querySelectorAll('button')[index + d].focus({ preventScroll: true })
  }

  return (
    <div className="timeline">
      <div className="wrap filters" role="group" aria-label="Filter the timeline">
        {FILTERS.map((x) => <button key={x} aria-pressed={x === filter} onClick={() => choose(x)}>{x === 'Project' ? 'Projects' : x}</button>)}
      </div>
      <div className="rail" ref={rail} onKeyDown={onKeyDown}>
        <ol>{shown.map((x) => (
          <li key={x.title}>
            <button aria-current={x === picked ? 'step' : undefined} onClick={() => setPicked(x)}><span>{x.when}</span><b aria-hidden="true" />{x.short}</button>
          </li>
        ))}</ol>
      </div>
      <div className="wrap">
        <article className={`moment ${picked.photos ? '' : 'plain'}`} key={picked.title} aria-live="polite">
          <div>
            <p className="label">{picked.when}</p>
            <h3>{picked.title}</h3>
            <p className="soft">{picked.where}</p>
            <p className="intro">{picked.text}</p>
            {picked.project && <button className="text" onClick={() => onProject(picked.project)}>See the project</button>}
            {picked.link && <a className="text" href={picked.link[1]}>{picked.link[0]}</a>}
          </div>
          {picked.photos && <div className={`shots n${picked.photos.length}`}>{picked.photos.map((g, i) => (
            <button key={g.src} onClick={() => onPhoto(picked.photos, i)} aria-label={`Enlarge photo: ${g.caption}`}><img src={g.src} alt="" /></button>
          ))}</div>}
        </article>
        <div className="arrows">
          <button onClick={() => step(-1)} disabled={index <= 0} aria-label="Earlier"><Chevron left /></button>
          <button onClick={() => step(1)} disabled={index >= shown.length - 1} aria-label="Later"><Chevron /></button>
        </div>
      </div>
    </div>
  )
}
