import { useState } from 'react'
import { courses } from './content.js'

export default function Learning({ onPhoto }) {
  const [picked, setPicked] = useState(0)
  const course = courses[picked]
  return (
    <div className="wrap learning" data-reveal>
      <div className="subjects" role="group" aria-label="Choose a subject">
        {courses.map((c, i) => <button key={c.name} aria-pressed={i === picked} onClick={() => setPicked(i)}>{c.name}<span>{c.when}</span></button>)}
      </div>
      <article className="lesson" key={course.name}>
        <h3>{course.title}</h3>
        <p className="soft">{course.where}</p>
        {course.steps ? <Steps steps={course.steps} onPhoto={onPhoto} /> : (
          <>
            <p className="intro">{course.text}</p>
            <Visual item={course.image} onPhoto={onPhoto} />
            <p className="learned"><b>What I learned</b>{course.learned}</p>
            <ReportLink file={course.report} />
          </>
        )}
      </article>
    </div>
  )
}

const ReportLink = ({ file }) => <a className="text" href={file} target="_blank" rel="noreferrer">Read my original report (PDF)</a>

function Visual({ item, onPhoto }) {
  return <button className="visual" onClick={() => onPhoto([item], 0)} aria-label={`Enlarge: ${item.caption}`}><img src={item.src} alt={item.alt} /></button>
}

// The chip course, told as five steps from one transistor to a working adder.
function Steps({ steps, onPhoto }) {
  const [at, setAt] = useState(0)
  const step = steps[at]
  return (
    <>
      <ol className="ladder">{steps.map((s, i) => (
        <li key={s.name}><button aria-current={i === at ? 'step' : undefined} onClick={() => setAt(i)}><b>{i + 1}</b>{s.name}</button></li>
      ))}</ol>
      <div className="step" key={step.name}>
        <p className="intro">{step.text}</p>
        {step.compare && <Compare {...step.compare} />}
        <Visual item={step.image} onPhoto={onPhoto} />
        <p className="learned"><b>What I learned</b>{step.learned}</p>
        <ReportLink file={step.report} />
      </div>
    </>
  )
}

// Try each option and see the simulated speed and energy.
function Compare({ label, options, start }) {
  const [on, setOn] = useState(start)
  const most = [0, 1].map((k) => Math.max(...options.map((o) => o.values[k])))
  const { values } = options[on]
  return (
    <div className="compare">
      <p><b>{label}</b></p>
      <div className="choices" role="group" aria-label={label}>{options.map((o, i) => <button key={o.name} aria-pressed={i === on} onClick={() => setOn(i)}>{o.name}</button>)}</div>
      <dl aria-live="polite">{[['Delay', 'ps', 0], ['Energy', options[0].unit, 1]].map(([name, unit, k]) => (
        <div key={name}><dt>{name}</dt><dd>{values[k]} {unit}</dd><i style={{ '--w': values[k] / most[k] }} /></div>
      ))}</dl>
      <p className="soft">Shorter bars are better. These are results from simulation.</p>
    </div>
  )
}
