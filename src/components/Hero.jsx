import CodeWindow from './CodeWindow'

export default function Hero() {
  return (
    <div className="hero" id="home">
      <div>
        <span className="pill"><i />Welcome to my portfolio</span>
        <p className="hello">Hello, I’m</p>
        <h1>Astha<br /><span>Ankola.</span></h1>
        <p className="role">Aspiring Software Engineer</p>
        <p className="desc">
          B.Tech Computer Engineering student at Dharmsinh Desai University, passionate about building meaningful software,
          solving challenging problems, and exploring full-stack development.
        </p>
        <a className="btn p" href="#projects">View My Work ↗</a>{' '}
        <a className="btn" href="#contact">Let’s Connect ↓</a>
        <span className="tag">Building. Learning. Improving.</span>
      </div>
      <CodeWindow />
    </div>
  )
}
