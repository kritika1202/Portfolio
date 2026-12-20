import { FiAward } from 'react-icons/fi'
import Reveal from './Reveal'
import { SiJavascript, SiReact, SiNodedotjs, SiMongodb, SiPython, SiGit } from 'react-icons/si'

const STACK = [
  { name: 'JavaScript', Icon: SiJavascript, color: '#f7df1e' },
  { name: 'React', Icon: SiReact, color: '#109dc3' },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#418c3c' },
  { name: 'MongoDB', Icon: SiMongodb, color: '#199745' },
  { name: 'Python', Icon: SiPython, color: '#316da3' },
  { name: 'Git', Icon: SiGit, color: '#ee5034' },
]

const CERTIFICATIONS = [
  { org: 'Cisco', title: 'CCNA — Cisco Certified Network Associate' },
  { org: 'Wipro TalentNext', title: 'Java Full Stack' },
  { org: 'Infosys Springboard', title: 'Programming in Java' },
  { org: 'Infosys Springboard', title: 'Web Development (HTML, CSS, JS)' },
]

export default function About() {
  return (
    <section id="about" className="wrap">
      <div className="stack">
        <h2>Tech stack</h2>
        <ul>
          {STACK.map(({ name, Icon, color }, index) => (
            <Reveal as="li" key={name} delay={index * .08}>
              <Icon aria-hidden="true" style={{ color }} />
              {name}
            </Reveal>
          ))}
        </ul>
      </div>
      <Reveal className="section-space split">
        <div>
          <h2>About me<span>.</span></h2>
          <p>
            I’m a full-stack developer based in Bengaluru, India. I studied Computer Science
            and Engineering at LNCT Bhopal and now work in software automation at Cisco.
          </p>
          <p>
            I like building tools that take repetitive work off someone’s plate. At Oasis
            InfoByte, I built a portal so the operations team could change configuration
            rules themselves. With PRInsight, I brought that same idea to code reviews.
          </p>
          <p>Outside of code, I play basketball, sketch, sing, dance and cook.</p>
          <details>
            <summary>More skills</summary>
            <p>Java, HTML5, CSS3, Tailwind CSS, Redux, Express.js, MySQL and Postman</p>
          </details>
        </div>
        <div className="certifications">
          <h3>Certifications</h3>
          <ul>
            {CERTIFICATIONS.map(({ org, title }) => (
              <li key={title}>
                <FiAward aria-hidden="true" />
                <div>{title}<small>{org}</small></div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
