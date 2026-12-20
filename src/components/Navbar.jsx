import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'

const LINKS = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('hero')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 250, damping: 35 })

  useEffect(() => {
    const sections = document.querySelectorAll('main > section')
    function updateSection() {
      const current = Array.from(sections).findLast(section => section.getBoundingClientRect().top <= 110)
      setActive(current?.id ?? 'hero')
    }
    updateSection()
    window.addEventListener('scroll', updateSection, { passive: true })
    return () => window.removeEventListener('scroll', updateSection)
  }, [])

  return (
    <header onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }} onKeyDown={event => {
      if (event.key === 'Escape') setOpen(false)
    }}>
      <nav className="wrap" aria-label="Main navigation">
        <a href="#hero" className="brand" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" width="34" height="34" alt="" />
          Kritika
        </a>
        <button className="menu-toggle" aria-label="Toggle menu" aria-controls="nav-links"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <div id="nav-links" className={open ? 'nav-links open' : 'nav-links'}>
          {LINKS.map(({ label, id }) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}>
              {label}
              {active === id && <motion.span className="underline-mark" layoutId="active-link" />}
            </a>
          ))}
        </div>
        <a className="button talk" href="#connect" onClick={() => setOpen(false)}>
          Let’s talk <FiArrowUpRight />
        </a>
      </nav>
      <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: progress }} />
    </header>
  )
}
