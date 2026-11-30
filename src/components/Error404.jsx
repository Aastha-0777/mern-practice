import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../assets/css/error404.css'

export const Error404 = () => {
  const navigate = useNavigate()
  const stageRef = useRef(null)
  const [hasInteracted, setHasInteracted] = useState(false)

  const updateSpotlight = (clientX, clientY) => {
    const stage = stageRef.current
    if (!stage) return

    const rect = stage.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top

    stage.style.setProperty('--fx', `${x.toFixed(1)}px`)
    stage.style.setProperty('--fy', `${y.toFixed(1)}px`)

    if (!hasInteracted) {
      setHasInteracted(true)
    }
  }

  const handlePointerMove = (event) => {
    updateSpotlight(event.clientX, event.clientY)
  }

  const handlePointerLeave = () => {
    const stage = stageRef.current
    if (!stage) return
    stage.style.setProperty('--fx', '-999px')
    stage.style.setProperty('--fy', '-999px')
  }

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  return (
    <section
      ref={stageRef}
      className="spot-stage"
      aria-labelledby="spot-title"
      onPointerMove={handlePointerMove}
      onPointerDown={(event) => updateSpotlight(event.clientX, event.clientY)}
      onPointerLeave={handlePointerLeave}
    >
      {/* Subtle circular spotlight glow on the black canvas */}
      <div className="spot-beam" aria-hidden="true" />

      {/* Center minimal white typography revealed by the spotlight mask */}
      <div className="spot-reveal-layer">
        <div className="spot-content">
          <span className="spot-eyebrow">Error 404</span>

          <h1 id="spot-title" className="spot-code">
            404
          </h1>

          <div className="spot-rule" aria-hidden="true" />

          <p className="spot-message">This page could not be found.</p>

          <div className="spot-actions">
            <Link to="/" className="spot-link spot-link-primary">
              Return Home
            </Link>
            <button type="button" onClick={handleGoBack} className="spot-link">
              Go Back
            </button>
          </div>
        </div>
      </div>

      {/* Whisper hint before first pointer movement */}
      <p className={`spot-hint ${hasInteracted ? 'is-hidden' : ''}`} aria-hidden={hasInteracted}>
        Move your cursor to illuminate
      </p>
    </section>
  )
}
