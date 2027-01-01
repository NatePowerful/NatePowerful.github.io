import { photos, reports, talks } from './content.js'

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
          <div className="links">
            <button className="button" onClick={() => onPhoto(talks.vr, 0)}>View my slides</button>
            <a href={reports.vr} target="_blank" rel="noreferrer">Read the poster (PDF)</a>
          </div>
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
          <p className="label">Howard University with Dr. Hassan Salmani, fall 2026</p>
          <h3>Can small sensors work as a team?</h3>
          <p className="intro">I kept a research journal as I went from one blinking light to a wireless network of sensors that reacts to an AI’s decisions.</p>
          <p className="learned"><b>What I found</b>My sensor was the noisiest in the group, because it reads whatever is in front of it, including a passing hand. Averaging its readings is my next step.</p>
          <div className="links"><a className="button" href={reports.journal} target="_blank" rel="noreferrer">Read my journal (PDF)</a></div>
        </div>
        <button className="photo" onClick={() => onPhoto([photos.sensorNode, photos.sensorHub, photos.sensorButtons, photos.sensorTraffic], 0)} aria-label="See photos of the sensor network"><img src={photos.sensorNode.src} alt={photos.sensorNode.alt} /></button>
      </article>
      <article data-reveal>
        <div>
          <p className="label">Howard University, fall 2026 to now</p>
          <h3>Can we catch a hacked traffic light?</h3>
          <p className="intro">I’m on a research team studying how to spot cyberattacks on traffic signals. We test attacks on a digital copy of a real Virginia intersection, so nothing touches live equipment.</p>
          <p className="learned"><b>Why it’s hard</b>Normal changes to a signal can look a lot like an attack, so a good detector has to tell them apart.</p>
          <p className="learned"><b>What we found so far</b>In simulation, having an AI read the maintenance notes cut false alarms on planned work from 19% to under 1%. The cost was small: attacks caught went from 74% to 71%.</p>
          <div className="links"><button className="button" onClick={() => onPhoto(talks.traffic, 0)}>View our slides</button></div>
        </div>
        <div className="signal" aria-hidden="true"><i /><i /><i /></div>
      </article>
      <p className="soft more" data-reveal>I also took part in HuBMAP FUSION digital cell imaging research with the University of Florida in 2025.</p>
    </div>
  )
}
