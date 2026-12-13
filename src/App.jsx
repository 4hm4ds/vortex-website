import { useEffect, useState } from 'react'
import './App.css'
import ColorBends from './components/ColorBends'
import './liquid-glass/liquid-glass.css'
import TechText from './components/TechText'
import Orb from './components/Orb'
import VortexScene from './VortexScene'

const features = [
  {
    number: '01',
    symbol: '✳',
    label: 'INTELLIGENCE',
    title: 'Think with clarity.',
    description:
      'Turn scattered thoughts into structured ideas, useful insights, and a clearer next step.',
  },
  {
    number: '02',
    symbol: '⌘',
    label: 'PRODUCTIVITY',
    title: 'Move with momentum.',
    description:
      'Bring your tasks, plans, and priorities into one focused space built to keep work moving.',
  },
  {
    number: '03',
    symbol: '◇',
    label: 'CREATIVITY',
    title: 'Make room for ideas.',
    description:
      'Give early concepts a place to grow, evolve, and become something real.',
  },
]

const steps = [
  ['01', 'Capture the idea', 'Start with a thought, a question, or a goal worth exploring.'],
  ['02', 'Shape the direction', 'Bring the moving pieces together and decide what matters next.'],
  ['03', 'Make it happen', 'Turn a clear direction into focused, meaningful progress.'],
]
// INTERACTIVE 3D FEATURE CARD MOVEMENT

function handleFeatureCardMove(event) {
  if (event.pointerType !== 'mouse') return

  const card = event.currentTarget
  const rect = card.getBoundingClientRect()

  if (!rect.width || !rect.height) return

  const x = event.clientX - rect.left
  const y = event.clientY - rect.top

  const rotateY = ((x / rect.width) - 0.5) * 11
  const rotateX = (0.5 - (y / rect.height)) * 11

  card.style.transform =
    `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`

  card.style.setProperty('--card-light-x', `${x}px`)
  card.style.setProperty('--card-light-y', `${y}px`)
}

