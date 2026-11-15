import { skills } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <p className="sub">The tools I use to build and learn.</p>
      <div className="grid">
        {skills.map((s) => (
          <div className="card" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="chips">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
