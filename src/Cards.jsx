import Scroller from './Scroller.jsx'

export default function Cards({ projects, onOpen }) {
  return (
    <Scroller className="cards" label="Projects">
      {projects.map((item) => (
        <button key={item.id} className={`card ${item.fit ? 'fit' : ''}`} onClick={() => onOpen(item.id)} aria-label={`${item.title}. ${item.line} Open project`}>
          <small>{item.label}</small>
          <strong>{item.title}</strong>
          <span>{item.line}</span>
          <div className="cover">{item.cover ? <img src={item.cover.src} alt="" /> : <Datapath />}<p aria-hidden="true">{item.intro}</p></div>
          <i aria-hidden="true">+</i>
        </button>
      ))}
    </Scroller>
  )
}

// A simple picture of how an instruction moves through the processor.
function Datapath() {
  const box = (x, y, label) => <g key={label}><rect x={x} y={y} width="120" height="58" rx="12" /><text x={x + 60} y={y + 36}>{label}</text></g>
  return (
    <svg className="datapath" viewBox="0 0 340 300" aria-hidden="true">
      <path d="M150 49h40M250 78v42M190 149h-40M90 178v42M150 249h100v-71" />
      {[[30, 20, 'Fetch'], [190, 20, 'Decode'], [190, 120, 'Registers'], [30, 120, 'Math'], [30, 220, 'Memory']].map((b) => box(...b))}
    </svg>
  )
}
