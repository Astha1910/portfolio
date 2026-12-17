import { achievements, certifications } from '../data/achievements'

export default function Achievements() {
  return (
    <section id="achievements">
      <h2>Achievements &amp; certifications</h2>
      <p className="sub">Beyond the classroom.</p>
      <div className="grid">
        <div className="card">
          <h3>Achievements</h3>
          <ul className="list">{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
        <div className="card">
          <h3>Certifications</h3>
          <ul className="list">
            {certifications.map((c) => <li key={c.name}><strong>{c.name}</strong> · {c.issuer}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
