import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'

const PWAInstaller = () => {
  const { user } = useAuth()
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isInstallable, setIsInstallable] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setIsInstallable(true)
    }

    window.addEventListener('beforeinstallprompt', handler)

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true)
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
    }
  }, [])

  const installApp = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    
    if (outcome === 'accepted') {
      setIsInstallable(false)
      setIsInstalled(true)
      setDeferredPrompt(null)
    }
  }

  const pwaFeatures = [
    {
      icon: '🚀',
      title: 'Fast Performance',
      description: 'Native app speed and responsiveness for better learning experience'
    },
    {
      icon: '📱',
      title: 'Home Screen Access',
      description: 'Quick launch from your home screen with one tap'
    },
    {
      icon: '⚡',
      title: 'Offline Mode',
      description: 'Full functionality without internet connection'
    },
    {
      icon: '🔔',
      title: 'Push Notifications',
      description: 'Get real-time updates and study reminders'
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % pwaFeatures.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + pwaFeatures.length) % pwaFeatures.length)
  }

  if (isInstalled) {
    return (
      <div className="pwa-installer installed">
        <div className="container">
          <div className="success-container">
            <div className="success-icon">✅</div>
            <h1>ExamPulse Installed!</h1>
            <p>Your app is ready to use with enhanced features</p>
            <div className="success-features">
              <div className="feature">
                <span>🚀 Fast Performance</span>
              </div>
              <div className="feature">
                <span>📱 Home Screen Access</span>
              </div>
              <div className="feature">
                <span>⚡ Offline Mode</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pwa-installer">
      <div className="container">
        {/* Header */}
        <div className="header-section">
          <div className="header-content">
            <h1>Install ExamPulse App</h1>
            <p>Get the native app experience with better performance and offline access</p>
          </div>
        </div>

        {/* Install Prompt */}
        {isInstallable && (
          <div className="install-section">
            <div className="install-card">
              <div className="install-header">
                <div className="app-icon">🎯</div>
                <div className="app-details">
                  <h3>ExamPulse</h3>
                  <p>IELTS Preparation Platform</p>
                </div>
              </div>
              <div className="install-features">
                <span>🚀 Fast</span>
                <span>📱 Offline</span>
                <span>🔔 Notifications</span>
              </div>
              <div className="install-actions">
                <button className="btn btn-primary" onClick={installApp}>
                  Install App
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setIsInstallable(false)}
                >
                  Later
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Features Carousel */}
        <div className="carousel-section">
          <div className="carousel-header">
            <h2>App Features</h2>
            <p>Discover what makes our app special</p>
          </div>
          
          <div className="carousel-container">
            <button className="carousel-btn prev" onClick={prevSlide}>
              ‹
            </button>
            
            <div className="carousel">
              <div 
                className="carousel-track" 
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {pwaFeatures.map((feature, index) => (
                  <div key={index} className="carousel-slide">
                    <div className="feature-card">
                      <div className="feature-icon">{feature.icon}</div>
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button className="carousel-btn next" onClick={nextSlide}>
              ›
            </button>
          </div>

          <div className="carousel-dots">
            {pwaFeatures.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="stats-section">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon">⚡</div>
              <div className="stat-content">
                <div className="stat-number">3x</div>
                <div className="stat-label">Faster</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">💾</div>
              <div className="stat-content">
                <div className="stat-number">85%</div>
                <div className="stat-label">Less Storage</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">🌐</div>
              <div className="stat-content">
                <div className="stat-number">100%</div>
                <div className="stat-label">Offline</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">🔔</div>
              <div className="stat-content">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Notifications</div>
              </div>
            </div>
          </div>
        </div>

        {/* Manual Install */}
        {!isInstallable && (
          <div className="manual-section">
            <div className="manual-card">
              <h3>Manual Installation</h3>
              <p>If automatic installation doesn't work:</p>
              <div className="browser-list">
                <div className="browser-item">
                  <strong>Chrome:</strong> ⋮ → Add to Home screen
                </div>
                <div className="browser-item">
                  <strong>Safari:</strong> Share → Add to Home Screen
                </div>
                <div className="browser-item">
                  <strong>Other browsers:</strong> Look for "Install" or "Add to Home Screen"
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PWAInstaller