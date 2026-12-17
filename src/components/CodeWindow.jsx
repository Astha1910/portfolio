import { useEffect, useState } from 'react'

const READY = '</> Ready to build something meaningful.'

export default function CodeWindow() {
  // Typing effect: useState + useEffect with cleanup
  const [n, setN] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? READY.length : 0))

  useEffect(() => {
    if (n >= READY.length) return
    const t = setTimeout(() => setN(n + 1), 45)
    return () => clearTimeout(t)
  }, [n])

  return (
    <div className="code" aria-label="About me as code">
      <div className="head">
        <i style={{ background: '#FF5F57' }} /><i style={{ background: '#FEBC2E' }} /><i style={{ background: '#28C840' }} />
        <em>astha.js</em>
      </div>
      <pre>
<span className="c">// A little about me</span>{'\n'}
<span className="k">const</span> <span className="v">developer</span> = {'{'}{'\n'}
{'  '}name: <span className="s">&quot;Astha Ankola&quot;</span>,{'\n'}
{'  '}education: <span className="s">&quot;B.Tech Computer Engineering&quot;</span>,{'\n'}
{'  '}interests: [{'\n'}
{'    '}<span className="s">&quot;Full-Stack Development&quot;</span>,{'\n'}
{'    '}<span className="s">&quot;Data Structures &amp; Algorithms&quot;</span>,{'\n'}
{'    '}<span className="s">&quot;Problem Solving&quot;</span>{'\n'}
{'  '}],{'\n'}
{'  '}mindset: <span className="s">&quot;Always Learning&quot;</span>{'\n'}
{'}'};
      </pre>
      <div className="ready">{READY.slice(0, n)}<span className="cur" /></div>
    </div>
  )
}
