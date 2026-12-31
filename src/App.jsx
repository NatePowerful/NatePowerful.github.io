import { useEffect, useState } from 'react'
import Cards from './Cards.jsx'
import Lightbox from './Lightbox.jsx'
import Scroller from './Scroller.jsx'
import Sheet from './Sheet.jsx'
import Timeline from './Timeline.jsx'
import { collage, photos, projects, reports, timeline, tools } from './content.js'

const EMAIL = 'nathanielcrosse1@gmail.com'
const RESUME = './Nathaniel_Crosse_Resume.pdf'
const SECTIONS = ['projects', 'timeline', 'tools', 'contact']

// Tells the menu which section is on screen.
function useCurrentSection() {
  const [current, setCurrent] = useState(null)
  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      const passed = SECTIONS.filter((id) => document.getElementById(id).getBoundingClientRect().top < window.innerHeight * 0.4)
      setCurrent(atEnd ? 'contact' : passed.at(-1) ?? null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return current
}

export default function App() {
  const [viewer, setViewer] = useState(null)
  const [project, setProject] = useState(null)
  const current = useCurrentSection()
  const openPhoto = (items, index) => setViewer({ items, index })
  return (
    <>
      <header><div className="wrap">
        <a className="name" href="#top">Nathaniel Crosse</a>
        <nav aria-label="Main">{SECTIONS.map((id) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>{id[0].toUpperCase() + id.slice(1)}</a>
        ))}</nav>
      </div></header>

      <main id="top">
        <div className="wrap hero">
          <div>
            <h1>Nathaniel Crosse</h1>
            <figure className="verse">
              <blockquote>“Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.”</blockquote>
              <figcaption>Matthew 5:16</figcaption>
            </figure>
          </div>
          <div className="about">
            <img src={photos.headshot.src} alt={photos.headshot.alt} />
            <div>
              <p>I build and test electronics to serve others.</p>
              <p className="soft">Electrical engineering senior at Howard University, working on circuit boards and chips.</p>
              <div className="links"><a className="button" href={RESUME}>Resume</a><a href={`mailto:${EMAIL}`}>Email me</a></div>
            </div>
          </div>
        </div>
        <Scroller className="photos" label="Photos">
          {collage.map((item, i) => (
            <button key={item.src} className={`tile ${item.size}`} onClick={() => openPhoto(collage, i)} aria-label={`Open photo: ${item.caption}`}><img src={item.src} alt="" /></button>
          ))}
        </Scroller>

        <section id="projects">
          <h2 className="wrap">Projects. <span>Pick one to look inside.</span></h2>
          <Cards projects={projects} onOpen={setProject} />
        </section>

        <section id="timeline" className="navy">
          <h2 className="wrap">Timeline. <span>How I got here.</span></h2>
          <Timeline items={timeline} onPhoto={openPhoto} onProject={setProject} />
        </section>

        <section id="tools"><div className="wrap">
          <h2>Tools. <span>What I’ve built with each one.</span></h2>
          <dl className="tiles">{tools.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <h3 className="sub">Read my work</h3>
          <div className="reports">
            <a href={reports.switch}><b>Floating switch</b><span>Project summary, 1 page</span></a>
            <a href={reports.vlsi}><b>Speed and energy in chip design</b><span>Project summary, 1 page</span></a>
            <a href={RESUME}><b>My resume</b><span>1 page</span></a>
          </div>
        </div></section>
      </main>

      <footer id="contact" className="navy"><div className="wrap">
        <h2>Let’s build something.</h2>
        <div className="links">
          <a className="button" href={`mailto:${EMAIL}`}>Email me</a>
          <a href="https://www.linkedin.com/in/nathaniel-crosse">LinkedIn</a>
          <a href="https://github.com/NatePowerful">GitHub</a>
        </div>
        <p className="soft">{EMAIL}</p>
      </div></footer>

      {project && <Sheet item={projects.find((x) => x.id === project)} onClose={() => setProject(null)} onPhoto={openPhoto} />}
      {viewer && <Lightbox {...viewer} onMove={(index) => setViewer({ ...viewer, index })} onClose={() => setViewer(null)} />}
    </>
  )
}
