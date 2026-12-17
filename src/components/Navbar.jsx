import { useState } from 'react'

const links = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['achievements', 'Achievements'], ['contact', 'Contact']]

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  return (
    <nav className="bar" aria-label="Main">
      <div className="wrap bar-in">
        <a className="logo" href="#home"><b>&lt;/&gt;</b> Astha<b>.</b></a>
        <div className={`links ${open ? 'open' : ''}`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <a className="talk" href="#contact">Let’s Talk</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  )
}
