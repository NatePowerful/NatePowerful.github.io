import { useEffect, useState } from 'react'
import Collage from './Collage.jsx'
import Lightbox from './Lightbox.jsx'
import Projects from './Projects.jsx'
import { collage, jobs, leadership, photos, projects, skills } from './content.js'

const EMAIL = 'nathanielcrosse1@gmail.com'
const RESUME = './Nathaniel_Crosse_Resume.pdf'

const SECTIONS = ['projects', 'experience', 'leadership', 'contact']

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
  const [openJob, setOpenJob] = useState(0)
  const current = useCurrentSection()
  const open = (items, index) => setViewer({ items, index })
  return (
    <>
      <header><div className="wrap">
        <a className="name" href="#top"><b aria-hidden="true">NC</b>Nathaniel Crosse</a>
        <nav aria-label="Main">{SECTIONS.map((id) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>{id[0].toUpperCase() + id.slice(1)}</a>
        ))}</nav>
      </div></header>

      <main id="top">
        <div className="hero"><div className="wrap">
          <div>
            <h1>Nathaniel Crosse</h1>
            <p>I design circuit boards and chips, then test them in the lab. I’m an electrical engineering senior at Howard University.</p>
            <div className="links">
              <a className="button" href="#projects">See my projects</a>
              <a href={RESUME}>Resume (PDF)</a>
              <a href={`mailto:${EMAIL}`}>Email me</a>
              <a href="https://www.linkedin.com/in/nathaniel-crosse">LinkedIn</a>
            </div>
          </div>
          <img src={photos.headshot.src} alt={photos.headshot.alt} />
        </div></div>
        <Collage items={collage} onOpen={open} />

        <section id="projects" className="navy"><div className="wrap">
          <h2>Projects</h2>
          <Projects projects={projects} onOpen={open} />
        </div></section>

        <section id="experience"><div className="wrap">
          <h2>Experience</h2>
          <div className="jobs">{jobs.map((job, i) => (
            <div className="job" key={job.place}>
              <h3><button aria-expanded={openJob === i} aria-controls={`job-${i}`} onClick={() => setOpenJob(openJob === i ? -1 : i)}>
                <span>{job.place}<small>{job.role}</small></span><span className="when">{job.when}</span><i aria-hidden="true" />
              </button></h3>
              <div id={`job-${i}`} className="details" hidden={openJob !== i}>
                <div><p className="where">{job.city}</p><ul>{job.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
                {job.photos && <div className="shots">{job.photos.map((item, n) => (
                  <button key={item.src} onClick={() => open(job.photos, n)} aria-label={`Enlarge photo: ${item.caption}`}><img src={item.src} alt="" /></button>
                ))}</div>}
              </div>
            </div>
          ))}</div>
        </div></section>

        <section id="leadership" className="navy"><div className="wrap split">
          <div>
            <h2>Leadership</h2>
            <dl className="roles">{leadership.map(([title, when, text]) => (
              <div key={title}><dt>{title}<span>{when}</span></dt><dd>{text}</dd></div>
            ))}</dl>
          </div>
          <div className="fair">
            <button onClick={() => open([photos.ieeeFair, photos.beyaGroup, photos.beyaAmie], 0)} aria-label="Open leadership photos"><img src={photos.ieeeFair.src} alt="" /></button>
            <img className="logo" src={photos.ieeeLogo.src} alt={photos.ieeeLogo.alt} />
          </div>
        </div></section>

        <section><div className="wrap">
          <h2>Education and skills</h2>
          <p className="intro">B.S. in Electrical Engineering, Howard University. Graduating May 2027 with a 3.79 GPA.</p>
          <dl className="skills">{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div></section>
      </main>

      <footer id="contact" className="navy"><div className="wrap">
        <h2>Let’s talk</h2>
        <div className="links">
          <a className="button" href={`mailto:${EMAIL}`}>Email me</a>
          <a href="https://www.linkedin.com/in/nathaniel-crosse">LinkedIn</a>
          <a href="https://github.com/NatePowerful">GitHub</a>
          <a href={RESUME}>Resume (PDF)</a>
        </div>
        <p className="where">{EMAIL}</p>
      </div></footer>

      {viewer && <Lightbox {...viewer} onMove={(index) => setViewer({ ...viewer, index })} onClose={() => setViewer(null)} />}
    </>
  )
}
