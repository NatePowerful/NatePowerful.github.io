import { lazy, Suspense, useEffect, useState } from 'react'
import Cards from './Cards.jsx'
import Count from './Count.jsx'
import Featured from './Featured.jsx'
import Hero, { RisingName } from './Hero.jsx'
import Intro from './Intro.jsx'
import Learning from './Learning.jsx'
import Lightbox from './Lightbox.jsx'
import Reports from './Reports.jsx'
import Research from './Research.jsx'
import Scroller from './Scroller.jsx'
import Sheet from './Sheet.jsx'
import Timeline from './Timeline.jsx'
import ToolBalls from './ToolBalls.jsx'
import useReveal from './useReveal.js'
import { collage, library, photos, projects, timeline, tools } from './content.js'

// The 3D story is a large download, so it loads only when someone is about to play it.
const loadStory = () => import('./Story.jsx')
const Story = lazy(() => loadStory().catch(() => import('./Intro.jsx')))
// Visitors who prefer less motion, or whose browser can't draw 3D, get the flat version.
const canPlay3D = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !!document.createElement('canvas').getContext('webgl2')

const EMAIL = 'nathanielcrosse1@gmail.com'
const RESUME = './Nathaniel_Crosse_Resume.pdf'
const GLANCE = [[3, 'summers in industry'], [projects.length, 'projects'], [library.length, 'reports and presentations'], [3.79, 'GPA']]
const SECTIONS = ['projects', 'coursework', 'research', 'reports', 'timeline', 'contact']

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
  const [playing, setPlaying] = useState(false)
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
      </div><div className="progress" aria-hidden="true" /></header>

      <main id="top">
        <Hero>
          <RisingName text="Nathaniel Crosse" />
          <p className="tag">I build and test electronics to serve others.</p>
          <figure className="verse">
            <blockquote>“Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.”</blockquote>
            <figcaption>Matthew 5:16</figcaption>
          </figure>
          <div className="links"><button className="button play" onPointerEnter={loadStory} onFocus={loadStory} onClick={() => setPlaying(canPlay3D() ? '3d' : 'flat')}>Play my story</button><a href="#projects">See my work</a><a href={RESUME}>Resume</a><a href={`mailto:${EMAIL}`}>Email me</a></div>
        </Hero>

        <div className="aqua opening" id="about">
        <div className="wrap about" data-reveal>
          <img src={photos.headshot.src} alt={photos.headshot.alt} />
          <p>I’m an electrical engineering senior at Howard University. I design circuit boards, helped take a chip from code to silicon, and test what I build until I understand how it behaves. I’ve spent three summers in industry at Aerospace, PEPCO and GSK.</p>
        </div>
        <dl className="wrap glance" data-reveal>{GLANCE.map(([n, what]) => <div key={what}><dt>{what}</dt><dd><Count to={n} /></dd></div>)}</dl>
        <Scroller className="photos" label="Photos">
          {collage.map((item, i) => (
            <button key={item.src} className={`tile ${item.size}`} onClick={() => openPhoto(collage, i)} aria-label={`Open photo: ${item.caption}`}><img src={item.src} alt="" /><span aria-hidden="true">{item.caption}</span></button>
          ))}
        </Scroller>
        </div>

        <section id="projects" className="slate">
          <h2 className="wrap" data-reveal>Projects. <span>Three that show what I do.</span></h2>
          <Featured projects={projects.filter((x) => x.featured)} onOpen={setProject} />
          <h2 className="wrap more-title" data-reveal>More projects. <span>Pick one to look inside.</span></h2>
          <Cards projects={projects.filter((x) => !x.featured)} onOpen={setProject} />
        </section>

        <section id="coursework" className="aqua">
          <h2 className="wrap" data-reveal>Coursework. <span>What the labs taught me.</span></h2>
          <Learning onPhoto={openPhoto} />
        </section>

        <section id="research" className="slate">
          <h2 className="wrap" data-reveal>Research. <span>Questions I’ve worked on.</span></h2>
          <Research onPhoto={openPhoto} />
        </section>

        <section id="reports" className="aqua">
          <h2 className="wrap" data-reveal>Reports. <span>My original work, in full.</span></h2>
          <Reports onSlides={openPhoto} />
        </section>

        <section id="timeline" className="slate">
          <h2 className="wrap" data-reveal>Timeline. <span>How I got here.</span></h2>
          <Timeline items={timeline} onPhoto={openPhoto} onProject={setProject} />
        </section>

        <section id="tools" className="aqua"><div className="wrap">
          <h2 data-reveal>Tools. <span>What I’ve built with each one.</span></h2>
          <ToolBalls />
          <dl className="tiles" data-reveal>{tools.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div></section>
      </main>

      <footer id="contact"><div className="wrap">
        <h2 data-reveal>Let’s build something.</h2>
        <div className="links">
          <a className="button" href={`mailto:${EMAIL}`}>Email me</a>
          <a href="https://www.linkedin.com/in/nathaniel-crosse">LinkedIn</a>
          <a href="https://github.com/NatePowerful">GitHub</a>
        </div>
        <p className="soft">{EMAIL}</p>
      </div></footer>

      {playing && <Suspense fallback={<p className="tuning over">Tuning up…</p>}>{(() => {
        const Game = playing === '3d' ? Story : Intro
        return <Game resume={RESUME} onClose={(to) => { setPlaying(false); if (to) document.getElementById(to).scrollIntoView() }} />
      })()}</Suspense>}
      {project && <Sheet item={projects.find((x) => x.id === project)} onClose={() => setProject(null)} onPhoto={openPhoto} />}
      {viewer && <Lightbox {...viewer} onMove={(index) => setViewer({ ...viewer, index })} onClose={() => setViewer(null)} />}
    </>
  )
}
