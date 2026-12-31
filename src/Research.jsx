import { photos, reports } from './content.js'

const VOTES = [['5 to 10 years', 22, 2], ['10 to 20 years', 4, 0], ['20+ years', 2, 2]]

export default function Research({ onPhoto }) {
  return (
    <div className="wrap research">
      <article data-reveal>
        <div>
          <p className="label">Howard Public Interest Technology program, 2025 to 2026</p>
          <h3>Would VR make utility work safer?</h3>
          <p className="intro">During my PEPCO internship, I surveyed 32 employees and interviewed field workers about training for dangerous jobs in virtual reality. 28 of them supported it.</p>
          <p className="learned"><b>What I found</b>Workers with over 20 years on the job were split evenly. They valued hands-on practice, so I recommended blending VR with it instead of replacing it.</p>
          <a className="text" href={reports.vr}>See my research poster (PDF)</a>
        </div>
        <div className="votes">
          <p><b>Support for VR training, by experience</b></p>
          {VOTES.map(([who, yes, no]) => (
            <div key={who}><span>{who}</span><i style={{ '--yes': yes, '--no': no }}><b /><b /></i><span className="soft">{yes} for, {no} against</span></div>
          ))}
          <button className="visual" onClick={() => onPhoto([photos.vrPoster], 0)} aria-label="Enlarge my research poster"><img src={photos.vrPoster.src} alt={photos.vrPoster.alt} /></button>
        </div>
      </article>
      <article data-reveal>
        <div>
          <p className="label">Howard University, fall 2026 to now</p>
          <h3>Can we catch a hacked traffic light?</h3>
          <p className="intro">I’m on a research team studying how to spot cyberattacks on traffic signals. We test attacks on a digital copy of a real Virginia intersection, so nothing touches live equipment.</p>
          <p className="learned"><b>Why it’s hard</b>Normal changes to a signal can look a lot like an attack, so a good detector has to tell them apart.</p>
        </div>
        <div className="signal" aria-hidden="true"><i /><i /><i /></div>
      </article>
      <p className="soft more" data-reveal>I also took part in HuBMAP FUSION digital cell imaging research with the University of Florida in 2025.</p>
    </div>
  )
}
