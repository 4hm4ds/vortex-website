import { useEffect, useState } from 'react'
import './VortexLoader.css'

const letters = 'VORTEX'.split('')

export default function VortexLoader() {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const start = performance.now()

    let rafId = 0
    let exitTimer = 0
    let hideTimer = 0

    let pageLoaded = document.readyState === 'complete'

    const markLoaded = () => {
      pageLoaded = true
    }

    window.addEventListener('load', markLoaded, { once: true })

    const animate = (now) => {
      const elapsed = now - start
      const current = Math.min(94, Math.round((elapsed / 2200) * 94))

      setProgress(current)

      if (pageLoaded && elapsed >= 2200) {
        setProgress(100)

        exitTimer = window.setTimeout(() => {
          setLeaving(true)
        }, 350)

        hideTimer = window.setTimeout(() => {
          setVisible(false)
        }, 1050)

        return
      }

      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('load', markLoaded)
      cancelAnimationFrame(rafId)
      clearTimeout(exitTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className={`vortex-loader ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-label="Loading VORTEX"
    >
      <div className="vortex-loader-content">

        <div className="vortex-loader-emblem">
          <svg viewBox="0 0 120 120" className="vortex-loader-orbit">
            <defs>
              <linearGradient id="vortex-loader-gradient">
                <stop offset="0%" stopColor="#5227FF" />
                <stop offset="50%" stopColor="#C084FC" />
                <stop offset="100%" stopColor="#E0B0FF" />
              </linearGradient>
            </defs>

            <circle
              className="vortex-loader-track"
              cx="60"
              cy="60"
              r="47"
            />

            <circle
              className="vortex-loader-ring"
              cx="60"
              cy="60"
              r="47"
            />
          </svg>

          <span className="vortex-loader-core" />
          <span className="vortex-loader-orbit-dot" />
        </div>

        <div className="vortex-loader-wordmark" aria-label="VORTEX">
          {letters.map((letter, index) => (
            <span
              key={index}
              style={{ '--letter-index': index }}
            >
              {letter}
            </span>
          ))}
        </div>

        <p className="vortex-loader-subtitle">
          {progress === 100 ? 'SYSTEM READY' : 'INITIALIZING CORE'}
        </p>

        <div
          className="vortex-loader-progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <span style={{ width: `${progress}%` }} />
        </div>

        <div className="vortex-loader-status">
          <span>VORTEX / SYSTEM STARTUP</span>
          <span>{String(progress).padStart(2, '0')}%</span>
        </div>

      </div>
    </div>
  )
}