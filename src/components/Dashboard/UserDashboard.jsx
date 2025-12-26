import React, { useState, useEffect, useRef } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

const UserDashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(true)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  useEffect(() => {
    if (!user) {
      navigate('/')
      return
    }

    // Mouse tracking for 3D effects
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1200)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [user, navigate])

  // Hero background with mouse tracking - Leaderboard bilan bir xil
  const heroStyle = {
    position: 'relative',
    padding: '100px 0 60px',
    background: `
      radial-gradient(circle at ${50 + mousePosition.x * 10}% ${50 + mousePosition.y * 10}%, 
        rgba(30, 144, 255, 0.15) 0%, 
        rgba(135, 206, 250, 0.1) 25%, 
        rgba(240, 248, 255, 0.05) 50%, 
        transparent 70%
      ),
      linear-gradient(135deg, #f0f8ff 0%, #e6f7ff 50%, #d6f0ff 100%)
    `,
    minHeight: '100vh',
    overflow: 'hidden'
  }

  // Loading component - Leaderboard bilan bir xil
  const LoadingSection = () => (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      textAlign: 'center'
    }}>
      <div style={{
        width: '100px',
        height: '100px',
        background: 'linear-gradient(135deg, #1e90ff, #00bfff, #87cefa)',
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '40px',
        fontWeight: 'bold',
        color: 'white',
        boxShadow: '0 20px 40px rgba(30, 144, 255, 0.4)',
        margin: '0 auto 30px',
        animation: 'pulse 1.5s infinite ease-in-out'
      }}>
        EP
      </div>
      
      <div style={{
        fontSize: '2.2rem',
        fontWeight: '800',
        marginBottom: '15px',
        display: 'flex',
        justifyContent: 'center',
        gap: '5px'
      }}>
        <span style={{ color: '#1a365d' }}>Loading</span>
        <span style={{
          background: 'linear-gradient(90deg, #1e90ff, #00bfff, #87cefa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>Dashboard</span>
      </div>
      
      <div style={{
        width: '200px',
        height: '3px',
        background: 'rgba(30, 144, 255, 0.1)',
        borderRadius: '2px',
        margin: '0 auto',
        overflow: 'hidden'
      }}>
        <div style={{
          height: '100%',
          background: 'linear-gradient(90deg, #1e90ff, #00bfff)',
          borderRadius: '2px',
          width: '60%',
          animation: 'loadingProgress 1.5s ease-in-out infinite'
        }} />
      </div>
    </div>
  )

  // Add CSS animations
  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = `
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      
      @keyframes loadingProgress {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(250%); }
      }
      
      @keyframes floatCard {
        0%, 100% { transform: translateY(0) rotateX(0deg) rotateY(0deg); }
        50% { transform: translateY(-10px) rotateX(5deg) rotateY(5deg); }
      }
      
      @keyframes shimmer {
        0% { background-position: -200% center; }
        100% { background-position: 200% center; }
      }
    `
    document.head.appendChild(style)
    
    return () => {
      document.head.removeChild(style)
    }
  }, [])

  if (!user || isLoading) {
    return (
      <section style={heroStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 30px' }}>
          <LoadingSection />
        </div>
      </section>
    )
  }

  // ========== FUNKSIYALAR ==========
  // BU FUNKSIYALAR KOMPONENT ICHIDA BO'LISHI KERAK
  const getUserProgress = () => {
    return {
      listening: { averageBand: 6.5, testsTaken: 3 },
      reading: { averageBand: 7.0, testsTaken: 4 },
      writing: { averageBand: 6.0, testsTaken: 2 },
      speaking: { averageBand: 6.8, testsTaken: 5 }
    }
  }

  const getRecentResults = (limit = 4) => {
    return [
      { id: 1, testType: 'listening', testTitle: 'IELTS Practice Test 1', bandScore: 7.5, date: new Date().toISOString() },
      { id: 2, testType: 'reading', testTitle: 'Academic Reading Test', bandScore: 7.0, date: new Date(Date.now() - 86400000).toISOString() },
      { id: 3, testType: 'writing', testTitle: 'Task 2 - Opinion Essay', bandScore: 6.5, date: new Date(Date.now() - 172800000).toISOString() },
      { id: 4, testType: 'speaking', testTitle: 'Part 2 - Cue Card', bandScore: 7.0, date: new Date(Date.now() - 259200000).toISOString() }
    ].slice(0, limit)
  }
  // ========== FUNKSIYALAR TUGADI ==========

  // Funksiyalarni chaqirish
  const progress = getUserProgress()
  const recentResults = getRecentResults(4)
  const targetBand = parseFloat(user.targetBand) || 6.5

  const stats = [
    {
      title: 'Average Band',
      value: (Object.values(progress).reduce((sum, data) => sum + (data.averageBand || 0), 0) / 4 || 0).toFixed(1),
      change: '+0.3',
      icon: '📊',
      color: '#1e90ff',
      gradient: 'linear-gradient(135deg, #1e90ff, #00bfff)'
    },
    {
      title: 'Tests Completed',
      value: Object.values(progress).reduce((sum, data) => sum + (data.testsTaken || 0), 0),
      change: '+2',
      icon: '✅',
      color: '#10B981',
      gradient: 'linear-gradient(135deg, #10B981, #34D399)'
    },
    {
      title: 'Study Streak',
      value: '7 days',
      change: '+1',
      icon: '🔥',
      color: '#F59E0B',
      gradient: 'linear-gradient(135deg, #F59E0B, #FBBF24)'
    },
    {
      title: 'Target Progress',
      value: `${Math.min(((Object.values(progress).reduce((sum, data) => sum + (data.averageBand || 0), 0) / 4 || 0) / targetBand * 100), 100).toFixed(0)}%`,
      change: 'On Track',
      icon: '🎯',
      color: '#8B5CF6',
      gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)'
    }
  ]

  const skillCards = [
    {
      type: 'speaking',
      title: 'Speaking',
      icon: '🎤',
      progress: progress.speaking?.averageBand || 0,
      target: targetBand,
      tests: progress.speaking?.testsTaken || 0,
      color: '#10B981',
      gradient: 'linear-gradient(135deg, #10B981, #34D399)'
    },
    {
      type: 'listening',
      title: 'Listening',
      icon: '🎧',
      progress: progress.listening?.averageBand || 0,
      target: targetBand,
      tests: progress.listening?.testsTaken || 0,
      color: '#1e90ff',
      gradient: 'linear-gradient(135deg, #1e90ff, #00bfff)'
    },
    {
      type: 'reading',
      title: 'Reading',
      icon: '📚',
      progress: progress.reading?.averageBand || 0,
      target: targetBand,
      tests: progress.reading?.testsTaken || 0,
      color: '#F59E0B',
      gradient: 'linear-gradient(135deg, #F59E0B, #FBBF24)'
    },
    {
      type: 'writing',
      title: 'Writing',
      icon: '✏️',
      progress: progress.writing?.averageBand || 0,
      target: targetBand,
      tests: progress.writing?.testsTaken || 0,
      color: '#EF4444',
      gradient: 'linear-gradient(135deg, #EF4444, #F87171)'
    }
  ]

  const QuickAction = ({ icon, title, description, action, color, gradient }) => (
    <div 
      onClick={action}
      style={{
        background: 'white',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 10px 30px rgba(30, 144, 255, 0.1)',
        border: '2px solid rgba(30, 144, 255, 0.1)',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        animation: 'floatCard 4s ease-in-out infinite',
        animationDelay: Math.random() * 2 + 's',
        transformStyle: 'preserve-3d'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px) rotateX(10deg) rotateY(10deg)'
        e.currentTarget.style.boxShadow = `0 20px 40px ${color}40`
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) rotateX(0) rotateY(0)'
        e.currentTarget.style.boxShadow = '0 10px 30px rgba(30, 144, 255, 0.1)'
      }}
    >
      <div style={{
        width: '50px',
        height: '50px',
        background: gradient,
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        color: 'white',
        flexShrink: 0,
        boxShadow: `0 8px 20px ${color}40`
      }}>
        {icon}
      </div>
      <div style={{ flex: '1' }}>
        <h4 style={{ 
          color: '#1a365d', 
          fontSize: '16px', 
          fontWeight: '600', 
          marginBottom: '5px' 
        }}>
          {title}
        </h4>
        <p style={{ 
          color: '#718096', 
          fontSize: '13px', 
          margin: 0,
          lineHeight: '1.4'
        }}>
          {description}
        </p>
      </div>
      <div style={{ 
        color: color,
        fontSize: '20px',
        fontWeight: 'bold'
      }}>
        →
      </div>
    </div>
  )

  const getScoreColor = (score) => {
    if (score >= 7) return '#10B981'
    if (score >= 6) return '#F59E0B'
    return '#EF4444'
  }

  return (
    <section style={heroStyle} ref={containerRef}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '0 30px',
        position: 'relative',
        zIndex: 2
      }}>
        
        {/* Header */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '40px',
          marginBottom: '30px',
          boxShadow: '0 20px 40px rgba(30, 144, 255, 0.15)',
          border: '2px solid rgba(30, 144, 255, 0.1)',
          transform: `rotateX(${mousePosition.y * 0.5}deg) rotateY(${mousePosition.x * 0.5}deg)`,
          transition: 'transform 0.3s ease'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
            <div>
              <div style={{
                background: 'linear-gradient(90deg, #1e90ff, #00bfff)',
                padding: '8px 20px',
                borderRadius: '8px',
                display: 'inline-block',
                marginBottom: '15px',
                boxShadow: '0 8px 20px rgba(30, 144, 255, 0.3)'
              }}>
                <span style={{
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <i className="fas fa-home"></i>
                  DASHBOARD
                </span>
              </div>
              
              <h1 style={{
                fontSize: 'clamp(2.2rem, 5vw, 2.8rem)',
                fontWeight: '800',
                color: '#1a365d',
                marginBottom: '10px'
              }}>
                Welcome back, <span style={{
                  background: 'linear-gradient(90deg, #1e90ff, #00bfff, #87cefa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>{user.firstName}</span>! 👋
              </h1>
              
              <p style={{
                color: '#4a5568',
                fontSize: '1.1rem',
                maxWidth: '600px'
              }}>
                Track your progress and continue your IELTS preparation journey
              </p>
            </div>
            
            <button 
              onClick={() => navigate('/tests')}
              style={{
                background: 'linear-gradient(90deg, #1e90ff, #00bfff)',
                color: 'white',
                border: 'none',
                padding: '15px 35px',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s ease',
                boxShadow: '0 12px 30px rgba(30, 144, 255, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)'
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(30, 144, 255, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(30, 144, 255, 0.3)'
              }}
            >
              <i className="fas fa-rocket"></i>
              Start New Test
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '25px',
          marginBottom: '40px'
        }}>
          {stats.map((stat, index) => (
            <div 
              key={index}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '30px',
                boxShadow: '0 15px 35px rgba(30, 144, 255, 0.1)',
                border: '2px solid rgba(30, 144, 255, 0.1)',
                transition: 'all 0.3s ease',
                transformStyle: 'preserve-3d'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) rotateX(10deg)'
                e.currentTarget.style.boxShadow = `0 25px 50px ${stat.color}30`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) rotateX(0)'
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(30, 144, 255, 0.1)'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                marginBottom: '20px'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: stat.gradient,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  color: 'white',
                  boxShadow: `0 10px 25px ${stat.color}40`
                }}>
                  {stat.icon}
                </div>
                <div>
                  <div style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    color: '#1a365d',
                    marginBottom: '5px'
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: '#718096',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>
                    {stat.title}
                  </div>
                </div>
              </div>
              
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: `${stat.color}15`,
                padding: '8px 15px',
                borderRadius: '20px',
                fontSize: '13px',
                fontWeight: '600',
                color: stat.color
              }}>
                <i className="fas fa-arrow-up" style={{ fontSize: '12px' }}></i>
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 350px',
          gap: '30px',
          marginBottom: '40px'
        }}>
          {/* Skills Overview */}
          <div>
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '30px',
              marginBottom: '30px',
              boxShadow: '0 15px 35px rgba(30, 144, 255, 0.1)',
              border: '2px solid rgba(30, 144, 255, 0.1)'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '25px'
              }}>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#1a365d'
                }}>
                  Skills Progress
                </h2>
                <Link 
                  to="/results" 
                  style={{
                    color: '#1e90ff',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  View Analytics <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '20px'
              }}>
                {skillCards.map((skill) => (
                  <div 
                    key={skill.type}
                    style={{
                      background: 'white',
                      borderRadius: '12px',
                      padding: '25px',
                      border: `2px solid ${skill.color}30`,
                      boxShadow: `0 10px 25px ${skill.color}20`,
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)'
                      e.currentTarget.style.boxShadow = `0 15px 35px ${skill.color}30`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = `0 10px 25px ${skill.color}20`
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px',
                      marginBottom: '20px'
                    }}>
                      <div style={{
                        width: '50px',
                        height: '50px',
                        background: skill.gradient,
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '22px',
                        color: 'white',
                        boxShadow: `0 8px 20px ${skill.color}40`
                      }}>
                        {skill.icon}
                      </div>
                      <div>
                        <h3 style={{
                          fontSize: '16px',
                          fontWeight: '700',
                          color: '#1a365d',
                          marginBottom: '5px'
                        }}>
                          {skill.title}
                        </h3>
                        <div style={{
                          display: 'flex',
                          gap: '15px',
                          fontSize: '13px',
                          color: '#718096'
                        }}>
                          <span>Band {skill.progress.toFixed(1)}</span>
                          <span>{skill.tests} tests</span>
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '12px',
                        color: '#718096',
                        marginBottom: '8px'
                      }}>
                        <span>Current: {skill.progress.toFixed(1)}</span>
                        <span>Target: {skill.target}</span>
                      </div>
                      <div style={{
                        height: '6px',
                        background: 'rgba(30, 144, 255, 0.1)',
                        borderRadius: '3px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          height: '100%',
                          background: skill.gradient,
                          borderRadius: '3px',
                          width: `${Math.min((skill.progress / skill.target) * 100, 100)}%`,
                          transition: 'width 0.5s ease'
                        }} />
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => navigate('/tests')}
                      style={{
                        width: '100%',
                        background: `${skill.color}15`,
                        color: skill.color,
                        border: `1px solid ${skill.color}30`,
                        padding: '10px',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = skill.color
                        e.currentTarget.style.color = 'white'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = `${skill.color}15`
                        e.currentTarget.style.color = skill.color
                      }}
                    >
                      Practice {skill.title}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Recent Activity */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '30px',
              marginBottom: '30px',
              boxShadow: '0 15px 35px rgba(30, 144, 255, 0.1)',
              border: '2px solid rgba(30, 144, 255, 0.1)'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '25px'
              }}>
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: '700',
                  color: '#1a365d'
                }}>
                  Recent Activity
                </h3>
                <Link 
                  to="/results" 
                  style={{
                    color: '#1e90ff',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  View All <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {recentResults.length > 0 ? (
                  recentResults.map((result) => {
                    const scoreColor = getScoreColor(result.bandScore)
                    return (
                      <div 
                        key={result.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '15px',
                          padding: '15px',
                          background: 'rgba(248, 250, 252, 0.8)',
                          borderRadius: '10px',
                          border: '1px solid rgba(226, 232, 240, 0.5)',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'white'
                          e.currentTarget.style.boxShadow = '0 8px 20px rgba(30, 144, 255, 0.1)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(248, 250, 252, 0.8)'
                          e.currentTarget.style.boxShadow = 'none'
                        }}
                      >
                        <div style={{
                          width: '40px',
                          height: '40px',
                          background: `${scoreColor}15`,
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '18px',
                          color: scoreColor
                        }}>
                          {result.testType === 'speaking' ? '🎤' :
                           result.testType === 'listening' ? '🎧' :
                           result.testType === 'reading' ? '📚' : '✏️'}
                        </div>
                        <div style={{ flex: '1' }}>
                          <h4 style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: '#1a365d',
                            marginBottom: '4px'
                          }}>
                            {result.testTitle}
                          </h4>
                          <p style={{
                            fontSize: '12px',
                            color: '#718096',
                            margin: 0
                          }}>
                            {new Date(result.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div style={{
                          background: scoreColor,
                          color: 'white',
                          padding: '6px 12px',
                          borderRadius: '6px',
                          fontSize: '14px',
                          fontWeight: '700',
                          minWidth: '40px',
                          textAlign: 'center'
                        }}>
                          {result.bandScore}
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <div style={{
                    textAlign: 'center',
                    padding: '30px 20px'
                  }}>
                    <div style={{
                      fontSize: '40px',
                      marginBottom: '15px'
                    }}>
                      📝
                    </div>
                    <p style={{
                      color: '#718096',
                      fontSize: '14px',
                      marginBottom: '20px'
                    }}>
                      No tests taken yet
                    </p>
                    <button 
                      onClick={() => navigate('/tests')}
                      style={{
                        background: 'transparent',
                        color: '#1e90ff',
                        border: '1px solid #1e90ff',
                        padding: '8px 20px',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Start Learning
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '30px',
              boxShadow: '0 15px 35px rgba(30, 144, 255, 0.1)',
              border: '2px solid rgba(30, 144, 255, 0.1)'
            }}>
              <h3 style={{
                fontSize: '1.2rem',
                fontWeight: '700',
                color: '#1a365d',
                marginBottom: '25px'
              }}>
                Quick Actions
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <QuickAction
                  icon="📅"
                  title="Study Plan"
                  description="View personalized schedule"
                  action={() => navigate('/study-plan')}
                  color="#8B5CF6"
                  gradient="linear-gradient(135deg, #8B5CF6, #A78BFA)"
                />
                <QuickAction
                  icon="🏆"
                  title="Leaderboard"
                  description="Compete with learners"
                  action={() => navigate('/leaderboard')}
                  color="#F59E0B"
                  gradient="linear-gradient(135deg, #F59E0B, #FBBF24)"
                />
                <QuickAction
                  icon="🎯"
                  title="Quick Test"
                  description="15-min practice session"
                  action={() => navigate('/tests')}
                  color="#10B981"
                  gradient="linear-gradient(135deg, #10B981, #34D399)"
                />
                <QuickAction
                  icon="📊"
                  title="Analytics"
                  description="Detailed insights"
                  action={() => navigate('/results')}
                  color="#1e90ff"
                  gradient="linear-gradient(135deg, #1e90ff, #00bfff)"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Motivation Section */}
        <div style={{
          background: 'linear-gradient(90deg, #1e90ff, #00bfff)',
          borderRadius: '20px',
          padding: '40px',
          boxShadow: '0 20px 40px rgba(30, 144, 255, 0.3)',
          border: '2px solid rgba(255, 255, 255, 0.2)',
          animation: 'floatCard 6s ease-in-out infinite'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '30px',
            flexWrap: 'wrap'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: 'white',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
              flexShrink: 0,
              boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1)'
            }}>
              🎯
            </div>
            
            <div style={{ flex: '1' }}>
              <h3 style={{
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: '700',
                marginBottom: '10px'
              }}>
                Daily Goal
              </h3>
              <p style={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '1rem',
                marginBottom: '20px'
              }}>
                Complete one practice test to stay on track for band {targetBand}
              </p>
              
              <div style={{
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '10px',
                padding: '15px',
                backdropFilter: 'blur(10px)'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '10px'
                }}>
                  <span style={{ color: 'white', fontSize: '14px' }}>Progress</span>
                  <span style={{ color: 'white', fontSize: '14px', fontWeight: '600' }}>3/5 tests</span>
                </div>
                <div style={{
                  height: '8px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    background: 'white',
                    borderRadius: '4px',
                    width: '60%'
                  }} />
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => navigate('/tests')}
              style={{
                background: 'white',
                color: '#1e90ff',
                border: 'none',
                padding: '15px 35px',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s ease',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.1)'
              }}
            >
              <i className="fas fa-rocket"></i>
              Start Practice
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default UserDashboard