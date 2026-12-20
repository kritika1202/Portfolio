import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useSpring } from 'framer-motion'
import { FiCheck, FiCopy } from 'react-icons/fi'
import { SiJavascript } from 'react-icons/si'
import { VscJson } from 'react-icons/vsc'
import { PROJECTS } from '../projects'

const profile = [
  <><b>const</b> <i>kritika</i> = {'{'}</>,
  <>  name: <em>'Kritika Choubey'</em>,</>,
  <>  role: <em>'Software Automation Trainee'</em>,</>,
  <>  company: <em>'Cisco'</em>,</>,
  <>  basedIn: <em>'Bengaluru, India'</em>,</>,
  '',
  <>  stack: [</>,
  <>    <em>'React'</em>, <em>'Node.js'</em>, <em>'MongoDB'</em>,</>,
  <>    <em>'JavaScript'</em>, <em>'Python'</em></>,
  <>  ],</>,
  <>  projects: [<em>{PROJECTS.map(p => "'" + p.title + "'").join(', ')}</em>]</>,
  '};',
  '',
  <><b>export default</b> <i>kritika</i>;</>,
]

const projects = [
  '[',
  ...PROJECTS.flatMap(({ title, category, live }, index) => [
    '  {',
    <>    "name": <em>"{title}"</em>,</>,
    <>    "type": <em>"{category}"</em>,</>,
    <>    "url":</>,
    <>    <a href={live} target="_blank" rel="noreferrer">"{live}"</a></>,
    index === PROJECTS.length - 1 ? '  }' : '  },',
  ]),
  ']',
]

const files = [
  { name: 'portfolio.js', icon: <SiJavascript color="#f9dd59" />, lines: profile },
  { name: 'projects.json', icon: <VscJson color="#81c6fc" />, lines: projects },
]

export default function CodeWindow() {
  const reduced = useReducedMotion()
  const [file, setFile] = useState(files[0])
  const [feedback, setFeedback] = useState('')
  const code = useRef(null)
  const rotateX = useSpring(0, { stiffness: 160, damping: 22 })
  const rotateY = useSpring(0, { stiffness: 160, damping: 22 })

  function tilt(event) {
    if (reduced || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    rotateY.set(((event.clientX - bounds.left) / bounds.width - .5) * 6)
    rotateX.set((.5 - (event.clientY - bounds.top) / bounds.height) * 6)
  }

  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(''), 2000)
    return () => clearTimeout(timer)
  }, [feedback])

  async function copyCode() {
    const snippet = code.current.querySelectorAll('code')
    try {
      await navigator.clipboard.writeText(Array.from(snippet, line => line.textContent).join('\n'))
      setFeedback('Copied')
    } catch {
      setFeedback('Copy unavailable')
    }
  }

  return (
    <div className="editor-area" onPointerMove={tilt} onPointerLeave={() => {
      rotateX.set(0)
      rotateY.set(0)
    }}>
      <motion.figure className="editor" initial={{ opacity: 0, y: 20 }}
        style={reduced ? {} : { rotateX, rotateY }}
        animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .45 }}>
        <figcaption>
          <span className="window-lights" aria-hidden="true" />
          <div className="files" role="group" aria-label="Code files">
            {files.map(item => (
              <button key={item.name} aria-pressed={item === file} onClick={() => {
                setFeedback('')
                setFile(item)
              }}>
                {item.icon}{item.name}
                {item === file && <motion.span className="file-mark" layoutId="selected-file" />}
              </button>
            ))}
          </div>
          <button className="copy" onClick={copyCode} aria-label="Copy code" title="Copy code">
            {feedback === 'Copied' ? <FiCheck /> : <FiCopy />}
          </button>
          <span className="copy-feedback" role="status">{feedback}</span>
        </figcaption>
        <ol id="profile-code" ref={code} key={file.name} aria-label={file.name}>
          {file.lines.map((line, index) => (
            <li key={index}>
              <motion.code
                initial={reduced ? false : { clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ delay: .08 + index * .068, duration: .2, ease: 'linear' }}>
                {line}
              </motion.code>
              {index === file.lines.length - 1 && !reduced && (
                <motion.span className="cursor" aria-hidden="true" initial={{ opacity: 0 }}
                  animate={{ opacity: [1, 1, 0, 0] }}
                  transition={{ delay: 1.2, duration: 1, repeat: 3 }} />
              )}
            </li>
          ))}
        </ol>
      </motion.figure>
    </div>
  )
}
