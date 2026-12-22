import { useEffect, useState } from 'react'
import githubData from './assets/github.json'
import './app.scss'

const navigation = [
  ['01', 'Home', 'home'],
  ['02', 'About', 'about'],
  ['03', 'Expertise', 'expertise'],
  ['04', 'Work', 'work'],
  ['05', 'Credentials', 'credentials'],
  ['06', 'Contact', 'contact']
]

const capabilities = [
  ['01', 'Frontend Development', 'HTML, CSS, JavaScript, Bootstrap and React.js'],
  ['02', 'Backend Development', 'Node.js and Express.js, REST APIs and modular application logic'],
  ['03', 'Data & Databases', 'SQL, data modeling and reliable CRUD workflows'],
  ['04', 'AI & Prompt Workflows', 'Prompt engineering, LLM workflows and RAG concepts'],
  ['05', 'Developer Tooling', 'Git, GitHub, VS Code and Postman'],
  ['06', 'Problem Solving', 'Data structures and algorithms using JavaScript']
]

const highlights = [
  ['2022—2025', 'BCA', 'Lovely Professional University', 'CGPA 6.32'],
  ['Frontend', 'HTML / CSS', 'JavaScript / React', 'Bootstrap'],
  ['Backend', 'Node.js', 'Express.js', 'REST APIs'],
  ['AI', 'Prompt Engineering', 'LLMs', 'RAG']
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = navigation.map(([, , id]) => document.getElementById(id)).filter(Boolean)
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
    <div className="classic-site">
      <header className="classic-nav">
        <button className="classic-brand" type="button" onClick={() => scrollTo('home')} aria-label="Return to home">
          <span>MK</span>
          <div><strong>Md Kasif Kamal</strong><small>Web Developer</small></div>
        </button>

        <nav className={menuOpen ? 'classic-links open' : 'classic-links'} aria-label="Primary navigation">
          {navigation.map(([number, label, id]) => (
            <button
              className={activeSection === id ? 'active' : ''}
              type="button"
              key={id}
              onClick={() => scrollTo(id)}
            >
              <small>{number}</small>{label}
            </button>
          ))}
        </nav>

        <button className="classic-menu" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <i /><i />
        </button>
      </header>

      <main>
        <section className="classic-hero" id="home">
          <div className="hero-edition">PORTFOLIO · 2026</div>
          <p className="hero-status"><i /> AVAILABLE FOR OPPORTUNITIES</p>
          <h1><span>MD KASIF</span><em>KAMAL</em></h1>
          <div className="hero-rule" />
          <div className="hero-details">
            <p>Web Developer crafting responsive interfaces, dependable APIs and thoughtful digital products.</p>
            <div className="hero-actions">
              <button type="button" onClick={() => scrollTo('work')}>Selected work <span>↗</span></button>
              <a href={`${import.meta.env.BASE_URL}Md-Kasif%20resume.pdf`} target="_blank" rel="noreferrer">View résumé <span>↓</span></a>
            </div>
          </div>
          <div className="hero-portrait">
            <img src={`${import.meta.env.BASE_URL}kasif-about-photo.png`} alt="Md Kasif Kamal" />
          </div>
        </section>

        <div className="classic-ticker" aria-label="Professional disciplines">
          <div>
            <span>WEB DEVELOPMENT</span><i>✦</i><span>REACT</span><i>✦</i><span>NODE.JS</span><i>✦</i>
            <span>LLM WORKFLOWS</span><i>✦</i><span>PROMPT ENGINEERING</span><i>✦</i><span>RAG</span><i>✦</i>
            <span>WEB DEVELOPMENT</span><i>✦</i><span>REACT</span><i>✦</i><span>NODE.JS</span><i>✦</i>
          </div>
        </div>

        <section className="classic-about" id="about">
          <div className="section-index"><span>02</span><p>About / Profile</p></div>
          <div className="about-editorial">
            <div className="about-heading">
              <p>Developer / India</p>
              <h2>Purposeful code.<br /><em>Practical products.</em></h2>
            </div>
            <div className="about-body">
              <p className="drop-cap">Motivated and detail-oriented Web Developer with hands-on experience building responsive applications using HTML, CSS, JavaScript, React.js, Node.js, Express.js, PHP, SQL and Bootstrap.</p>
              <p>I enjoy taking ideas from interface to implementation—writing maintainable code, designing practical application flows, testing APIs with Postman and using Git/GitHub for dependable collaboration and version control.</p>
              <p>I also work with prompt engineering, LLM workflows and RAG concepts, combining modern AI tooling with disciplined software fundamentals.</p>
            </div>
          </div>
          <div className="classic-highlights">
            {highlights.map(([lead, line1, line2, line3]) => (
              <article key={lead}>
                <small>{lead}</small>
                <strong>{line1}</strong>
                <p>{line2}<br />{line3}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="classic-expertise" id="expertise">
          <div className="expertise-head">
            <div className="section-index inverse"><span>03</span><p>Expertise</p></div>
            <h2>How I turn<br /><em>requirements into reality.</em></h2>
          </div>
          <div className="capability-list">
            {capabilities.map(([number, title, copy]) => (
              <article key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <i>↗</i>
              </article>
            ))}
          </div>
        </section>

        <section className="classic-work" id="work">
          <div className="section-index"><span>04</span><p>Selected Work</p></div>
          <div className="work-title">
            <h2>Selected<br /><em>Projects</em></h2>
            <p>A focused collection of frontend and backend work built around practical use cases and maintainable architecture.</p>
          </div>
          <div className="project-list">
            {githubData.map((project, index) => (
              <article className="classic-project" key={project.id}>
                <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
                <a className="project-image" href={project.demoLink || project.repoLink} target="_blank" rel="noreferrer">
                  <img src={`${import.meta.env.BASE_URL}${project.image.replace(/^\/+/, '')}`} alt="" />
                </a>
                <div className="project-content">
                  <p>{project.tags.join(' · ')}</p>
                  <h3>{project.title}</h3>
                  <span>{project.description}</span>
                  <div className="project-links">
                    <a href={project.repoLink} target="_blank" rel="noreferrer">View repository ↗</a>
                    {project.demoLink && <a href={project.demoLink} target="_blank" rel="noreferrer">Live project ↗</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="classic-credentials" id="credentials">
          <div className="section-index inverse"><span>05</span><p>Credentials</p></div>
          <div className="credential-layout">
            <div className="credential-heading">
              <h2>Education &amp;<br /><em>Recognition</em></h2>
              <p>Academic and professional documents, profiles and certification records.</p>
            </div>
            <div className="credential-cards">
              <a href={`${import.meta.env.BASE_URL}certificate-BCA.pdf`} target="_blank" rel="noreferrer">
                <small>ACADEMIC RECORD</small><strong>BCA Transcript</strong><p>Lovely Professional University · 2022–2025</p><b>Open PDF ↗</b>
              </a>
              <a href="https://www.hackerrank.com/certificates/iframe/bed09a8b27ab" target="_blank" rel="noreferrer">
                <small>VERIFIED CERTIFICATE</small><strong>HackerRank Certificate</strong><p>View the public certificate record</p><b>View certificate ↗</b>
              </a>
              <a href={`${import.meta.env.BASE_URL}Md-Kasif%20resume.pdf`} target="_blank" rel="noreferrer">
                <small>PROFESSIONAL RECORD</small><strong>Résumé</strong><p>Experience, skills and projects</p><b>Open PDF ↗</b>
              </a>
              <a href="https://github.com/MdKasifKamal" target="_blank" rel="noreferrer">
                <small>CODE PROFILE</small><strong>GitHub</strong><p>Repositories and project history</p><b>Visit profile ↗</b>
              </a>
              <a href="https://www.linkedin.com/in/md-kasif-kamal-16b515326/" target="_blank" rel="noreferrer">
                <small>PROFESSIONAL NETWORK</small><strong>LinkedIn</strong><p>Education and career profile</p><b>Visit profile ↗</b>
              </a>
            </div>
          </div>
        </section>

        <section className="classic-contact" id="contact">
          <div className="section-index"><span>06</span><p>Contact</p></div>
          <p className="contact-kicker">OPEN TO WORK · AVAILABLE REMOTELY</p>
          <a className="contact-title" href="mailto:mohkasifkamal680@gmail.com">
            LET&apos;S CREATE<br /><em>SOMETHING USEFUL.</em>
            <span>↗</span>
          </a>
          <div className="contact-footer">
            <a href="mailto:mohkasifkamal680@gmail.com">mohkasifkamal680@gmail.com</a>
            <a href="tel:+918092406522">+91 80924 06522</a>
            <div><a href="https://github.com/MdKasifKamal" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/md-kasif-kamal-16b515326/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
          </div>
        </section>
      </main>

      <footer className="classic-footer">
        <strong>MD KASIF KAMAL</strong>
        <span>© {new Date().getFullYear()}</span>
        <button type="button" onClick={() => scrollTo('home')}>Back to top ↑</button>
      </footer>
    </div>
  )
}

export default App
