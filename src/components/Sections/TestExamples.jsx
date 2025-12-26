import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const TestExamples = () => {
  const { openAuthModal } = useAuth();
  const [activeTest, setActiveTest] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  const tests = [
    {
      type: 'Full IELTS Test',
      duration: '2h 45m',
      sections: 'All 4',
      price: 'Free',
      icon: 'fas fa-globe',
      color: '#1e90ff',
      gradient: 'linear-gradient(135deg, #1e90ff, #00bfff)',
      features: ['Listening', 'Reading', 'Writing', 'Speaking']
    },
    {
      type: 'Listening Only',
      duration: '30m',
      sections: 'Audio',
      price: 'Free',
      icon: 'fas fa-headphones',
      color: '#00bfff',
      gradient: 'linear-gradient(135deg, #00bfff, #87cefa)',
      features: ['4 Sections', '40 Questions', 'Real Audio']
    },
    {
      type: 'Reading Only',
      duration: '60m',
      sections: 'Texts',
      price: 'Free',
      icon: 'fas fa-book-open',
      color: '#87cefa',
      gradient: 'linear-gradient(135deg, #87cefa, #4682b4)',
      features: ['3 Passages', '40 Questions', 'Academic & General']
    }
  ];

  useEffect(() => {
    // Scroll observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // Hero orqa fon - HowItWorks bilan bir xil
  const backgroundStyle = {
    position: 'relative',
    padding: '100px 0',
    background: 'linear-gradient(135deg, #f0f8ff 0%, #e6f7ff 50%, #d6f0ff 100%)',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center'
  };

  return (
    <section ref={sectionRef} style={backgroundStyle}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 30px',
        width: '100%'
      }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '80px',
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease'
        }}>
          <div style={{
            background: 'linear-gradient(90deg, #1e90ff, #00bfff)',
            padding: '12px 30px',
            borderRadius: '8px',
            display: 'inline-block',
            marginBottom: '25px',
            boxShadow: '0 10px 25px rgba(30, 144, 255, 0.3)'
          }}>
            <span style={{
              color: 'white',
              fontWeight: '600',
              fontSize: '15px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <i className="fas fa-vial"></i>
              PRACTICE TESTS
            </span>
          </div>
          
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: '800',
            lineHeight: '1.2',
            color: '#1a365d',
            marginBottom: '20px'
          }}>
            Start Your <span style={{
              background: 'linear-gradient(90deg, #1e90ff, #00bfff, #87cefa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Practice</span> Today
          </h2>
          
          <p style={{
            fontSize: '1.2rem',
            color: '#4a5568',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Choose from our comprehensive collection of IELTS practice tests.
            All tests are 100% free and simulate real exam conditions.
          </p>
        </div>

        {/* Test Cards - Features effectlari bilan */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '30px',
          marginBottom: '80px'
        }}>
          {tests.map((test, index) => {
            const isActive = activeTest === index;
            const isVisibleStep = isVisible || index === 0;
            
            return (
              <div
                key={index}
                style={{
                  transform: isVisibleStep ? 'translateY(0)' : 'translateY(50px)',
                  opacity: isVisibleStep ? 1 : 0,
                  transition: `all 0.6s ease ${index * 0.2}s`
                }}
                onMouseEnter={() => setActiveTest(index)}
                onMouseLeave={() => setActiveTest(null)}
                onClick={() => setActiveTest(index === activeTest ? null : index)}
              >
                {/* Test Card - Features dizayni */}
                <div style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '35px 30px',
                  border: `2px solid ${isActive ? test.color : '#e2e8f0'}`,
                  boxShadow: isActive 
                    ? `0 25px 50px ${test.color}30` 
                    : '0 10px 30px rgba(30, 144, 255, 0.1)',
                  height: '100%',
                  minHeight: '380px',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  transform: isActive ? 'translateY(-10px)' : 'translateY(0)'
                }}>
                  {/* Glow effect */}
                  {isActive && (
                    <div style={{
                      position: 'absolute',
                      top: '-50%',
                      left: '-50%',
                      right: '-50%',
                      bottom: '-50%',
                      background: `radial-gradient(circle, ${test.color}20 0%, transparent 70%)`,
                      filter: 'blur(30px)',
                      opacity: 0.5,
                      zIndex: 1,
                      animation: 'pulseGlow 2s infinite'
                    }} />
                  )}

                  {/* Icon */}
                  <div style={{
                    width: '70px',
                    height: '70px',
                    background: test.gradient,
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '30px',
                    color: 'white',
                    marginBottom: '25px',
                    boxShadow: `0 12px 30px ${test.color}40`,
                    transform: isActive ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0)',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    position: 'relative',
                    zIndex: 2
                  }}>
                    <i className={test.icon}></i>
                    
                    {/* Icon glow */}
                    <div style={{
                      position: 'absolute',
                      top: '-10px',
                      left: '-10px',
                      right: '-10px',
                      bottom: '-10px',
                      background: `radial-gradient(circle, ${test.color}40 0%, transparent 70%)`,
                      filter: 'blur(15px)',
                      opacity: isActive ? 0.8 : 0,
                      transition: 'opacity 0.3s ease',
                      zIndex: -1
                    }} />
                  </div>

                  {/* Test Type */}
                  <h3 style={{
                    fontSize: '22px',
                    fontWeight: '700',
                    color: '#1a365d',
                    marginBottom: '15px',
                    position: 'relative',
                    zIndex: 2
                  }}>
                    {test.type}
                  </h3>

                  {/* Duration Badge */}
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    background: `${test.color}15`,
                    padding: '8px 16px',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    border: `1px solid ${test.color}30`
                  }}>
                    <i className="fas fa-clock" style={{ 
                      color: test.color, 
                      marginRight: '8px',
                      fontSize: '14px'
                    }}></i>
                    <span style={{ 
                      color: test.color,
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      {test.duration}
                    </span>
                  </div>

                  {/* Test Details */}
                  <div style={{ 
                    marginBottom: '25px',
                    flex: '1'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px 0',
                      borderBottom: '1px solid #e2e8f0'
                    }}>
                      <span style={{ color: '#718096', fontSize: '14px' }}>Sections:</span>
                      <span style={{ color: '#1a365d', fontWeight: '600', fontSize: '15px' }}>
                        {test.sections}
                      </span>
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px 0',
                      borderBottom: '1px solid #e2e8f0'
                    }}>
                      <span style={{ color: '#718096', fontSize: '14px' }}>Price:</span>
                      <span style={{ 
                        color: test.color, 
                        fontWeight: '700', 
                        fontSize: '18px',
                        background: `${test.color}15`,
                        padding: '4px 12px',
                        borderRadius: '6px'
                      }}>
                        {test.price}
                      </span>
                    </div>
                    
                    {/* Features list - hoverda ko'rinadi */}
                    {isActive && (
                      <div style={{
                        marginTop: '20px',
                        animation: 'slideUp 0.3s ease'
                      }}>
                        <div style={{ 
                          color: test.color,
                          fontWeight: '600',
                          marginBottom: '10px',
                          fontSize: '14px'
                        }}>
                          <i className="fas fa-check-circle" style={{ marginRight: '8px' }}></i>
                          Includes:
                        </div>
                        <div style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '8px'
                        }}>
                          {test.features.map((feature, idx) => (
                            <span 
                              key={idx}
                              style={{
                                background: `${test.color}10`,
                                color: test.color,
                                padding: '4px 10px',
                                borderRadius: '4px',
                                fontSize: '12px',
                                fontWeight: '500'
                              }}
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Start Button */}
                  <button 
                    onClick={() => openAuthModal('register')}
                    style={{
                      background: test.gradient,
                      color: 'white',
                      border: 'none',
                      padding: '14px 20px',
                      borderRadius: '8px',
                      fontSize: '15px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      transition: 'all 0.3s ease',
                      boxShadow: `0 8px 25px ${test.color}40`,
                      position: 'relative',
                      zIndex: 2,
                      width: '100%'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = `0 12px 30px ${test.color}60`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = `0 8px 25px ${test.color}40`;
                    }}
                  >
                    <i className="fas fa-play"></i>
                    Start Now
                  </button>
                  
                  {/* Bottom accent - Hoverda */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: test.gradient,
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.4s ease',
                    borderRadius: '0 0 12px 12px'
                  }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '50px 40px',
          marginBottom: '60px',
          boxShadow: '0 15px 35px rgba(30, 144, 255, 0.1)',
          border: '2px solid rgba(30, 144, 255, 0.1)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '40px',
            textAlign: 'center'
          }}>
            <div>
              <div style={{
                fontSize: '42px',
                fontWeight: '800',
                background: 'linear-gradient(90deg, #1e90ff, #00bfff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '10px'
              }}>
                500+
              </div>
              <div style={{
                color: '#4a5568',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                Practice Tests
              </div>
            </div>
            
            <div>
              <div style={{
                fontSize: '42px',
                fontWeight: '800',
                background: 'linear-gradient(90deg, #00bfff, #87cefa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '10px'
              }}>
                10K+
              </div>
              <div style={{
                color: '#4a5568',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                Questions Bank
              </div>
            </div>
            
            <div>
              <div style={{
                fontSize: '42px',
                fontWeight: '800',
                background: 'linear-gradient(90deg, #87cefa, #4682b4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '10px'
              }}>
                99%
              </div>
              <div style={{
                color: '#4a5568',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                Accuracy Rate
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '60px 40px',
          boxShadow: '0 20px 40px rgba(30, 144, 255, 0.15)',
          border: '2px solid rgba(30, 144, 255, 0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{
            fontSize: '2.2rem',
            fontWeight: '700',
            color: '#1a365d',
            marginBottom: '20px'
          }}>
            Ready to Ace Your IELTS?
          </h3>
          
          <p style={{
            color: '#4a5568',
            fontSize: '1.1rem',
            maxWidth: '600px',
            margin: '0 auto 40px',
            lineHeight: '1.6'
          }}>
            All practice tests are completely free. No subscriptions, no hidden fees.
            Start practicing today and achieve your target band score.
          </p>
          
          <button 
            onClick={() => openAuthModal('register')}
            style={{
              background: 'linear-gradient(90deg, #1e90ff, #00bfff)',
              color: 'white',
              border: 'none',
              padding: '18px 45px',
              borderRadius: '8px',
              fontSize: '17px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              transition: 'all 0.3s ease',
              boxShadow: '0 12px 30px rgba(30, 144, 255, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(30, 144, 255, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(30, 144, 255, 0.3)';
            }}
          >
            <i className="fas fa-rocket"></i>
            Get Started Free
          </button>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(10px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Responsive */
        @media (max-width: 1024px) {
          .tests-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 30px !important;
          }
          
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 30px !important;
          }
        }
        
        @media (max-width: 768px) {
          .tests-grid {
            grid-template-columns: 1fr !important;
            gap: 25px !important;
          }
          
          .stats-grid {
            grid-template-columns: 1fr !important;
            gap: 25px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default TestExamples;