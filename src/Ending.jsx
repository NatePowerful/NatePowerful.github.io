import { photos } from './content.js'

// The last screen of either intro.
export default function Ending({ label, resume, first, onWork, onAgain }) {
  return (
    <div className="powered">
      <img src={photos.headshot.src} alt={photos.headshot.alt} />
      <p className="label">{label}</p>
      <h2>Nice to meet you. I’m Nathaniel.</h2>
      <p className="intro">I learn by trying, listening and trying again. I want what I build to serve other people.</p>
      <div className="links"><button ref={first} className="button" onClick={onWork}>Keep going</button><a href={resume}>Resume</a><button className="text" onClick={onAgain}>Play again</button></div>
    </div>
  )
}
