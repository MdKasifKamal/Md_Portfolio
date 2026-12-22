import { useEffect, useRef, useState } from 'react'
import githubData from './assets/github.json'
import DateTime from './components/DateTime'
import FireCursor from './components/FireCursor'
import './app.scss'

const education = [
  {
    period: '2022 — 2025',
    role: 'Bachelor of Computer Applications',
    company: 'Lovely Professional University',
    copy: 'CGPA: 6.32. Built a foundation in programming, web development, databases, and data structures.'
  }
]

const assistantReply = (question) => {
  const text = question.toLowerCase()

  if (text.includes('html') || text.includes('css')) {
    return 'HTML & CSS: Kasif creates responsive, accessible layouts with semantic HTML and modern CSS, including Flexbox, Grid, responsive breakpoints, component styling and clean visual structure.'
  }
  if (text.includes('javascript')) {
    return 'JavaScript: Kasif uses JavaScript for dynamic browser behavior, DOM interactions, application logic, API data handling and efficient frontend functionality.'
  }
  if (text.includes('react')) {
    return 'React: Kasif builds component-based interfaces, reusable UI sections, stateful interactions and manageable application flows using React hooks and modern JavaScript.'
  }
  if (text.includes('node')) {
    return 'Node.js: Kasif develops backend services and REST APIs with JavaScript, including server routes, request handling, application logic and database integration.'
  }
  if (text.includes('express')) {
    return 'Express.js: Kasif creates modular REST API routes and middleware for authentication, validation, CRUD operations and structured backend applications.'
  }
  if (text.includes('sql') || text.includes('database')) {
    return 'SQL / Databases: Kasif structures application data, writes SQL queries and works with database concepts for reliable CRUD workflows and application data access.'
  }
  if (text.includes('project') || text.includes('work')) {
    return 'Kasif has built a Node.js and Express REST API for Movie Store and an HTML/CSS Amazon homepage clone. Both projects are listed in the Projects section.'
  }
  if (text.includes('skill') || text.includes('stack') || text.includes('tech')) {
    return 'Kasif’s skills: HTML & CSS, JavaScript, React, Node.js, Express.js and SQL / Databases. Supporting tools include Python, prompt engineering, LLMs, RAG, Git, GitHub, VS Code and Postman.'
  }
  if (text.includes('experience') || text.includes('role') || text.includes('fresher')) {
    return 'Kasif is an entry-level web developer and fresher. He has hands-on project experience in frontend and backend development and is open to junior opportunities.'
  }
  if (text.includes('contact') || text.includes('hire') || text.includes('email')) {
    return 'Kasif is available for junior full-time, internship, and remote opportunities. Email mohkasifkamal680@gmail.com or call +91 8092406522.'
  }
  if (text.includes('resume') || text.includes('cv')) {
    return 'His resume is available through the Download résumé link in the hero section.'
  }
  return 'I can tell you about Kasif’s projects, technical skills, education, resume, and availability. What would you like to know?'
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [musicOpen, setMusicOpen] = useState(false)
  const [assistantInput, setAssistantInput] = useState('')
  const [activeSection, setActiveSection] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [projectFilter, setProjectFilter] = useState('All')
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hi, I’m Kasif’s portfolio assistant. Ask me about his skills, projects, education, or availability.' }
  ])
  const chatEndRef = useRef(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, assistantOpen])

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0)
    }

    const sections = ['home', 'about', 'skills', 'services', 'work', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-20% 0px -55%', threshold: [0.05, 0.25, 0.5] })

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('revealed')
      })
    }, { threshold: 0.14 })

    sections.forEach((section) => sectionObserver.observe(section))
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element))
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      sectionObserver.disconnect()
      revealObserver.disconnect()
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const sendMessage = (event) => {
    event?.preventDefault()
    const question = assistantInput.trim()
    if (!question) return
    setMessages((current) => [...current, { from: 'user', text: question }])
    setAssistantInput('')
    window.setTimeout(() => {
      setMessages((current) => [...current, { from: 'ai', text: assistantReply(question) }])
    }, 350)
  }

  const askAssistant = (question) => {
    setAssistantOpen(true)
    setAssistantInput(question)
  }

  const filteredProjects = githubData.filter((project) => {
    if (projectFilter === 'All') return true
    const tags = project.tags.join(' ').toLowerCase()
    if (projectFilter === 'Frontend') return tags.includes('html') || tags.includes('css') || tags.includes('react')
    if (projectFilter === 'Backend') return tags.includes('node') || tags.includes('express') || tags.includes('api')
    return true
  })

  return (
    <div className="portfolio">
      <FireCursor />
      <div className="scroll-progress" aria-hidden="true"><i style={{ width: `${scrollProgress}%` }} /></div>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Kamal portfolio home">
          <span className="code-brand">&lt;/&gt;</span>
          <div>
            <strong>MERN Stack Developer</strong>
            <small>Md Kasif Kamal</small>
          </div>
        </a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary navigation">
          {['home', 'about', 'services', 'work', 'contact'].map((section) => (
            <button className={activeSection === section ? 'active' : ''} type="button" key={section} onClick={() => scrollTo(section)}>
              {section === 'work' ? 'Projects' : section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </nav>
        <div className="topbar-actions">
          <div className="topbar-clock" aria-label="Current date and time"><DateTime /></div>
          <button
            className={musicOpen ? 'music-toggle active' : 'music-toggle'}
            type="button"
            aria-expanded={musicOpen}
            aria-label="Toggle music player"
            onClick={() => setMusicOpen(!musicOpen)}
          >
            <span aria-hidden="true">♪</span>
          </button>
          <button className="topbar-cta" type="button" onClick={() => scrollTo('contact')}>Hire Me <span>↗</span></button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="kicker"><span /> I’m a Web Developer</p>
              <h1>Hi, I’m <em>Kasif</em><br />I build things for the web.</h1>
              <p className="hero-intro">Motivated and detail-oriented Web Developer specializing in responsive interfaces, REST APIs and clean, maintainable code with HTML, CSS, JavaScript, React, Node.js and Express.</p>
              <div className="hero-actions">
                <button type="button" className="primary" onClick={() => scrollTo('work')}>View My Work <span>↗</span></button>
                <a className="text-link" href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer">Download CV <span>↓</span></a>
              </div>
              <div className="tech-row" aria-label="Technology skills">
                <span>HTML</span><span>CSS</span><span>JS</span><span>React</span><span>Node</span><span>SQL</span>
              </div>
            </div>
            <div className="hero-visual" aria-label="Developer profile">
              <div className="portrait-frame">
                <img src={`${import.meta.env.BASE_URL}kasif-profile.jpg`} alt="Md Kasif Kamal" />
              </div>
              <div className="profile-console">
                <span className="console-dot" />
                <small>Kasif.dev — status</small>
                <strong>Available for work</strong>
                <p>Junior developer<br />Remote / India</p>
              </div>
            </div>
          </div>
          <div className="hero-meta">
            <div><small>BASED IN</small><strong>India · Remote</strong></div>
            <div><small>STATUS</small><strong>Fresher · Open to work</strong></div>
            <div><small>FOCUS</small><strong>React · Node · Express · SQL</strong></div>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading reveal">
            <div>
              <p className="kicker dark"><span /> Portfolio</p>
              <h2>Recent Projects</h2>
            </div>
            <p>Real-world projects built with modern frontend and backend technologies.</p>
          </div>
          <div className="project-filters reveal" aria-label="Filter projects">
            {['All', 'Frontend', 'Backend'].map((filter) => (
              <button className={projectFilter === filter ? 'active' : ''} type="button" key={filter} onClick={() => setProjectFilter(filter)}>{filter}</button>
            ))}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project, index) => (
              <article
                className={`project-card project-${index + 1}`}
                key={`${projectFilter}-${project.id}`}
                style={{ '--project-delay': `${index * 90}ms` }}
              >
                <div className="project-image">
                  <img src={project.image.startsWith('/') ? `${import.meta.env.BASE_URL}${project.image.slice(1)}` : project.image} alt="" />
                  <span>0{index + 1}</span>
                </div>
                <div className="project-info">
                  <p>{project.tags.slice(0, 3).join(' / ')}</p>
                  <h3>{project.title}</h3>
                  <div className="project-links">
                    {project.demoLink && <a href={project.demoLink} target="_blank" rel="noreferrer">View project ↗</a>}
                    <a href={project.repoLink} target="_blank" rel="noreferrer">Repository ↗</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-title">
            <p className="kicker dark"><span /> About Me</p>
            <h2>Engineering with intention.</h2>
          </div>
          <div className="about-grid reveal">
            <div className="about-photo">
              <img src={`${import.meta.env.BASE_URL}kasif-profile.jpg`} alt="Md Kasif Kamal" />
            </div>
            <div className="about-copy">
              <h3>Web developer focused on practical digital products.</h3>
              <p>I’m a motivated and detail-oriented web developer with hands-on experience across frontend and backend technologies. I enjoy writing clean code, testing APIs and solving real-world problems.</p>
              <p>I work with HTML, CSS, JavaScript, Bootstrap, React, Node.js, Express, PHP and SQL, and use Git, GitHub and Postman for development and API testing.</p>
              <a className="gradient-button" href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer">Download Resume ↓</a>
            </div>
          </div>
          <div className="experience reveal">
            {education.map((item) => (
              <article key={item.period}>
                <span>{item.period}</span>
                <div>
                  <h3>{item.role}</h3>
                  <strong>{item.company}</strong>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section section" id="skills">
          <div className="reference-heading reveal">
            <h2>Skills &amp; Technologies</h2>
            <p>I work with modern tools and technologies to build responsive and efficient web applications.</p>
          </div>
          <div className="skill-card-grid">
            {[
              ['{}', 'HTML & CSS', 'Creating responsive, accessible and clean layouts with modern styling.'],
              ['JS', 'JavaScript', 'Writing efficient browser and application logic for dynamic experiences.'],
              ['⚛', 'React', 'Building component-based interfaces and manageable application state.'],
              ['N', 'Node.js', 'Developing backend services and REST APIs with JavaScript.'],
              ['Ex', 'Express.js', 'Creating modular, secure and scalable server routes and middleware.'],
              ['DB', 'SQL / Databases', 'Structuring data and writing queries for reliable applications.']
            ].map(([icon, name, copy]) => (
              <article className="technology-card reveal" key={name}>
                <div className="technology-icon">{icon}</div>
                <h3>{name}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section section" id="services">
          <div className="reference-heading reveal">
            <h2>Services I Provide</h2>
            <p>I offer development services focused on fast, modern and user-friendly digital experiences.</p>
          </div>
          <div className="services-grid">
            {[
              ['&lt;/&gt;', 'Full-Stack Web Development', 'End-to-end web applications using React, Node.js, Express and databases.'],
              ['▦', 'Frontend Development', 'Fast, responsive and accessible interfaces built with HTML, CSS and React.'],
              ['API', 'Backend & API Development', 'Secure REST APIs, modular routes and efficient server-side logic.'],
              ['DB', 'Database Design', 'Structured SQL and MongoDB data models with reliable queries.'],
              ['AUTH', 'Authentication', 'Login systems, protected routes and role-based access.'],
              ['UI', 'Responsive UI', 'Pixel-conscious layouts optimized for desktop and mobile.'],
              ['↗', 'Performance', 'Code and asset improvements for faster web experiences.'],
              ['☁', 'Deployment', 'Project setup, hosting configuration and production readiness.']
            ].map(([icon, name, copy]) => (
              <article className="service-card reveal" key={name}>
                <div className="service-icon">{icon}</div>
                <h3>{name}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="reference-heading reveal">
            <h2>Contact Us</h2>
            <p>Have a project in mind? Let’s connect and discuss how I can help bring your idea to life.</p>
          </div>
          <div className="contact-layout reveal">
            <div className="contact-info">
              <h3>Get in touch today</h3>
              <p>I’m always open to discussing new projects, creative ideas or opportunities.</p>
              <a href="mailto:mohkasifkamal680@gmail.com">✉ mohkasifkamal680@gmail.com</a>
              <a href="tel:+918092406522">☎ +91 8092406522</a>
              <a href="https://www.linkedin.com/in/md-kasif-kamal-16b515326/" target="_blank" rel="noreferrer">in linkedin.com/in/md-kasif-kamal-16b515326</a>
              <a href="https://github.com/MdKasifKamal" target="_blank" rel="noreferrer">⌘ github.com/MdKasifKamal</a>
              <span>⌖ India / Remote</span>
            </div>
            <form className="contact-form" onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              window.location.href = `mailto:mohkasifkamal680@gmail.com?subject=${encodeURIComponent(data.get('subject') || 'Portfolio enquiry')}&body=${encodeURIComponent(`${data.get('message') || ''}\n\nFrom: ${data.get('name')} (${data.get('email')})\nPhone: ${data.get('phone') || 'N/A'}`)}`
            }}>
              <label>Name<input name="name" required placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" required placeholder="example@email.com" /></label>
              <label>Phone<input name="phone" placeholder="+91..." /></label>
              <label>Subject<input name="subject" placeholder="Project subject" /></label>
              <label className="message-field">Message<textarea name="message" required placeholder="Please type your message here..." /></label>
              <button type="submit" className="gradient-button">Send message</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home">
          <img src={`${import.meta.env.BASE_URL}kasif-profile.jpg`} alt="" />
          <div><strong>Md Kasif Kamal</strong><span>Web Developer</span></div>
        </a>
        <p>© {new Date().getFullYear()} Md Kasif Kamal. Built with purpose.</p>
        <div className="footer-links">
          <a href="#home">Back to top ↑</a>
          <a href="https://github.com/MdKasifKamal" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/md-kasif-kamal-16b515326/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </footer>

      {musicOpen && (
        <aside className="music-player" aria-label="Music player">
          <div className="music-player-head">
            <div><span>♪</span><strong>Now Playing</strong></div>
            <button type="button" onClick={() => setMusicOpen(false)} aria-label="Close music player">×</button>
          </div>
          <iframe
            title="Spotify music player"
            src="https://open.spotify.com/embed/playlist/37i9dQZF1DX14CbVHtvHRB?utm_source=generator&theme=0"
            width="100%"
            height="352"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </aside>
      )}

      <div className="floating-assistant-dock">
        <button
          className={musicOpen ? 'floating-music-toggle active' : 'floating-music-toggle'}
          type="button"
          onClick={() => setMusicOpen(!musicOpen)}
          aria-expanded={musicOpen}
          aria-label="Toggle music player"
        >
          ♪
        </button>
        <button className={assistantOpen ? 'assistant-toggle open' : 'assistant-toggle'} type="button" onClick={() => setAssistantOpen(!assistantOpen)} aria-expanded={assistantOpen} aria-label="Toggle portfolio AI assistant">
          <span className="spark">✦</span>
          <span className="assistant-label">Ask AI</span>
        </button>
      </div>
      {assistantOpen && (
        <aside className="assistant" aria-label="Portfolio AI assistant">
          <div className="assistant-head">
            <div><span className="assistant-icon">✦</span><div><strong>Portfolio AI</strong><small>Local portfolio assistant</small></div></div>
            <button type="button" onClick={() => setAssistantOpen(false)} aria-label="Close assistant">×</button>
          </div>
          <div className="chat">
            {messages.map((message, index) => (
              <div className={`message ${message.from}`} key={`${message.from}-${index}`}>{message.text}</div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <form onSubmit={sendMessage}>
            <input value={assistantInput} onChange={(event) => setAssistantInput(event.target.value)} placeholder="Ask about projects, skills..." aria-label="Message portfolio AI" />
            <button type="submit" aria-label="Send message">↑</button>
          </form>
          <div className="assistant-suggestions">
            <button type="button" onClick={() => askAssistant('Tell me about HTML and CSS')}>HTML/CSS</button>
            <button type="button" onClick={() => askAssistant('Tell me about React')}>React</button>
            <button type="button" onClick={() => askAssistant('Tell me about Node.js and Express')}>Node/Express</button>
            <button type="button" onClick={() => askAssistant('Tell me about SQL and databases')}>SQL/DB</button>
            <button type="button" onClick={() => askAssistant('Tell me about his projects')}>Projects</button>
          </div>
        </aside>
      )}
    </div>
  )
}

export default App
