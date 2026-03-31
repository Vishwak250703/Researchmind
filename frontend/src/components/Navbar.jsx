import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import SettingsModal from './SettingsModal'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          <Link to="/" className="navbar__logo">
            <div className="navbar__logo-icon">⚡</div>
            ResearchMind
          </Link>

          <div className="navbar__links">
            <Link
              to="/"
              className={`navbar__link ${isActive('/') ? 'navbar__link--active' : ''}`}
            >
              Home
            </Link>
            <Link
              to="/research"
              className={`navbar__link ${isActive('/research') ? 'navbar__link--active' : ''}`}
            >
              Research
            </Link>
            <Link
              to="/about"
              className={`navbar__link ${isActive('/about') ? 'navbar__link--active' : ''}`}
            >
              About
            </Link>
          </div>

          <div className="navbar__actions">
            <button
              className="btn btn--secondary btn--icon"
              onClick={() => setShowSettings(true)}
              title="Settings"
              id="settings-btn"
            >
              ⚙️
            </button>
            <Link to="/research" className="btn btn--primary" style={{ padding: '8px 20px', fontSize: '13px' }}>
              Start Research
            </Link>
          </div>
        </div>
      </nav>

      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </>
  )
}
