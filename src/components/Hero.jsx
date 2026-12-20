import { FiArrowDownRight } from 'react-icons/fi'
import SocialLinks from './SocialLinks'
import CodeWindow from './CodeWindow'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="hero" className="wrap">
      <Reveal className="intro">
        <p className="handwriting">Hi, I’m</p>
        <h1>Kritika<br />Choubey<span>.</span></h1>
        <p className="summary">
          I’m a <strong>Software Automation Trainee</strong> at <a href="#experience">Cisco</a>.
          I build full-stack web apps and AI tools for developers.
        </p>
        <Reveal className="actions" delay={0.15}>
          <a className="button" href="#projects">View projects <FiArrowDownRight /></a>
          <SocialLinks />
        </Reveal>
      </Reveal>
      <CodeWindow />
    </section>
  )
}
