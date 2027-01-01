// The three strongest projects, told at a glance. The button opens the full story.
export default function Featured({ projects, onOpen }) {
  return (
    <div className="wrap featured">
      {projects.map((x) => (
        <article key={x.id} className="feature" data-reveal>
          <button className="shot" onClick={() => onOpen(x.id)} aria-label={`Open project: ${x.title}`}><img src={x.cover.src} alt={x.cover.alt} /></button>
          <div>
            <p className="label">{x.label}</p>
            <h3>{x.title}</h3>
            <p className="intro">{x.featured.what}</p>
            <dl>
              <div><dt>My part</dt><dd>{x.featured.part}</dd></div>
              <div><dt>Result</dt><dd>{x.featured.result}</dd></div>
            </dl>
            <div className="links"><button className="button" onClick={() => onOpen(x.id)}>See the full project</button></div>
          </div>
        </article>
      ))}
    </div>
  )
}
