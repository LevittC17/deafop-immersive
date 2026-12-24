import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import ImmersiveWorld from './components/ImmersiveWorld'
import { partners, pathways } from './data/catalog'
import type { Course, Pathway } from './data/catalog'
import './App.css'

type AuthView = 'signin' | 'signup'

function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('keydown', handleKey)
      previousFocus?.focus()
    }
  }, [onClose])

  return (
    <div className="dialog-scrim" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="dialog-panel" role="dialog" aria-modal="true" aria-label={title}>
        <button className="icon-button dialog-close" type="button" onClick={onClose} aria-label="Close dialog">×</button>
        {children}
      </section>
    </div>
  )
}

function BrandLogo() {
  return (
    <a className="brand-logo" href="#home" aria-label="DEAFOP Shule home">
      <img src="/assets/deafop-logo-transparent.png" alt="DEAFOP, Deaf Outreach Program" width="178" height="42" />
    </a>
  )
}

function SiteHeader({
  onAuth,
}: {
  onAuth: (view: AuthView) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [learningMenuOpen, setLearningMenuOpen] = useState(false)
  const toggleMenu = () => {
    setMenuOpen((open) => !open)
    setLearningMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-main">
        <BrandLogo />
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation" onKeyDown={(event) => event.key === 'Escape' && setLearningMenuOpen(false)}>
          <a href="#world-pathways" onClick={() => setMenuOpen(false)}>Pathways</a>
          <a className="nav-persistent" href="https://shule.deafopkenya.org/life-employability-skills/" onClick={() => setMenuOpen(false)}>Life &amp; Employability Skills</a>
          <div className="nav-dropdown">
            <button className="nav-dropdown-trigger" type="button" aria-expanded={learningMenuOpen} aria-controls="more-learning-menu" onClick={() => setLearningMenuOpen((open) => !open)}>
              More learning <span aria-hidden="true">⌄</span>
            </button>
            <div className={`nav-dropdown-menu${learningMenuOpen ? ' is-open' : ''}`} id="more-learning-menu" hidden={!learningMenuOpen}>
              <a href="https://shule.deafopkenya.org/academic-learning/" onClick={() => { setLearningMenuOpen(false); setMenuOpen(false) }}>Academic Learning</a>
              <a href="https://shule.deafopkenya.org/language-communication/" onClick={() => { setLearningMenuOpen(false); setMenuOpen(false) }}>Language &amp; Communication</a>
              <a href="https://shule.deafopkenya.org/cse-learning-media/" onClick={() => { setLearningMenuOpen(false); setMenuOpen(false) }}>CSE Learning Media</a>
            </div>
          </div>
        </nav>
        <div className="header-right">
          <button className="button button-small" type="button" onClick={() => onAuth('signup')}>Start learning</button>
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={toggleMenu}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

function PathwayCards({ onSelect }: { onSelect: (pathway: Pathway) => void }) {
  return (
    <div className="pathway-grid">
      {pathways.map((pathway) => (
        <button
          className={`pathway-card pathway-card--${pathway.accent}`}
          key={pathway.id}
          type="button"
          onClick={() => onSelect(pathway)}
        >
          <span className="pathway-card-top"><span>PATHWAY {pathway.number}</span><span className="pathway-symbol" aria-hidden="true">{pathway.icon}</span></span>
          <span className="pathway-title">{pathway.title}</span>
          <span className="pathway-description">{pathway.description}</span>
          <span className="pathway-cta">Explore this pathway <span aria-hidden="true">↗</span></span>
        </button>
      ))}
    </div>
  )
}

function PathwayDialog({
  pathway,
  onClose,
}: {
  pathway: Pathway
  onClose: () => void
}) {
  const [course, setCourse] = useState<Course | null>(null)

  return (
    <Dialog title={course?.title ?? pathway.title} onClose={onClose}>
      {course ? (
        <>
          <button className="back-link" type="button" onClick={() => setCourse(null)}>← Back to {pathway.shortTitle}</button>
          <p className="eyebrow">{course.collection} · {course.type}</p>
          <h2 className="dialog-title">{course.title}</h2>
          <p className="dialog-copy">{course.summary}</p>
          <div className="course-detail-meta">
            {course.videoCount && <span className="detail-chip">◷ {course.videoCount}</span>}
            <span className="detail-chip">Visual learning content</span>
            <span className="detail-chip">Course checks planned</span>
          </div>
          <div className="detail-list">
            <h3>Topics in this collection</h3>
            <ul>{course.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
          </div>
          <div className="access-note"><span className="access-mark">◉</span><p>Check each lesson for its available KSL video, captions, and transcript. Accessibility formats can vary by item.</p></div>
          <button className="button" type="button" onClick={() => setCourse(null)}>Explore another item <span aria-hidden="true">→</span></button>
        </>
      ) : (
        <>
          <p className="eyebrow">Pathway {pathway.number} · Explore at your pace</p>
          <h2 className="dialog-title">{pathway.title}</h2>
          <p className="dialog-copy">{pathway.description}</p>
          {pathway.note && <p className="catalog-note">{pathway.note}</p>}
          <div className="dialog-course-list">
            {pathway.courses.map((item) => (
              <article className="dialog-course" key={item.id}>
                <div className={`course-dot course-dot--${pathway.accent}`} aria-hidden="true">{item.type === 'course' ? '▶' : '✦'}</div>
                <div className="dialog-course-copy">
                  <span>{item.collection}{item.videoCount ? ` · ${item.videoCount}` : ' · Learning unit'}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <button className="icon-button course-open" type="button" onClick={() => setCourse(item)} aria-label={`View details for ${item.title}`}>↗</button>
              </article>
            ))}
          </div>
          <p className="source-note">Course names and lesson topics are drawn from the current public library. Pathway groupings are a draft for DEAFOP review.</p>
        </>
      )}
    </Dialog>
  )
}

function AuthDialog({ view, onClose, onViewChange }: { view: AuthView; onClose: () => void; onViewChange: (view: AuthView) => void }) {
  const [submitted, setSubmitted] = useState(false)
  const isSignup = view === 'signup'

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <Dialog title={isSignup ? 'Create your learner profile' : 'Sign in to Shule'} onClose={onClose}>
      <p className="eyebrow">Your learning world</p>
      <h2 className="dialog-title">{isSignup ? 'Let’s get your world ready.' : 'Welcome back.'}</h2>
      {submitted ? (
        <div className="form-success" role="status">
          <span aria-hidden="true">✓</span>
          <p>{isSignup ? 'Your profile preview is ready.' : 'Your sign-in details are ready to connect.'} Account services are not connected in this frontend yet.</p>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignup && <label>Name<input name="name" autoComplete="name" required placeholder="Your name" /></label>}
          <label>Phone or email<input name="contact" autoComplete="username" required placeholder="Phone number or email" /></label>
          {isSignup ? (
            <div className="form-row">
              <label>Gender<select name="gender" defaultValue=""><option value="" disabled>Choose one</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></label>
              <label>Learner type<select name="learnerType" defaultValue=""><option value="" disabled>Choose one</option><option>Deaf learner</option><option>Hearing learner</option></select></label>
            </div>
          ) : <label>Password<input name="password" type="password" autoComplete="current-password" required placeholder="Password" /></label>}
          <button className="button auth-submit" type="submit">{isSignup ? 'Create profile' : 'Sign in'} <span aria-hidden="true">→</span></button>
          <p className="auth-switch-copy">{isSignup ? 'Already have an account?' : 'New to Shule?'} <button className="text-button" type="button" onClick={() => { setSubmitted(false); onViewChange(isSignup ? 'signin' : 'signup') }}>{isSignup ? 'Sign in' : 'Create a profile'}</button></p>
          <p className="privacy-note">This preview does not send or store profile information.</p>
        </form>
      )}
    </Dialog>
  )
}

function PartnerRecognition() {
  return (
    <section className="partners-section page-container" id="partners">
      <p className="eyebrow">WITH SUPPORT FROM</p>
      <div className="partners-head"><h2>Funders & knowledge partners</h2><p>Recognising organisations listed by DEAFOP.</p></div>
      <ul className="partner-list">{partners.map((partner) => <li key={partner.name}><a className="partner-link" href={partner.href} target="_blank" rel="noreferrer"><span className="partner-logo-wrap"><img src={partner.logo} alt="" loading="lazy" /></span><span>{partner.name}</span><span className="partner-external" aria-hidden="true">↗</span></a></li>)}</ul>
    </section>
  )
}

function SiteFooter() {
  return <footer className="site-footer"><div className="page-container footer-layout"><div className="footer-brand"><BrandLogo /><p>Learning, skills, and new possibilities with DEAFOP.</p></div><div className="footer-link-group"><h2>Explore Shule</h2><a href="https://shule.deafopkenya.org/life-employability-skills/">Life &amp; Employability Skills</a><a href="https://shule.deafopkenya.org/academic-learning/">Academic Learning</a><a href="https://shule.deafopkenya.org/language-communication/">Language &amp; Communication</a><a href="https://shule.deafopkenya.org/cse-learning-media/">CSE Learning Media</a></div><div className="footer-link-group"><h2>About DEAFOP</h2><a href="https://deafopkenya.org/about-us-2/" target="_blank" rel="noreferrer">About us</a><a href="https://deafopkenya.org/our-work/" target="_blank" rel="noreferrer">Our work</a><a href="https://deafopkenya.org/contact-us/" target="_blank" rel="noreferrer">Contact</a><a href="https://deafopkenya.org/get-involved/" target="_blank" rel="noreferrer">Get involved</a></div><div className="footer-bottom"><span>© Deaf Outreach Program (DEAFOP)</span><a href="https://deafopkenya.org/" target="_blank" rel="noreferrer">Visit DEAFOP ↗</a></div></div></footer>
}

function ImmersiveLanding({
  onSelectPathway,
}: {
  onSelectPathway: (pathway: Pathway) => void
}) {
  return (
    <div className="immersive-page" id="home">
      <ImmersiveWorld />
      <div className="world-journey">
      <section className="world-hero page-container">
        <div className="world-hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />WELCOME TO SHULE</p>
          <h1>Your next chapter is <em>out there.</em></h1>
          <p>Follow the path that interests you. Meet new ideas. Find a skill you want to make your own.</p>
          <div className="world-hero-actions"><a className="button button-world" href="#world-pathways">Enter the learning world <span aria-hidden="true">↓</span></a></div>
          <div className="world-caption"><span className="world-caption-mark" aria-hidden="true">✦</span><span>A shared place to discover, practise, and grow.</span></div>
        </div>
      </section>
      <section className="world-chapter world-chapter--sports page-container" id="sports-course">
        <div className="world-chapter-copy"><p className="eyebrow">01 · LIFE &amp; EMPLOYABILITY</p><h2>Move together. Get better together.</h2><p>On the field, learners practise teamwork, fitness, focus, and the confidence to try again.</p><div className="world-course-tags"><span>Sports &amp; teamwork</span><span>Practice in motion</span></div><button className="button button-world" type="button" onClick={() => onSelectPathway(pathways[0])}>Explore life skills <span aria-hidden="true">↗</span></button></div>
      </section>
      <section className="world-chapter world-chapter--pastry page-container" id="pastry-course">
        <div className="world-chapter-copy"><p className="eyebrow">02 · ENTREPRENEURSHIP</p><h2>Make something. Put an idea into the world.</h2><p>From mixing and decorating to pricing and pitching, learners turn a pastry idea into a small business plan.</p><div className="world-course-tags"><span>Pastry practice</span><span>Pitch an idea</span><span>Income readiness</span></div><button className="button button-world" type="button" onClick={() => onSelectPathway(pathways[2])}>Explore entrepreneurship <span aria-hidden="true">↗</span></button></div>
      </section>
      <section className="world-chapter world-chapter--tech page-container" id="technology-course">
        <div className="world-chapter-copy"><p className="eyebrow">03 · VOCATIONAL &amp; EMERGING SKILLS</p><h2>Build with technology, side by side.</h2><p>At the learning bench, learners explore digital tools, solve practical problems, and share what they discover.</p><div className="world-course-tags"><span>Digital tools</span><span>Hands-on learning</span><span>Future skills</span></div><button className="button button-world" type="button" onClick={() => onSelectPathway(pathways[1])}>Explore vocational skills <span aria-hidden="true">↗</span></button></div>
      </section>
      </div>
      <section className="world-showcase" id="world-showcase" aria-label="Learners sharing their finished work" />
      <section className="world-pathways-section">
        <div className="world-pathways page-container" id="world-pathways">
          <div className="world-heading"><p className="eyebrow">THREE DIRECTIONS · ONE LEARNING WORLD</p><h2>Choose your next move.</h2><p>Each place opens onto a different way to build skills. Pick the one you want to explore first.</p></div>
          <PathwayCards onSelect={onSelectPathway} />
        </div>
      </section>
      <PartnerRecognition />
      <SiteFooter />
    </div>
  )
}

function App() {
  const [selectedPathway, setSelectedPathway] = useState<Pathway | null>(null)
  const [authView, setAuthView] = useState<AuthView | null>(null)

  return (
    <div className="app-shell app-shell--immersive">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader onAuth={setAuthView} />
      <main id="main-content">
        <ImmersiveLanding onSelectPathway={setSelectedPathway} />
      </main>
      {selectedPathway && <PathwayDialog pathway={selectedPathway} onClose={() => setSelectedPathway(null)} />}
      {authView && <AuthDialog view={authView} onClose={() => setAuthView(null)} onViewChange={setAuthView} />}
    </div>
  )
}

export default App
