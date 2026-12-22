import { useEffect, useState } from 'react'
import githubData from './assets/github.json'
import './app.scss'

const navItems = [
  ['01', 'Home', 'home'],
  ['02', 'About', 'about'],
  ['03', 'Work', 'work'],
  ['04', 'Contact', 'contact']
]

const skills = [
  'HTML & CSS',
  'JavaScript',
  'React',
  'Node.js',
  'Express.js',
  'SQL / Databases',
  'Git & GitHub',
  'REST APIs'
]

const services = [
  ['01', 'Frontend', 'Responsive interfaces with thoughtful motion and clean component structure.'],
  ['02', 'Backend', 'Reliable REST APIs, routing, middleware and server-side application logic.'],
  ['03', 'Full-Stack', 'Complete web products connecting polished interfaces to scalable services.'],
  ['04', 'Database', 'Structured application data, SQL workflows and dependable CRUD systems.']
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      setTime(new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZoneName: 'short'
      }).format(new Date()))
    }

    updateTime()
    const timer = window.setInterval(updateTime, 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const sections = navItems.map(([, , id]) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-35% 0px -55%', threshold: 0 })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="neon-site">
      <header className="neo-nav">
        <button className="neo-brand" type="button" onClick={() => scrollTo('home')} aria-label="Go to home">
          <span className="brand-mark">MK</span>
          <span><strong>MD KASIF KAMAL</strong><small>FULL-STACK DEVELOPER</small></span>
        </button>

        <nav className={menuOpen ? 'neo-links open' : 'neo-links'} aria-label="Primary navigation">
          {navItems.map(([number, label, id]) => (
            <button
              type="button"
              className={activeSection === id ? 'active' : ''}
              key={id}
              onClick={() => scrollTo(id)}
            >
              <span>{number}</span>{label}
            </button>
          ))}
        </nav>

        <div className="neo-nav-right">
          <time>{time}</time>
          <button className="menu-button" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <i /><i />
          </button>
        </div>
      </header>

      <main>
        <section className="neo-hero" id="home">
          <div className="hero-index">PORTFOLIO / 2026</div>
          <div className="hero-kicker"><i /> AVAILABLE FOR OPPORTUNITIES</div>
          <h1>
            <span>MD KASIF</span>
            <em>KAMAL</em>
          </h1>
          <div className="hero-bottom">
            <p>Full-Stack Web Developer creating responsive interfaces, reliable APIs and practical digital products.</p>
            <button type="button" onClick={() => scrollTo('work')}>EXPLORE WORK <b>↗</b></button>
          </div>
          <div className="hero-orbit" aria-hidden="true"><span>SCROLL&nbsp;&nbsp;—&nbsp;&nbsp;DISCOVER</span></div>
        </section>

        <section className="ticker" aria-label="Skills ticker">
          <div>
            <span>HTML / CSS</span><i>✦</i><span>REACT</span><i>✦</i><span>NODE.JS</span><i>✦</i>
            <span>EXPRESS</span><i>✦</i><span>SQL</span><i>✦</i><span>FULL-STACK</span><i>✦</i>
            <span>HTML / CSS</span><i>✦</i><span>REACT</span><i>✦</i><span>NODE.JS</span><i>✦</i>
          </div>
        </section>

        <section className="neo-about" id="about">
          <div className="section-label"><span>02</span><p>ABOUT / PROFILE</p></div>
          <div className="about-layout">
            <div className="about-photo">
              <img src={`${import.meta.env.BASE_URL}kasif-about-photo.png`} alt="Md Kasif Kamal" />
              <div className="photo-note">BASED IN INDIA<br />WORKING WORLDWIDE</div>
            </div>
            <div className="about-copy">
              <p className="overline">ENGINEERING WITH INTENT</p>
              <h2>I turn ideas into<br /><em>working products.</em></h2>
              <p>I am a motivated and detail-oriented web developer focused on responsive interfaces, REST APIs and maintainable code. I enjoy the complete process—from shaping a clean user experience to building the server and database behind it.</p>
              <div className="about-stats">
                <div><strong>02</strong><span>Featured projects</span></div>
                <div><strong>08+</strong><span>Core technologies</span></div>
                <div><strong>∞</strong><span>Curiosity to learn</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="neo-skills">
          <div className="skills-heading">
            <div className="section-label light"><span>03</span><p>CAPABILITIES</p></div>
            <h2>TOOLS I WORK<br />WITH <em>DAILY</em></h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-row" key={skill}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{skill}</strong>
                <i>↗</i>
              </div>
            ))}
          </div>
        </section>

        <section className="neo-services">
          <div className="section-label"><span>04</span><p>SERVICES</p></div>
          <h2>WHAT I CAN<br /><em>BUILD</em> FOR YOU</h2>
          <div className="service-grid">
            {services.map(([number, title, copy]) => (
              <article key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <b>↗</b>
              </article>
            ))}
          </div>
        </section>

        <section className="neo-work" id="work">
          <div className="work-head">
            <div className="section-label light"><span>05</span><p>SELECTED WORK</p></div>
            <h2>FEATURED<br /><em>PROJECTS</em></h2>
          </div>
          <div className="project-list">
            {githubData.map((project, index) => (
              <article className="project-row" key={project.id}>
                <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
                <a className="project-image" href={project.demoLink || project.repoLink} target="_blank" rel="noreferrer">
                  <img src={`${import.meta.env.BASE_URL}${project.image.replace(/^\/+/, '')}`} alt="" />
                </a>
                <div className="project-copy">
                  <p>{project.tags.join(' / ')}</p>
                  <h3>{project.title}</h3>
                  <span>{project.description}</span>
                  <div>
                    <a href={project.repoLink} target="_blank" rel="noreferrer">VIEW CODE ↗</a>
                    {project.demoLink && <a href={project.demoLink} target="_blank" rel="noreferrer">LIVE SITE ↗</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="neo-contact" id="contact">
          <div className="contact-top">
            <div className="section-label light"><span>06</span><p>CONTACT</p></div>
            <p>HAVE A PROJECT<br />IN MIND?</p>
          </div>
          <a className="contact-email" href="mailto:mohkasifkamal680@gmail.com">
            LET&apos;S WORK<br /><em>TOGETHER.</em>
            <span>↗</span>
          </a>
          <div className="contact-links">
            <a href="https://github.com/MdKasifKamal" target="_blank" rel="noreferrer">GITHUB ↗</a>
            <a href="https://www.linkedin.com/in/md-kasif-kamal-16b515326/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
            <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer">RÉSUMÉ ↗</a>
          </div>
        </section>
      </main>

      <footer className="neo-footer">
        <strong>MD KASIF KAMAL</strong>
        <span>© {new Date().getFullYear()}</span>
        <button type="button" onClick={() => scrollTo('home')}>BACK TO TOP ↑</button>
      </footer>
    </div>
  )
}

export default App
