import { SiCisco } from 'react-icons/si'
import Reveal from './Reveal'

const EXPERIENCES = [
  {
    company: 'Cisco',
    role: 'Software Automation Trainee',
    period: 'Sep 2026 – Present',
    logo: <SiCisco color="#007da9" size={46} />,
  },
  {
    company: 'Oasis InfoByte',
    role: 'Full Stack Developer Intern',
    period: 'May 2024 – Jul 2024',
    location: 'Remote',
    logo: <img src="/logos/oasis.jpg" alt="" />,
    tech: ['React.js', 'Material UI', 'Express.js', 'Axios', 'MVEL', 'OAuth2', 'MySQL'],
    bullets: [
      'Built a configuration portal with OAuth2 authentication and CORS-aware routing for internal APIs.',
      'Replaced static configurations in MySQL with an MVEL rule engine that generates values on demand.',
      'Gave the operations team a self-service interface to create, update and deploy rules.',
    ],
  },
  {
    company: 'Salesforce',
    role: 'Salesforce Developer Intern',
    period: 'Aug 2023 – Oct 2023',
    location: 'Virtual',
    logo: <img src="/logos/salesforce.png" alt="" />,
    tech: ['Salesforce CRM', 'Apex', 'SOQL', 'Flow Builder', 'Trailhead'],
    bullets: [
      'Built a CRM solution with custom objects, validation rules and automated workflows.',
      'Earned over 80 Trailhead badges, including the Salesforce Developer Superbadge.',
    ],
  },
  {
    company: 'LNCT Bhopal',
    role: 'B.Tech in Computer Science & Engineering',
    period: '2021 – 2025',
    location: 'Bhopal, India',
    logo: <img src="/logos/lnct.jpg" alt="" />,
    tech: ['CGPA 8.3 / 10'],
    bullets: [
      'Studied data structures, algorithms, database systems, object-oriented programming and operating systems.',
      'Built MERN applications that integrate third-party APIs and AI services.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="band">
      <div className="wrap section-space">
        <h2>Experience &amp; education<span>.</span></h2>
        {EXPERIENCES.map((item, index) => (
          <Reveal as="article" key={item.company} className="job" delay={index * .06}>
            <div className="logo" aria-hidden="true">{item.logo}</div>
            <div className="job-heading">
              <h3>{item.role}</h3>
              <p>{item.company}{item.location && <span> · {item.location}</span>}</p>
            </div>
            <p className="period">{item.period}</p>
            {item.bullets && (
              <details>
                <summary>{item.company === 'LNCT Bhopal' ? 'Coursework & grades' : 'What I worked on'}</summary>
                <ul className="bullets">
                  {item.bullets.map(text => <li key={text}>{text}</li>)}
                </ul>
                <p className="tools">{item.tech.join(' · ')}</p>
              </details>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