function resetFeatureCard(event) {
  const card = event.currentTarget

  card.style.transform = ''
  card.style.setProperty('--card-light-x', '50%')
  card.style.setProperty('--card-light-y', '50%')
}
function App() {
  const [isScrolled, setIsScrolled] = useState(false)
const [activeSection, setActiveSection] = useState('home')
const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion || !('IntersectionObserver' in window)) return

    const revealElements = document.querySelectorAll('[data-reveal]')
    const root = document.documentElement
    root.classList.add('reveal-enabled')

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -36px 0px',
      }
    )

    revealElements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      root.classList.remove('reveal-enabled')
    }
  }, [])
  // PREMIUM NAVIGATION
  useEffect(() => {
    const sectionIds = ['home', 'features', 'workflow', 'about']

    const updateNavbar = () => {
      const scrolled = window.scrollY > 24

      setIsScrolled(current =>
        current === scrolled ? current : scrolled
      )

      const activationLine = window.scrollY + window.innerHeight * 0.36
      let currentSection = 'home'

      sectionIds.forEach(id => {
        const section = document.getElementById(id)

        if (
          section &&
          section.getBoundingClientRect().top + window.scrollY <= activationLine
        ) {
          currentSection = id
        }
      })

      setActiveSection(current =>
        current === currentSection ? current : currentSection
      )
    }

    updateNavbar()

    window.addEventListener('scroll', updateNavbar, { passive: true })
    window.addEventListener('resize', updateNavbar)

    return () => {
      window.removeEventListener('scroll', updateNavbar)
      window.removeEventListener('resize', updateNavbar)
    }
  }, [])
    // MAGNETIC BUTTON ANIMATION

  useEffect(() => {
    const canHover = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (!canHover || reducedMotion) return

    const buttons = document.querySelectorAll(
      '.primary-button, .secondary-button, .nav-button, .text-link'
    )

    const handleMove = (event) => {
      const button = event.currentTarget
      const rect = button.getBoundingClientRect()

      const offsetX = event.clientX - (rect.left + rect.width / 2)
      const offsetY = event.clientY - (rect.top + rect.height / 2)

      const moveX = Math.max(-10, Math.min(10, offsetX * 0.16))
      const moveY = Math.max(-8, Math.min(8, offsetY * 0.16))

      button.style.translate = `${moveX}px ${moveY}px`
    }

    const handleLeave = (event) => {
      event.currentTarget.style.translate = '0px 0px'
    }

    buttons.forEach((button) => {
      button.addEventListener('pointermove', handleMove)
      button.addEventListener('pointerleave', handleLeave)
    })

    return () => {
      buttons.forEach((button) => {
        button.removeEventListener('pointermove', handleMove)
        button.removeEventListener('pointerleave', handleLeave)
        button.style.translate = ''
      })
    }
  }, [])
  return (
    <div className="app">
      {/* ANIMATED FULL-PAGE BACKGROUND */}
<div className="color-bends-layer" aria-hidden="true">
  <ColorBends
    className="vortex-color-bends"
    colors={['#5227FF', '#8B32FF', '#C084FC', '#E0B0FF']}
    speed={0.15}
    rotation={35}
    scale={1.2}
    frequency={1.2}
    warpStrength={1.1}
    mouseInfluence={0.5}
    parallax={0.25}
    noise={0.04}
    intensity={1.3}
    bandWidth={5}
    transparent={true}
  />
</div>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className={`navbar liquid-glass ${isScrolled ? 'is-scrolled' : ''}`}>
        <a href="#home" className="logo" aria-label="Vortex home">
          VORTEX<span>°</span>
        </a>
        <button
  className={`menu-toggle ${menuOpen ? 'menu-open' : ''}`}
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label="Toggle navigation menu"
  aria-expanded={menuOpen}
>
  <span></span>
  <span></span>
  <span></span>
</button>

        <nav
  className={`nav-links liquid-glass ${menuOpen ? 'mobile-open' : ''}`}
  aria-label="Main navigation"
>
         <a
  href="#home"
  className={activeSection === 'home' ? 'nav-active' : ''}
  onClick={() => setMenuOpen(false)}
>
  Overview
</a>

<a
  href="#features"
  className={activeSection === 'features' ? 'nav-active' : ''}
  onClick={() => setMenuOpen(false)}
>
  Capabilities
</a>

<a
  href="#workflow"
  className={activeSection === 'workflow' ? 'nav-active' : ''}
  onClick={() => setMenuOpen(false)}
>
  Workflow
</a>

<a
  href="#about"
  className={activeSection === 'about' ? 'nav-active' : ''}
  onClick={() => setMenuOpen(false)}
>
  About
</a>
        </nav>

        <a href="#get-started" className="nav-button liquid-glass">
          Get started <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-glow" aria-hidden="true" />

          {/* Cinematic violet energy arc */}
          <div className="hero-energy-arc" aria-hidden="true">
            <svg viewBox="0 0 1200 430" preserveAspectRatio="none">
              <defs>
                <linearGradient
                  id="vortexArcGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#6424db" />
                  <stop offset="35%" stopColor="#c18aff" />
                  <stop offset="55%" stopColor="#ffffff" />
                  <stop offset="75%" stopColor="#a14cff" />
                  <stop offset="100%" stopColor="#6424db" />
                </linearGradient>

                <filter id="vortexArcBlur">
                  <feGaussianBlur stdDeviation="7" />
                </filter>
              </defs>

             <path
  className="arc-halo"
  d="M 95 25 C 250 385, 990 385, 1145 25"
/>
<path
  className="arc-core"
  d="M 95 25 C 250 385, 990 385, 1145 25"
/>
            </svg>
          </div>

          <div className="hero-content hero-cinematic-content">
            <p className="eyebrow">A NEW KIND OF WORKSPACE</p>

            <div
              id="hero-title"
              className="tech-wordmark"
              role="heading"
              aria-level={1}
            >
              <TechText
                text="VORTEX"
                fontFamily="Audiowide"
                fontWeight={10}
                fontSize={110}
                letterSpacing={-0.05}
                color="#F5F0FF"
                accentColor="#B98AFF"
                align="center"
                reach={200}
                softness={0.7}
                dashLength={4}
                dashGap={2}
                strokeWidth={1.5}
                lineStyle="dashed"
                reveal="letter"
                specks={15}
                selection={true}
                labels={true}
                draggable={true}
                bounce={0.4}
                sweep={true}
                speed={1}
                clickKick={true}
                intro="assemble"
                introDuration={2}
                guides={false}
              />
            </div>

            <p className="hero-description hero-tagline">
              THINK BEYOND. CREATE WITHOUT LIMITS.
            </p>

            <div className="hero-buttons">
              <a href="#get-started" className="primary-button">
                Explore VORTEX <span aria-hidden="true">↗</span>
              </a>
              <a href="#features" className="secondary-button">
                Discover the platform <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className="hero-proof">
              <span className="proof-line" />
              <span>BUILT FOR CURIOUS MINDS AND AMBITIOUS WORK</span>
            </div>
          </div>

          <div className="hero-bottom">
            <span><i>01</i> INTELLIGENCE</span>
            <a href="#features">
              SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
            </a>
            <span>THINK / CREATE / MOVE</span>
          </div>
                </section>

        {/* ORIGINAL 3D ORB SECTION */}
        <section
          className="orb-showcase-section"
          aria-label="Interactive VORTEX 3D energy sphere"
        >
          <div className="orb-showcase-visual">
            <VortexScene />
          </div>
        </section>

        <section className="intro-strip" aria-label="Vortex principles" data-reveal>
  <span>ONE FOCUSED SPACE</span>
  <b>✳</b>
  <span>LESS FRICTION</span>
  <b>✳</b>
  <span>MORE POSSIBILITY</span>
  <b>✳</b>
  <span>YOUR NEXT MOVE</span>
</section>
        <section className="features section-shell" id="features">
          <div className="section-heading" data-reveal>
            <div>
              <span className="section-tag">01 — THE CAPABILITIES</span>
              <h2>
                Everything flows.
                <br />
                <span>Nothing holds you back.</span>
              </h2>
            </div>
            <p>
              A more connected way to work — bringing the tools for better
              thinking and meaningful progress into one experience.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <article
  className="feature-card"
  key={feature.number}
  data-reveal
  onPointerMove={handleFeatureCardMove}
  onPointerLeave={resetFeatureCard}
>
                <div className="feature-card-top">
                  <div className="feature-icon" aria-hidden="true">{feature.symbol}</div>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <span className="feature-label">{feature.label}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-section section-shell" id="workflow">
          <div className="workflow-heading" data-reveal>
            <span className="section-tag">02 — A BETTER FLOW</span>
            <h2>From first thought<br /><span>to forward motion.</span></h2>
            <p>Big things are built one clear step at a time.</p>
          </div>

          <div className="workflow-list">
            {steps.map(([number, title, description]) => (
              <article className="workflow-step" key={number} data-reveal>
                <span className="workflow-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span className="workflow-mark" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section section-shell" id="about">
          <div className="about-panel" data-reveal>
            <div className="about-orb" aria-hidden="true">
              <Orb
                colors={['#8B32FF', '#C084FC', '#24104F']}
                backgroundColor="transparent"
                size={1}
                glow={1.35}
                bleed={1.15}
                wobble={0.85}
                highlight={1.2}
                trail={1.1}
                speed={0.8}
                hoverIntensity={1.15}
                rotateOnHover={true}
                followCursor={true}
                clickPulse={true}
                intro={true}
              />
            </div>
            <div className="about-copy">
              <span className="section-tag">03 — THE VORTEX MINDSET</span>
              <h2>Make space for<br /><span>what comes next.</span></h2>
              <p>
                VORTEX is built around a simple idea: when your workspace feels
                clear, your thinking can go further. Less noise. More room to
                explore, connect, and create.
              </p>
              <a href="#get-started" className="text-link">Find your flow <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="cta-section" id="get-started">
          <div className="cta-glow" aria-hidden="true" />
          <span className="section-tag" data-reveal>YOUR NEXT CHAPTER STARTS HERE</span>
          <h2 data-reveal>Have an idea?<br /><span>Give it momentum.</span></h2>
          <p data-reveal>Step into a more focused way to think, create, and move forward.</p>
          <a href="#home" className="primary-button cta-button" data-reveal>
            Back to the beginning <span aria-hidden="true">↑</span>
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">VORTEX<span>°</span></a>
        <span className="footer-motto">THINK BEYOND. CREATE WITHOUT LIMITS.</span>
        <span className="footer-copy">© 2026 VORTEX. ALL RIGHTS RESERVED.</span>
      </footer>
    </div>
  )
}

export default App
