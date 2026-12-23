import { useEffect, useState } from 'react'
import githubData from './assets/github.json'
import DateTime from './components/DateTime'
import './app.scss'

const navItems = [
  ['Launch', 'home'],
  ['About', 'about'],
  ['Work', 'work'],
  ['Skills', 'skills'],
  ['Milestones', 'milestones'],
  ['Contact', 'contact']
]

const skills = [
  ['01', 'Frontend', ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap']],
  ['02', 'Backend', ['Node.js', 'Express.js', 'REST APIs', 'MVC']],
  ['03', 'Data', ['SQL', 'MongoDB', 'Database Design', 'CRUD']],
  ['04', 'AI', ['Prompt Engineering', 'LLMs', 'RAG', 'LLM Workflows']],
  ['05', 'Tools', ['Git', 'GitHub', 'VS Code', 'Postman']],
  ['06', 'Core', ['DSA with JavaScript', 'Problem Solving']]
]

const milestones = [
  ['2022', 'Started BCA', 'Lovely Professional University'],
  ['2024', 'React & Redux', 'Knowledge Gate certification'],
  ['2025', 'BCA completed', 'CGPA 6.32'],
  ['Now', 'Open to work', 'Frontend / full-stack opportunities']
]

const spotifyTracks = [
  '5MCbGWnNLLjoHpbDO3BOgi', '4LO5DjN6Tp3UkUvgESuy2t', '25MPTnqXQB1H6OkwSYUXWx',
  '1awtp7rf6ajhGY9BgzCHeZ', '6p358EIjLEoDZI5vu99k6N', '6g0HHWLJwfe2PlbgHi8pBj',
  '6gHVMInOPMsA4ujf0nWHSt', '1wnozUBSe7OMpmZiTPJC5j', '3IaOKy2ZVCd3YMTjfc4Fjs',
  '7kvLAPEnEPlSbhZDlHFv0p', '58Oy6SYJm0CICv58P4rau6', '2NECp5Tvb5Lm6TbJf0Y8xI',
  '4eFnk661RcdOuH9ajiTO3j', '3ZhV3K4tmdYofyLKPS5KqF', '2b2HutIDmoeBnnKRWDLAtV',
  '1cKijExn2LEjzsgVNnUlhE', '5fZ0oNVVUQe11KGpgcDCrY', '0fCQRUbk8LIQTdQYGNtGyv',
  '45Gi7lLR8VI4hFyPeJpxH3', '2Rz2F6KoLH6TtbX4TZ2qcP', '7HuuShTJs1tf6rFLDElyik',
  '3en2lZzcpnsHSFFWDErrll', '16LrVogeqYzGOfPXCzTVyU', '1bMkimTb47umgNP6xCi4A1',
  '6GQK4G5o60E8YA18DGpAzv', '4km0RUkMMFdx8iDuq36o2w', '0gPgdRfB4jdGrlyXS0Vx78',
  '6TFESXMfJJWwccviaxGAMa', '2GXXZFUxYg2LvG8SR0byOE', '5nMv7iOp4NxJaWx0t8361M',
  '3yV2c3cYhkAwSsxAq6nRiv', '7BailWMlPc70M5MGXTQy6c', '1MOqdEnMcD4r0zMYEmp9Ju',
  '0qheD9ZwdmVKu5ktHXFbb0', '3zm4wlfbYW9p4mzK8rMIB8', '0NLOLiHF6Ti0QtX5P7gziI',
  '6UgcN95w7vQxkR8sEFmwHG', '2cPUB8EOT6AfJ8oxhyoNXL', '5bVmOD7UKfP2iLFUGMtdnS',
  '27rgJzxNJgbgNIL5DmX9JA', '2iNqdCchlUZEgjJbQyZf8T', '0kYBzFJ5a2Jozi6cI4y9Bp',
  '1fkjRQA8wXPPyxqYLbxuqy', '6FjbAnaPRPwiP3sciEYctO', '5bQ6oDLqvw8tywmnSmwEyL',
  '23T4WcVkvuaAEOgXr848i1', '1CVqr5LImdmJ1Upt4z08Pm', '4Y1Sd0fSSxHEMrWkd2x3EW',
  '3trnNo4KeaUlFuUiV7iRCj', '7uNnlVit5qDvfOje0pqICF', '0wHYuCTWPntEgWiUVED4wB',
  '678JJ0TF3KFkzw6bIFKcew', '6JARNpkUypyzQEltxZM95O', '10rTRsKQDEke6Dd1Qj57Jd',
  '3gixnmepHSsyAuho34rprN', '0eCajpR75pDW0r64U6hP2x', '1hlbywc8Jhl1FFqJxAMabE',
  '0eLtIxPRNJfsmehITZ1qaJ', '5haZbtveqI9v1svcc5IDx6', '6WlARP6h4CDVOcY386wW0W',
  '1D35BJlymlh6OLD75WupSF', '4vHRQnzGcKEtqsLH70tAms', '4FeczSomVWVyU4FW7xDeAI',
  '5ThyDv6aRVU8AH4vXQNldG', '0SAZ4IHYMtjW4Lxrjm7NnG', '6q4GmJDbiZ7viOqLHP76cs',
  '5Ggb9pKiKcr5vNV9v1e1vs', '3fDHLGL5SYrf65ysmOhyqc', '45PA9lW7U5LYnlpGrdTyHY',
  '4clW7QGXTCYU5F5dTyfFJ2', '5npFBWhVs3VVlc0nY5xQMA', '4sgYmcu4FKb1ZC6qBlxMiw',
  '3EKHZNd0qflQK8UImpUu3k', '5PetOhEX9N0oyBB0Keqobv', '4ulroyDK6rN73nVkCkWhur'
]

const trackNames = [
  'Gehra Hua', 'Samjhawan', 'Malang (Title Track)', 'Darkhaast', 'Tera Naam Doon',
  'Be Intehaan', 'Ishq Di Baajiyaan', 'Tum Tak', 'Manwa Na Maane', 'Yeh Fitoor Mera',
  'Sindoor Se', 'Mera Yaar', 'Track 13', 'Track 14', 'Track 15', 'Track 16',
  'Track 17', 'Track 18', 'Track 19', 'Track 20', 'Track 21', 'Track 22',
  'Track 23', 'Track 24', 'Track 25', 'Track 26', 'Track 27', 'Track 28',
  'Track 29', 'Track 30'
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [loading, setLoading] = useState(true)
  const [showSkillOrbit, setShowSkillOrbit] = useState(false)
  const [orbitPhase, setOrbitPhase] = useState('idle')
  const [musicOpen, setMusicOpen] = useState(false)
  const [activeTrackIndex, setActiveTrackIndex] = useState(0)
  const [trackMeta, setTrackMeta] = useState({ title: 'Loading track', thumbnail: '' })
  const [trackSearch, setTrackSearch] = useState('')
  const [trackMetadata, setTrackMetadata] = useState({})

  useEffect(() => {
    let cancelled = false
    const loadListMetadata = async () => {
      const entries = await Promise.all(spotifyTracks.slice(0, trackNames.length).map(async (trackId, index) => {
        try {
          const response = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(`https://open.spotify.com/track/${trackId}`)}`)
          if (!response.ok) return [trackId, { title: trackNames[index], thumbnail: '' }]
          const data = await response.json()
          return [trackId, { title: data.title || trackNames[index], thumbnail: data.thumbnail_url || '' }]
        } catch {
          return [trackId, { title: trackNames[index], thumbnail: '' }]
        }
      }))
      if (!cancelled) setTrackMetadata(Object.fromEntries(entries))
    }
    loadListMetadata()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    const trackId = spotifyTracks[activeTrackIndex]
    setTrackMeta((current) => ({ ...current, title: 'Loading track' }))
    fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(`https://open.spotify.com/track/${trackId}`)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load track metadata')
        return response.json()
      })
      .then((data) => {
        if (!cancelled) {
          const metadata = { title: data.title || trackNames[activeTrackIndex] || 'Spotify track', thumbnail: data.thumbnail_url || '' }
          setTrackMeta(metadata)
          setTrackMetadata((current) => ({ ...current, [trackId]: metadata }))
        }
      })
      .catch(() => {
        if (!cancelled) setTrackMeta({ title: 'Spotify track', thumbnail: '' })
      })
    return () => {
      cancelled = true
    }
  }, [activeTrackIndex])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1400)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (loading) return
    setShowSkillOrbit(true)
    setOrbitPhase('orbit')
    const collapseTimer = window.setTimeout(() => setOrbitPhase('collapse'), 4800)
    const finishTimer = window.setTimeout(() => {
      setOrbitPhase('done')
      setShowSkillOrbit(false)
    }, 5600)
    return () => {
      window.clearTimeout(collapseTimer)
      window.clearTimeout(finishTimer)
    }
  }, [loading])

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-38% 0px -55%', threshold: 0 })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.16, rootMargin: '0px 0px -7%' })

    document.querySelectorAll('[data-reveal]').forEach((item) => revealObserver.observe(item))
    return () => revealObserver.disconnect()
  }, [])

  useEffect(() => {
    const headings = document.querySelectorAll('h1, h2, h3, .contact-title')
    const timers = new WeakMap()

    const handleHeadingClick = (event) => {
      const heading = event.currentTarget
      window.clearTimeout(timers.get(heading))
      heading.classList.remove('heading-clicked')
      void heading.offsetWidth
      heading.classList.add('heading-clicked')
      timers.set(heading, window.setTimeout(() => {
        heading.classList.remove('heading-clicked')
      }, 850))
    }

    headings.forEach((heading) => heading.addEventListener('click', handleHeadingClick))
    return () => headings.forEach((heading) => heading.removeEventListener('click', handleHeadingClick))
  }, [])

  useEffect(() => {
    const handlePointer = (event) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`)
      const hero = document.getElementById('home')
      if (!hero) return
      const bounds = hero.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - 0.5
      const y = (event.clientY - bounds.top) / bounds.height - 0.5
      hero.style.setProperty('--portrait-x', (x * 24).toFixed(2))
      hero.style.setProperty('--portrait-y', (y * 16).toFixed(2))
      hero.style.setProperty('--portrait-rx', (y * -5).toFixed(2))
      hero.style.setProperty('--portrait-ry', (x * 8).toFixed(2))
    }
    const handleScroll = () => {
      const hero = document.getElementById('home')
      if (!hero) return
      const progress = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight))
      hero.style.setProperty('--hero-scroll', progress)
    }
    window.addEventListener('pointermove', handlePointer, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener('pointermove', handlePointer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="portfolio">
      {loading && (
        <div className="launch-loader" aria-live="polite">
          <div className="loader-mark">MK</div>
          <p>Systems check <span>·</span> Portfolio 2026</p>
          <div className="loader-track"><i /></div>
        </div>
      )}
      <div className="cursor-glow" aria-hidden="true" />

      <header className="topbar">
        <button className="brand" type="button" onClick={() => scrollTo('home')} aria-label="Go to launch">
          <span>MK</span>
          <div>
            <strong>Md Kasif Kamal</strong>
            <small>Web developer</small>
          </div>
        </button>

        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <button
              type="button"
              className={activeSection === id ? 'active' : ''}
              key={id}
              onClick={() => scrollTo(id)}
            >
              {label}
            </button>
          ))}
          <a href={`${import.meta.env.BASE_URL}Md-Kasif%20resume.pdf`} download>Resume ↓</a>
        </nav>

        <div className="topbar-tools">
          <time className="topbar-time"><DateTime /></time>
          <button
            className={`music-toggle ${musicOpen ? 'active' : ''}`}
            type="button"
            aria-expanded={musicOpen}
            onClick={() => setMusicOpen((open) => !open)}
          >
            <i aria-hidden="true">♪</i> Music
          </button>
          <button className="availability" type="button" onClick={() => scrollTo('contact')}>
            <i /> Open to work
          </button>
        </div>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <i /><i />
        </button>
      </header>
      {musicOpen && (
        <aside className="music-player" aria-label="Music player">
          <div className="music-player-head">
            <span>Track {activeTrackIndex + 1} / {spotifyTracks.length}</span>
            <button type="button" aria-label="Close music player" onClick={() => setMusicOpen(false)}>×</button>
          </div>
          {trackMeta.thumbnail && (
            <div className="track-art">
              <img src={trackMeta.thumbnail} alt={`${trackMeta.title} artwork`} />
              <div>
                <span>Now playing</span>
                <strong>{trackMeta.title}</strong>
              </div>
            </div>
          )}
          <div className="track-controls">
            <button type="button" aria-label="Previous track" onClick={() => setActiveTrackIndex((index) => (index - 1 + spotifyTracks.length) % spotifyTracks.length)}>‹</button>
            <button type="button" aria-label="Next track" onClick={() => setActiveTrackIndex((index) => (index + 1) % spotifyTracks.length)}>›</button>
          </div>
          <iframe
            key={spotifyTracks[activeTrackIndex]}
            title={`Spotify music player — ${trackMeta.title}`}
            src={`https://open.spotify.com/embed/track/${spotifyTracks[activeTrackIndex]}?utm_source=generator&theme=0`}
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
          <div className="track-browser">
            <label htmlFor="track-search">Find a track</label>
            <input
              id="track-search"
              type="search"
              value={trackSearch}
              onChange={(event) => setTrackSearch(event.target.value)}
              placeholder="Search songs..."
            />
            <div className="track-list">
              {spotifyTracks.slice(0, trackNames.length)
                .map((trackId, index) => ({ trackId, index, title: trackMetadata[trackId]?.title || trackNames[index] }))
                .filter(({ title }) => title.toLowerCase().includes(trackSearch.trim().toLowerCase()))
                .map(({ trackId, index, title }) => (
                  <button
                    type="button"
                    className={index === activeTrackIndex ? 'active' : ''}
                    key={trackId}
                    onClick={() => setActiveTrackIndex(index)}
                  >
                    {trackMetadata[trackId]?.thumbnail
                      ? <img src={trackMetadata[trackId].thumbnail} alt="" />
                      : <i>♪</i>}
                    <span>{title}</span>
                    {index === activeTrackIndex && <b>Playing</b>}
                  </button>
                ))}
            </div>
          </div>
        </aside>
      )}

      <main>
        <section className="hero" id="home">
          <div className="hero-media" aria-hidden="true">
            <div className="hero-aurora" />
            <div className="hero-grid" />
            <div className="hero-stars">
              {Array.from({ length: 32 }, (_, index) => (
                <i
                  key={index}
                  style={{
                    '--star-x': `${(index * 37 + 13) % 100}%`,
                    '--star-y': `${(index * 61 + 9) % 84}%`,
                    '--star-delay': `${-(index % 9) * 0.17}s`
                  }}
                />
              ))}
            </div>
            <div className="hero-shade" />
          </div>
          <div className="portrait-stage" aria-label="Md Kasif Kamal">
            <div className="portrait-halo" />
            <img src={`${import.meta.env.BASE_URL}kasif-about-photo.png`} alt="Md Kasif Kamal" />
            {showSkillOrbit && (
              <div className={`skill-orbit ${orbitPhase}`} aria-label="Skills orbit">
                {['React', 'JavaScript', 'Node.js', 'MongoDB', 'SQL', 'Git', 'Express', 'RAG'].map((skill, index) => (
                  <span
                    className="skill-orbit-item"
                    style={{ '--orbit-index': index, '--orbit-count': 8 }}
                    key={skill}
                  >
                    <i />
                    <b>{skill}</b>
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="boom-effect" aria-hidden="true">
            <div className="impact-flash" />
            <div className="shockwave shockwave-one" />
            <div className="shockwave shockwave-two" />
            <div className="boom-core" />
            {Array.from({ length: 26 }, (_, index) => (
              <i
                key={index}
                style={{
                  '--debris': index,
                  '--debris-angle': `${index * 13.846}deg`,
                  '--debris-distance': `${95 + (index % 8) * 24}px`,
                  '--debris-y': `${-90 - (index % 5) * 34}px`
                }}
              />
            ))}
          </div>

          <div className="hero-frame" aria-hidden="true">
            <i /><i /><i /><i />
          </div>
          <div className="hero-hud hero-hud-left">
            <span>Mission clock · 2026</span>
            <span>India · 28.45° N</span>
          </div>
          <div className="hero-hud hero-hud-right">
            <span>Signal <b>strong</b></span>
            <span>System · online</span>
          </div>

          <div className="hero-content">
            <p className={`hero-kicker role-reveal ${showSkillOrbit ? 'is-orbiting' : ''}`}>
              {showSkillOrbit ? 'Scanning capabilities' : 'Open to web development roles'}
            </p>
            <h1 className="hero-name" aria-label="Md Kasif Kamal">
              <span className="hero-name-part" aria-hidden="true">
                {'Md Kasif'.split('').map((letter, index) => (
                  <i className={letter === ' ' ? 'hero-name-letter space' : 'hero-name-letter'} style={{ '--letter-index': index }} key={`${letter}-${index}`}>
                    {letter === ' ' ? '\u00A0' : letter}
                  </i>
                ))}
              </span>
              <em className="hero-name-part" aria-hidden="true">
                {'Kamal'.split('').map((letter, index) => (
                  <i className="hero-name-letter" style={{ '--letter-index': index + 9 }} key={`${letter}-${index}`}>
                    {letter}
                  </i>
                ))}
              </em>
            </h1>
            {orbitPhase === 'done' && (
              <div className="portrait-role" role="status" aria-label="Full-stack Developer with AI">
                <span>
                  {'Full-stack Developer with AI'.split('').map((letter, index) => (
                    <i
                      className={letter === ' ' ? 'role-letter role-space' : 'role-letter'}
                      style={{ '--role-index': index }}
                      key={`${letter}-${index}`}
                    >
                      {letter === ' ' ? '\u00A0' : letter}
                    </i>
                  ))}
                </span>
              </div>
            )}
            <p className="hero-summary">I build practical web products across clean interfaces, dependable APIs and modern AI workflows.</p>
            <div className="hero-actions">
              <button type="button" onClick={() => scrollTo('work')}>View projects <span>↗</span></button>
              <a href={`${import.meta.env.BASE_URL}Md-Kasif%20resume.pdf`} download>Resume <span>↓</span></a>
            </div>
          </div>

          <div className="hero-scroll" aria-hidden="true">
            <span>Scroll</span><i />
          </div>
        </section>

        <section className="about section-dark" id="about">
          <div className="section-heading" data-reveal>
            <span>01</span>
            <p>About · Crew profile</p>
          </div>
          <div className="about-layout">
            <h2 data-reveal="left">A fresher focused on <em>building useful things.</em></h2>
            <div className="about-copy" data-reveal="right">
              <p>Motivated Web Developer and BCA graduate with hands-on experience across React, JavaScript, Node.js, Express.js, SQL and MongoDB.</p>
              <p>I work with Git/GitHub, Postman, DSA using JavaScript, prompt engineering, LLM workflows and RAG concepts.</p>
              <dl>
                <div><dt>Location</dt><dd>Punjab, India</dd></div>
                <div><dt>Education</dt><dd>BCA · 2025</dd></div>
                <div><dt>Status</dt><dd>Open to work</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="work" id="work">
          <div className="section-heading light" data-reveal>
            <span>02</span>
            <p>Selected work</p>
          </div>
          <h2 className="giant-heading" data-reveal="up">Things I've <em>built.</em></h2>
          <div className="project-grid">
            {githubData.map((project, index) => (
              <article className="project-card" data-reveal style={{ '--delay': `${index * 100}ms` }} key={project.id}>
                <a className="project-image" href={project.demoLink || project.repoLink} target="_blank" rel="noreferrer">
                  <img src={`${import.meta.env.BASE_URL}${project.image.replace(/^\/+/, '')}`} alt="" />
                  <span>Open project ↗</span>
                </a>
                <div className="project-meta">
                  <span>{String(index + 1).padStart(2, '0')} / Selected project</span>
                  <span>{project.tags.slice(0, 3).join(' · ')}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a className="text-link" href={project.repoLink} target="_blank" rel="noreferrer">GitHub repository ↗</a>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section-dark" id="skills">
          <div className="section-heading" data-reveal>
            <span>03</span>
            <p>Capabilities</p>
          </div>
          <h2 className="giant-heading dark-heading" data-reveal="up">Tools in <em>orbit.</em></h2>
          <div className="skill-grid">
            {skills.map(([number, title, items], index) => (
              <article data-reveal style={{ '--delay': `${index * 70}ms` }} key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <div>{items.map((item) => <i key={item}>{item}</i>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="milestones" id="milestones">
          <div className="section-heading light" data-reveal>
            <span>04</span>
            <p>Timeline</p>
          </div>
          <h2 className="giant-heading" data-reveal="up">Mission <em>log.</em></h2>
          <div className="timeline">
            {milestones.map(([year, title, detail], index) => (
              <article data-reveal style={{ '--delay': `${index * 90}ms` }} key={year}>
                <time>{year}</time>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="credentials section-dark" id="credentials">
          <div className="section-heading" data-reveal>
            <span>05</span>
            <p>Credentials</p>
          </div>
          <div className="credential-layout">
            <h2 data-reveal="left">Education &amp; <em>proof.</em></h2>
            <div className="credential-links" data-reveal="right">
              <a href={`${import.meta.env.BASE_URL}certificate-BCA.pdf`} target="_blank" rel="noreferrer"><span>Academic record</span><strong>BCA transcript ↗</strong></a>
              <a href={`${import.meta.env.BASE_URL}react-certificate.png`} target="_blank" rel="noreferrer"><span>Course certificate</span><strong>React & Redux ↗</strong></a>
              <a href={`${import.meta.env.BASE_URL}Md-Kasif%20resume.pdf`} target="_blank" rel="noreferrer"><span>Professional record</span><strong>Resume ↗</strong></a>
              <a href="https://github.com/MdKasifKamal" target="_blank" rel="noreferrer"><span>Code profile</span><strong>GitHub ↗</strong></a>
              <a href="https://www.linkedin.com/in/md-kasif-kamal-16b515326/" target="_blank" rel="noreferrer"><span>Professional network</span><strong>LinkedIn ↗</strong></a>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="section-heading" data-reveal>
            <span>06</span>
            <p>Contact</p>
          </div>
          <p className="contact-status" data-reveal><i /> Available for opportunities</p>
          <a className="contact-title" data-reveal="up" href="mailto:mohkasifkamal680@gmail.com">
            Let's build <em>what's next.</em>
            <span>↗</span>
          </a>
          <div className="contact-footer" data-reveal>
            <a href="mailto:mohkasifkamal680@gmail.com">mohkasifkamal680@gmail.com</a>
            <a href="tel:+918092406522">+91 80924 06522</a>
            <a href="https://github.com/MdKasifKamal" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </section>
      </main>

      <footer>
        <strong>MD KASIF KAMAL</strong>
        <span>© {new Date().getFullYear()}</span>
        <button type="button" onClick={() => scrollTo('home')}>Back to launch ↑</button>
      </footer>
    </div>
  )
}

export default App
