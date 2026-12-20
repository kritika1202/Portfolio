import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function SocialLinks() {
  return (
    <div className="socials">
      <a href="https://github.com/kritika1202" target="_blank" rel="noreferrer" aria-label="GitHub">
        <FiGithub />
      </a>
      <a href="https://linkedin.com/in/-kritika-choubey" target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <FiLinkedin />
      </a>
      <a href="mailto:kritichoubey1202@gmail.com" aria-label="Email Kritika"><FiMail /></a>
    </div>
  )
}
