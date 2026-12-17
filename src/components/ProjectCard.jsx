// Receives one project as props.
export default function ProjectCard({ title, desc, points = [], tags, demo, code }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{desc}</p>
      {points.length > 0 && <ul className="list">{points.map((p) => <li key={p}>{p}</li>)}</ul>}
      <div className="chips">{tags.map((t) => <span key={t}>{t}</span>)}</div>
      {(demo || code) && (
        <div className="plinks">
          {demo && <a href={demo} target="_blank" rel="noreferrer">Live demo</a>}
          {code && <a href={code} target="_blank" rel="noreferrer">Source code</a>}
        </div>
      )}
    </div>
  )
}
