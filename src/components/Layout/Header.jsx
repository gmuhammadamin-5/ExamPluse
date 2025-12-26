// components/Layout/Header.jsx
import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [hoveredNav, setHoveredNav] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()

  const isActiveRoute = (path) => {
    return location.pathname === path || location.pathname.startsWith(path)
  }

  // Overlayga bosilganda menu yopish
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isUserMenuOpen && !event.target.closest('.user-menu') && !event.target.closest('.user-toggle')) {
        setIsUserMenuOpen(false)
      }
      if (isSidebarOpen && !event.target.closest('.sidebar-container') && !event.target.closest('.ai-tutors-button')) {
        setIsSidebarOpen(false)
        document.body.classList.remove('sidebar-open')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isUserMenuOpen, isSidebarOpen])

  // ESC bosilganda sidebar yopish
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isSidebarOpen) {
        setIsSidebarOpen(false)
        document.body.classList.remove('sidebar-open')
      }
    }
    
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isSidebarOpen])

  // User data
  const userData = {
    name: 'Muhammadamin Gulomov'
  }

  // Main sections
  const mainSections = [
    { path: '/', name: 'Home' },
    { path: '/check-result', name: 'Check result' },
    { path: '/leaderboard', name: 'Leaderboard' },
    { path: '/pricing', name: 'Pricing' },
    { path: '/test-mock', name: 'Tests' },
    { path: '/contact', name: 'Contact us' },
    { path: '/group-chat', name: 'Global chat'},
  ]

  // AI Tutors Sections
  const aiTutorSections = [
    {
      id: 1,
      path: '/ai-tutor',
      name: 'AI IELTS Tutor',
      description: 'Smart chat with AI tutor',
      icon: '🧠'
    },
    {
      id: 2,
      path: '/writing-evaluator',
      name: 'Writing Evaluator',
      description: 'AI essay checking & analysis',
      icon: '✍️'
    },
    {
      id: 3,
      path: '/speaking-evaluator',
      name: 'Speaking Coach',
      description: 'Speech analysis & feedback',
      icon: '🎤'
    },
    {
      id: 4,
      path: '/vocabulary-helper',
      name: 'Vocabulary Master',
      description: 'Smart word learning',
      icon: '📚'
    },
    {
      id: 5,
      path: '/reading-evaluator',
      name: 'Reading Evaluator',
      description: 'Reading comprehension tests',
      icon: '📖'
    },
    {
      id: 6,
      path: '/listening-evaluator',
      name: 'Listening Evaluator',
      description: 'Cambridge listening tests',
      icon: '🎧'
    }
  ]

  // Navigation handler
  const handleNavigation = (path) => {
    console.log(`✅ Navigate to: ${path}`)
    navigate(path)
    setIsSidebarOpen(false)
    document.body.classList.remove('sidebar-open')
  }

  // AI Tutor click handler
  const handleAITutorClick = (path) => {
    console.log(`🎯 AI Tutor clicked: ${path}`)
    navigate(path)
    setIsSidebarOpen(false)
    document.body.classList.remove('sidebar-open')
  }

  // Inline CSS styles
  const styles = {
    header: {
      background: 'white',
      color: '#333',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      boxShadow: '0 2px 20px rgba(0, 0, 0, 0.08)',
      borderBottom: '1px solid #e0e0e0'
    },
    
    headerContainer: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '0 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: '80px'
    },
    
    logoContainer: {
      marginRight: '60px',
    },
    
    logo: {
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer'
    },
    
    logoText: {
      fontSize: '2.5rem',
      fontWeight: '800',
      color: '#4da6ff',
      background: 'linear-gradient(135deg, #4da6ff, #3399ff)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      letterSpacing: '-0.5px'
    },
    
    nav: {
      display: 'flex',
      gap: '30px',
      alignItems: 'center',
      margin: '0 auto',
      flexWrap: 'nowrap'
    },
    
    navLink: {
      color: '#666666',
      textDecoration: 'none',
      fontSize: '16px',
      fontWeight: '500',
      padding: '10px 0',
      position: 'relative',
      transition: 'all 0.3s ease',
      whiteSpace: 'nowrap',
      minWidth: 'fit-content',
      cursor: 'pointer'
    },
    
    activeNavLink: {
      color: '#4da6ff',
      fontWeight: '600',
      borderBottom: '2px solid #4da6ff'
    },
    
    hoverNavLink: {
      color: '#4da6ff',
    },
    
    profileSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '25px',
      marginLeft: '60px'
    },
    
    aiTutorsButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      background: 'linear-gradient(135deg, #4da6ff, #3399ff)',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '25px',
      color: 'white',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '14px',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(77, 166, 255, 0.3)'
    },
    
    aiTutorsIcon: {
      fontSize: '18px',
      display: 'flex',
      alignItems: 'center'
    },
    
    aiTutorsText: {
      fontSize: '14px'
    },
    
    userMenu: {
      position: 'relative'
    },
    
    userToggle: {
      display: 'flex',
      alignItems: 'center',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '5px',
      borderRadius: '50%',
      transition: 'all 0.3s ease'
    },
    
    userAvatar: {
      width: '45px',
      height: '45px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #4da6ff, #3399ff)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: '600',
      fontSize: '18px',
      boxShadow: '0 4px 15px rgba(77, 166, 255, 0.3)'
    },
    
    userMenuDropdown: {
      position: 'absolute',
      top: '100%',
      right: 0,
      marginTop: '15px',
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 15px 40px rgba(0, 0, 0, 0.15)',
      width: '280px',
      zIndex: 1000,
      overflow: 'hidden',
      border: '1px solid rgba(0, 0, 0, 0.05)'
    },
    
    userInfo: {
      padding: '20px',
      background: 'linear-gradient(135deg, #4da6ff, #3399ff)',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    
    userAvatarLarge: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '22px',
      fontWeight: '600',
      color: 'white',
      border: '3px solid rgba(255, 255, 255, 0.3)'
    },
    
    userDetails: {
      flex: 1
    },
    
    userNameLarge: {
      fontSize: '16px',
      fontWeight: '600',
      marginBottom: '5px'
    },
    
    userStatus: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '12px',
      opacity: 0.9
    },
    
    statusDot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: '#00ff00',
      display: 'inline-block'
    },
    
    dropdownDivider: {
      height: '1px',
      background: 'rgba(0, 0, 0, 0.05)',
      margin: '0'
    },
    
    dropdownSection: {
      padding: '10px 0'
    },
    
    dropdownItem: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 20px',
      color: '#333',
      textDecoration: 'none',
      transition: 'all 0.2s ease',
      cursor: 'pointer',
      border: 'none',
      background: 'none',
      width: '100%',
      textAlign: 'left'
    },
    
    itemContent: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      flex: 1
    },
    
    itemIcon: {
      fontSize: '18px',
      width: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#4da6ff'
    },
    
    itemText: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#333'
    },
    
    itemArrow: {
      color: '#999',
      fontSize: '16px'
    }
  }

  return (
    <>
      {/* Global Styles */}
      <style>
        {`
          /* Bodyga scroll berishni oldini olish */
          body.sidebar-open {
            overflow: hidden;
          }
          
          /* Dropdown item hover */
          .dropdown-item:hover {
            background-color: #f5f9ff;
          }
          
          /* Nav link styles */
          .nav-link {
            color: #666666 !important;
            text-decoration: none;
            font-size: 16px;
            font-weight: 500;
            padding: 10px 0;
            position: relative;
            transition: all 0.3s ease;
            white-space: nowrap;
            min-width: fit-content;
            cursor: pointer;
            display: inline-block;
          }
          
          .nav-link:hover {
            color: #4da6ff !important;
            transform: translateY(-2px);
          }
          
          .nav-link.active {
            color: #4da6ff !important;
            font-weight: 600;
            border-bottom: 2px solid #4da6ff;
          }
          
          /* AI Tutors button hover */
          .ai-tutors-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(77, 166, 255, 0.4);
          }
          
          /* Sidebar overlay */
          .sidebar-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 9999;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
          }
          
          .sidebar-overlay.active {
            opacity: 1;
            visibility: visible;
          }
          
          /* Sidebar container */
          .sidebar-container {
            position: fixed;
            top: 0;
            right: 0;
            bottom: 0;
            width: 380px;
            background: white;
            z-index: 10000;
            box-shadow: -5px 0 30px rgba(0, 0, 0, 0.15);
            transform: translateX(100%);
            transition: transform 0.3s ease;
            display: flex;
            flex-direction: column;
            height: 100vh;
            overflow: hidden;
          }
          
          .sidebar-container.active {
            transform: translateX(0);
          }
          
          /* Sidebar content */
          .sidebar-content {
            flex: 1;
            overflow-y: auto;
            padding: 0 20px 20px 20px;
          }
          
          /* Sidebar item hover */
          .sidebar-item-main:hover {
            background: white !important;
            border: 2px solid #4da6ff !important;
            box-shadow: 0 5px 15px rgba(77, 166, 255, 0.2) !important;
            transform: translateY(-2px);
          }
          
          /* Sidebar item click */
          .sidebar-item-main {
            cursor: pointer;
          }
          
          /* Logo click */
          .logo-link {
            cursor: pointer;
          }
        `}
      </style>

      <header style={styles.header}>
        <div style={styles.headerContainer}>
          {/* Logo */}
          <div style={styles.logoContainer}>
            <div 
              style={styles.logo}
              className="logo-link"
              onClick={() => handleNavigation('/')}
            >
              <span style={styles.logoText}>ExamPulse</span>
            </div>
          </div>

          {/* Main Navigation */}
          <nav style={styles.nav}>
            {mainSections.map((section, index) => (
              <div
                key={index}
                className={`nav-link ${isActiveRoute(section.path) ? 'active' : ''}`}
                style={{
                  ...styles.navLink,
                  ...(isActiveRoute(section.path) ? styles.activeNavLink : {}),
                  ...(hoveredNav === section.path ? styles.hoverNavLink : {})
                }}
                onMouseEnter={() => setHoveredNav(section.path)}
                onMouseLeave={() => setHoveredNav(null)}
                onClick={() => handleNavigation(section.path)}
              >
                {section.name}
              </div>
            ))}
          </nav>

          {/* Profile Section */}
          <div style={styles.profileSection}>
            {/* AI Tutors Button */}
            <button 
              style={styles.aiTutorsButton}
              className="ai-tutors-button"
              onClick={() => {
                console.log('🧠 AI Tutors button clicked')
                setIsSidebarOpen(true)
                document.body.classList.add('sidebar-open')
              }}
            >
              <span style={styles.aiTutorsIcon}>
                🧠
              </span>
              <span style={styles.aiTutorsText}>AI Tutors</span>
            </button>
            
            {/* Profile */}
            <div className="user-menu" style={styles.userMenu}>
              <button 
                className="user-toggle"
                style={styles.userToggle}
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              >
                <div style={styles.userAvatar}>
                  {userData.name.charAt(0)}
                </div>
              </button>
              
              {/* User Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="user-menu-dropdown" style={styles.userMenuDropdown}>
                  <div style={styles.userInfo}>
                    <div style={styles.userAvatarLarge}>
                      {userData.name.charAt(0)}
                    </div>
                    <div style={styles.userDetails}>
                      <div style={styles.userNameLarge}>{userData.name}</div>
                      <span style={styles.userStatus}>
                        <span style={styles.statusDot}></span>
                        Online
                      </span>
                    </div>
                  </div>

                  <div style={styles.dropdownDivider}></div>

                  <div style={styles.dropdownSection}>
                    <button 
                      style={styles.dropdownItem}
                      className="dropdown-item"
                      onClick={() => {
                        setIsUserMenuOpen(false)
                        handleNavigation('/dashboard')
                      }}
                    >
                      <div style={styles.itemContent}>
                        <span style={styles.itemIcon}>📊</span>
                        <span style={styles.itemText}>Dashboard</span>
                      </div>
                      <span style={styles.itemArrow}>→</span>
                    </button>
                    <button 
                      style={styles.dropdownItem}
                      className="dropdown-item"
                      onClick={() => {
                        setIsUserMenuOpen(false)
                        handleNavigation('/profile')
                      }}
                    >
                      <div style={styles.itemContent}>
                        <span style={styles.itemIcon}>✏️</span>
                        <span style={styles.itemText}>Edit Profile</span>
                      </div>
                      <span style={styles.itemArrow}>→</span>
                    </button>
                    <button 
                      style={styles.dropdownItem}
                      className="dropdown-item"
                      onClick={() => {
                        setIsUserMenuOpen(false)
                        handleNavigation('/login')
                      }}
                    >
                      <div style={styles.itemContent}>
                        <span style={styles.itemIcon}>🚪</span>
                        <span style={styles.itemText}>Logout</span>
                      </div>
                      <span style={styles.itemArrow}>→</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* AI Tutors Sidebar */}
      <div 
        className={`sidebar-overlay ${isSidebarOpen ? 'active' : ''}`}
        onClick={() => {
          console.log('Overlay clicked, closing sidebar')
          setIsSidebarOpen(false)
          document.body.classList.remove('sidebar-open')
        }}
      />
      
      <div className={`sidebar-container ${isSidebarOpen ? 'active' : ''}`}>
        {/* Sidebar Header */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px'
          }}>
            <div style={{
              fontSize: '28px',
              background: 'linear-gradient(135deg, #4da6ff, #3399ff)',
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white'
            }}>
              🧠
            </div>
            <div>
              <div style={{
                fontSize: '20px',
                fontWeight: '700',
                color: '#333'
              }}>AI Tutors</div>
              <div style={{
                fontSize: '11px',
                color: '#4da6ff',
                fontWeight: '500',
                marginTop: '2px'
              }}>Powered by AI</div>
            </div>
          </div>
          <button 
            style={{
              background: 'rgba(0, 0, 0, 0.05)',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#666',
              padding: '0',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease'
            }}
            onClick={() => {
              console.log('Close button clicked')
              setIsSidebarOpen(false)
              document.body.classList.remove('sidebar-open')
            }}
          >
            ×
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="sidebar-content">
          <div style={{
            padding: '20px',
            background: 'linear-gradient(135deg, #f8fbff, #e6f2ff)',
            borderRadius: '16px',
            textAlign: 'center',
            margin: '20px 0'
          }}>
            <span style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#333',
              display: 'block',
              marginBottom: '5px'
            }}>Hello, {userData.name.split(' ')[0]}! 👋</span>
            <span style={{
              fontSize: '13px',
              color: '#666',
              display: 'block'
            }}>Choose an AI tutor to start learning</span>
          </div>

          <div style={{ marginBottom: '25px' }}>
            <div style={{ marginBottom: '12px' }}>
              <span style={{
                fontSize: '12px',
                fontWeight: '600',
                color: '#4da6ff',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>AI Learning Suite</span>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}>
              {aiTutorSections.map((tutor) => (
                <button
                  key={tutor.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    padding: '15px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    background: '#f8fbff',
                    border: '2px solid transparent',
                    width: '100%',
                    textAlign: 'left'
                  }}
                  className="sidebar-item-main"
                  onClick={() => {
                    console.log(`🎯 Clicking AI Tutor: ${tutor.name} -> ${tutor.path}`)
                    handleAITutorClick(tutor.path)
                  }}
                >
                  <div style={{
                    width: '45px',
                    height: '45px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    background: 'linear-gradient(135deg, #4da6ff, #3399ff)',
                    color: 'white'
                  }}>
                    {tutor.icon}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '4px'
                    }}>
                      <span style={{
                        fontSize: '15px',
                        fontWeight: '600',
                        color: '#333'
                      }}>{tutor.name}</span>
                      <span style={{
                        background: '#ff4d4d',
                        color: 'white',
                        fontSize: '9px',
                        fontWeight: '600',
                        padding: '2px 6px',
                        borderRadius: '8px'
                      }}>NEW</span>
                    </div>
                    <span style={{
                      fontSize: '12px',
                      color: '#666',
                      lineHeight: '1.4'
                    }}>{tutor.description}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div style={{
            padding: '20px 0',
            textAlign: 'center',
            borderTop: '1px solid rgba(0, 0, 0, 0.05)'
          }}>
            <div style={{
              fontSize: '12px',
              color: '#666',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <span>⚡</span>
              <span>AI powered learning experience</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header