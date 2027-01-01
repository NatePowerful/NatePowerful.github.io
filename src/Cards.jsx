import Scroller from './Scroller.jsx'

export default function Cards({ projects, onOpen }) {
  return (
    <Scroller className="cards" label="Projects">
      {projects.map((item) => (
        <button key={item.id} className={`card ${item.fit ? 'fit' : ''}`} onClick={() => onOpen(item.id)} aria-label={`${item.title}. ${item.line} Open project`}>
          <small>{item.label}</small>
          <strong>{item.title}</strong>
          <span>{item.line}</span>
          <div className="cover"><img src={item.cover.src} alt="" /><p aria-hidden="true">{item.intro}</p></div>
          <i aria-hidden="true">+</i>
        </button>
      ))}
    </Scroller>
  )
}
