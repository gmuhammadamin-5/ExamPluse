import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'

const MobileNav = () => {
  const { user, isAuthenticated } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuItems = [
    { icon: '🏠', label: 'Bosh Sahifa', path: '/' },
    { icon: '📊', label: 'Dashboard', path: '/dashboard' },
    { icon: '🧪', label: 'Testlar', path: '/tests' },
    { icon: '🤖', label: 'AI Tutor', path: '/ai-tutor' },
    { icon: '👥', label: 'Guruhlar', path: '/study-groups' },
    { icon: '📚', label: 'Amaliyot', path: '/vocabulary' },
    { icon: '🏆', label: 'Yutuqlar', path: '/achievements' },
    { icon: '👤', label: 'Profil', path: '/profile' }
  ]

  return (
    <div className="mobile-nav">
      <div className="mobile-nav-header">
        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        
        <div className="mobile-logo">
          <span className="logo-icon">🎯</span>
          <span className="logo-text">ExamPulse</span>
        </div>

        <div className="mobile-user">
          {isAuthenticated ? (
            <div className="user-avatar">
              {user?.name?.charAt(0)}
            </div>
          ) : (
            <button className="login-btn-mobile">Kirish</button>
          )}
        </div>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu">
          <div className="menu-overlay" onClick={() => setIsMenuOpen(false)}></div>
          <div className="menu-content">
            <div className="menu-header">
              <h3>Menu</h3>
              <button 
                className="close-menu"
                onClick={() => setIsMenuOpen(false)}
              >
                ✕
              </button>
            </div>

            <nav className="mobile-menu-nav">
              {menuItems.map((item, index) => (
                <a 
                  key={index}
                  href={item.path}
                  className="mobile-menu-item"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="menu-icon">{item.icon}</span>
                  <span className="menu-label">{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="mobile-stats">
              <div className="mobile-stat">
                <span className="stat-value">7.2</span>
                <span className="stat-label">Ball</span>
              </div>
              <div className="mobile-stat">
                <span className="stat-value">12</span>
                <span className="stat-label">Kun</span>
              </div>
              <div className="mobile-stat">
                <span className="stat-value">85%</span>
                <span className="stat-label">Progress</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mobile-bottom-nav">
        {menuItems.slice(0, 5).map((item, index) => (
          <a key={index} href={item.path} className="bottom-nav-item">
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

export default MobileNav