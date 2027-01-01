import { useState } from 'react'
import { library } from './content.js'

const TOPICS = ['All', 'Chip design', 'Circuits and systems', 'Research']
const FIRST = 6

// The original reports and presentations, exactly as they were handed in.
export default function Reports({ onSlides }) {
  const [topic, setTopic] = useState('All')
  const [all, setAll] = useState(false)
  const found = library.filter((x) => topic === 'All' || x.topic === topic)
  const shown = all ? found : found.slice(0, FIRST)
  return (
    <div className="wrap">
      <div className="filters" role="group" aria-label="Filter the reports">
        {TOPICS.map((x) => <button key={x} aria-pressed={x === topic} onClick={() => { setTopic(x); setAll(false) }}>{x}</button>)}
      </div>
      <div className="library">{shown.map((x) => {
        const body = <><img src={x.image.src} alt="" loading="lazy" /><b>{x.title}</b><span>{x.about}</span></>
        return x.slides
          ? <button key={x.title} onClick={() => onSlides(x.slides, 0)} aria-label={`${x.title}. ${x.about}. View slides`}>{body}<em>View slides</em></button>
          : <a key={x.title} href={x.file} target="_blank" rel="noreferrer">{body}<em>Read the PDF</em></a>
      })}</div>
      {found.length > shown.length && <button className="button more" onClick={() => setAll(true)}>Show all {found.length}</button>}
    </div>
  )
}
