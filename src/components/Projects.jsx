import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { PROJECTS } from '../projects'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section id="projects" className="wrap section-space">
      <div className="section-heading">
        <h2>Featured projects<span>.</span></h2>
        <a className="text-link" href="https://github.com/kritika1202" target="_blank" rel="noreferrer">
          All projects on GitHub <FiArrowUpRight />
        </a>
      </div>
      <div className="split">
        {PROJECTS.map((project, index) => (
          <Reveal as="article" className="project" key={project.title} delay={index * .12}>
            <motion.a className="preview" whileTap={{ scale: .98 }} href={project.live} target="_blank" rel="noreferrer"
              aria-label={'Open ' + project.title}>
              <img src={project.image} alt="" fetchPriority="low" />
            </motion.a>
            <div className="project-name">
              <h3>{project.title}</h3>
              <small>{project.year}</small>
            </div>
            <p>{project.description}</p>
            <p className="tools">{project.tech}</p>
            <div className="project-links">
              <a className="text-link" href={project.live} target="_blank" rel="noreferrer"
                aria-label={project.title + ' live demo'}>
                Live demo <FiArrowUpRight />
              </a>
              <a className="text-link" href={project.github} target="_blank" rel="noreferrer"
                aria-label={project.title + ' source on GitHub'}>
                <FiGithub /> Source code
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
