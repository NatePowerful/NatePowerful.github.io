import { useEffect, useState } from 'react'
import Cards from './Cards.jsx'
import Hero, { RisingName } from './Hero.jsx'
import Learning from './Learning.jsx'
import Lightbox from './Lightbox.jsx'
import Research from './Research.jsx'
import Scroller from './Scroller.jsx'
import Sheet from './Sheet.jsx'
import Timeline from './Timeline.jsx'
import useReveal from './useReveal.js'
import { collage, photos, projects, reports, timeline, tools } from './content.js'

const EMAIL = 'nathanielcrosse1@gmail.com'
const RESUME = './Nathaniel_Crosse_Resume.pdf'
const SECTIONS = ['projects', 'coursework', 'research', 'timeline', 'contact']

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
  useReveal()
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
        <Hero>
          <RisingName text="Nathaniel Crosse" />
          <p className="tag">I build and test electronics to serve others.</p>
          <figure className="verse">
            <blockquote>“Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.”</blockquote>
            <figcaption>Matthew 5:16</figcaption>
          </figure>
          <div className="links"><a className="button" href="#projects">See my work</a><a href={RESUME}>Resume</a><a href={`mailto:${EMAIL}`}>Email me</a></div>
        </Hero>

        <div className="wrap about" data-reveal>
          <img src={photos.headshot.src} alt={photos.headshot.alt} />
          <p>I’m an electrical engineering senior at Howard University. I’ve designed circuit boards, helped take a chip from code to silicon, and spent three summers in industry at Aerospace, PEPCO and GSK.</p>
        </div>
        <Scroller className="photos" label="Photos">
          {collage.map((item, i) => (
            <button key={item.src} className={`tile ${item.size}`} onClick={() => openPhoto(collage, i)} aria-label={`Open photo: ${item.caption}`}><img src={item.src} alt="" /><span aria-hidden="true">{item.caption}</span></button>
          ))}
        </Scroller>

        <section id="projects">
          <h2 className="wrap" data-reveal>Projects. <span>Pick one to look inside.</span></h2>
          <Cards projects={projects} onOpen={setProject} />
        </section>

        <section id="coursework" className="navy">
          <h2 className="wrap" data-reveal>Coursework. <span>What the labs taught me.</span></h2>
          <Learning onPhoto={openPhoto} />
        </section>

        <section id="research">
          <h2 className="wrap" data-reveal>Research. <span>Questions I’ve worked on.</span></h2>
          <Research onPhoto={openPhoto} />
        </section>

        <section id="timeline" className="navy">
          <h2 className="wrap" data-reveal>Timeline. <span>How I got here.</span></h2>
          <Timeline items={timeline} onPhoto={openPhoto} onProject={setProject} />
        </section>

        <section id="tools"><div className="wrap">
          <h2 data-reveal>Tools. <span>What I’ve built with each one.</span></h2>
          <dl className="tiles" data-reveal>{tools.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <h3 className="sub">Read my work</h3>
          <div className="reports">
            <a href={reports.switch}><b>Floating switch</b><span>Project summary, 1 page</span></a>
            <a href={reports.vlsi}><b>Speed and energy in chip design</b><span>Project summary, 1 page</span></a>
            <a href={reports.vr}><b>VR safety training at PEPCO</b><span>Research poster</span></a>
            <a href={RESUME}><b>My resume</b><span>1 page</span></a>
          </div>
        </div></section>
      </main>

      <footer id="contact" className="navy"><div className="wrap">
        <h2 data-reveal>Let’s build something.</h2>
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
