import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

const filters = [['all', 'All'], ['web', 'Web apps'], ['iot', 'IoT / Embedded'], ['desktop', 'Desktop']]

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const shown = filter === 'all' ? projects : projects.filter((p) => p.type === filter)

  return (
    <section id="projects">
      <h2>Projects</h2>
      <p className="sub">A few things I’ve built. Filter by type.</p>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(([id, label]) => (
          <button key={id} className="chip-btn" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p) => <ProjectCard key={p.id} {...p} />)}
      </div>
    </section>
  )
}
