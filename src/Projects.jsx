import { useState } from 'react'
import PulseDemo from './PulseDemo.jsx'

export default function Projects({ projects, onOpen }) {
  const [active, setActive] = useState(0)
  const onKeyDown = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!d) return
    const next = (active + d + projects.length) % projects.length
    setActive(next)
    document.getElementById(`tab-${next}`).focus()
  }
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Projects" onKeyDown={onKeyDown}>
        {projects.map((item, i) => (
          <button key={item.tab} id={`tab-${i}`} role="tab" aria-selected={i === active} aria-controls="project"
            tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>{item.tab}</button>
        ))}
      </div>
      <div id="project" role="tabpanel" aria-labelledby={`tab-${active}`}>
        <Project key={active} item={projects[active]} onOpen={onOpen} />
      </div>
    </>
  )
}

function Project({ item, onOpen }) {
  const [shown, setShown] = useState(0)
  const main = item.gallery?.[shown]
  return (
    <article className="project">
      <div className={main ? 'split' : ''}>
        <div>
          <h3>{item.title}</h3>
          <p className="where">{item.where}</p>
          <p className="intro">{item.intro}</p>
          <ul>{item.points.map((x) => <li key={x}>{x}</li>)}</ul>
          {item.link && <a className="more" href={item.link[1]}>{item.link[0]}</a>}
        </div>
        {main && (
          <div className="gallery">
            <button className="main" onClick={() => onOpen(item.gallery, shown)} aria-label={`Enlarge photo: ${main.caption}`}>
              <img src={main.src} alt="" />
            </button>
            <p className="caption" aria-live="polite">{main.caption}</p>
            {item.gallery.length > 1 && (
              <div className="thumbs">
                {item.gallery.map((g, i) => (
                  <button key={g.src} aria-pressed={i === shown} aria-label={`Show: ${g.caption}`} onClick={() => setShown(i)}>
                    <img src={g.src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      {item.facts && <dl className="facts">{item.facts.map(([n, t]) => <div key={n}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>}
      {item.video && (
        <figure className="video">
          <video src={item.video.src} poster={item.video.poster} controls playsInline preload="metadata" />
          <figcaption>The amplifier playing music through its speaker.</figcaption>
        </figure>
      )}
      {item.demo && <PulseDemo />}
    </article>
  )
}
