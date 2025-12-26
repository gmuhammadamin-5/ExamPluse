import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const HowItWorks = () => {
  const { openAuthModal } = useAuth();
  const [activeStep, setActiveStep] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  const steps = [
    {
      number: '01',
      title: 'Register',
      description: 'Create a free account in 30 seconds',
      icon: 'fas fa-user-plus',
      color: '#1e90ff',
      gradient: 'linear-gradient(135deg, #1e90ff, #00bfff)'
    },
    {
      number: '02',
      title: 'Choose Test',
      description: 'Select Listening, Reading, Writing, or Speaking',
      icon: 'fas fa-tasks',
      color: '#00bfff',
      gradient: 'linear-gradient(135deg, #00bfff, #87cefa)'
    },
    {
      number: '03',
      title: 'Take Exam',
      description: '60-90 minutes timed session',
      icon: 'fas fa-pencil-alt',
      color: '#87cefa',
      gradient: 'linear-gradient(135deg, #87cefa, #4682b4)'
    },
    {
      number: '04',
      title: 'Get Results',
      description: 'Band 1-9 score with detailed tips',
      icon: 'fas fa-chart-bar',
      color: '#4682b4',
      gradient: 'linear-gradient(135deg, #4682b4, #4169e1)'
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

  // Toza gradient fon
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
              <i className="fas fa-play-circle"></i>
              HOW IT WORKS
            </span>
          </div>
          
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: '800',
            lineHeight: '1.2',
            color: '#1a365d',
            marginBottom: '20px'
          }}>
            How <span style={{
              background: 'linear-gradient(90deg, #1e90ff, #00bfff, #87cefa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>ExamPulse</span> Works
          </h2>
          
          <p style={{
            fontSize: '1.2rem',
            color: '#4a5568',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Four simple steps from registration to achieving your target band score
          </p>
        </div>

        {/* Steps - Features'dagi Effectlar bilan */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '30px',
          marginBottom: '80px'
        }}>
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            const isVisibleStep = isVisible || index === 0;
            
            return (
              <div
                key={index}
                style={{
                  transform: isVisibleStep ? 'translateY(0)' : 'translateY(50px)',
                  opacity: isVisibleStep ? 1 : 0,
                  transition: `all 0.6s ease ${index * 0.2}s`
                }}
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
                onClick={() => setActiveStep(index === activeStep ? null : index)}
              >
                {/* Features'dagi Effectli Card */}
                <div style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '40px 30px',
                  border: `2px solid ${isActive ? step.color : '#e2e8f0'}`,
                  boxShadow: isActive 
                    ? `0 25px 50px ${step.color}30` 
                    : '0 10px 30px rgba(30, 144, 255, 0.1)',
                  height: '100%',
                  minHeight: '320px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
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
                      background: `radial-gradient(circle, ${step.color}20 0%, transparent 70%)`,
                      filter: 'blur(30px)',
                      opacity: 0.5,
                      zIndex: 1,
                      animation: 'pulseGlow 2s infinite'
                    }} />
                  )}

                  {/* Step number - yuqori chap */}
                  <div style={{
                    position: 'absolute',
                    top: '15px',
                    left: '15px',
                    background: step.gradient,
                    color: 'white',
                    width: '45px',
                    height: '45px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    fontWeight: '700',
                    boxShadow: `0 8px 20px ${step.color}40`,
                    transform: isActive ? 'scale(1.1)' : 'scale(1)',
                    transition: 'transform 0.3s ease',
                    zIndex: 2
                  }}>
                    {step.number}
                  </div>
                  
                  {/* Icon - markazda */}
                  <div style={{
                    width: '90px',
                    height: '90px',
                    background: step.gradient,
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '36px',
                    color: 'white',
                    margin: '50px 0 30px',
                    boxShadow: `0 15px 35px ${step.color}40`,
                    transform: isActive ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0)',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    position: 'relative',
                    zIndex: 2
                  }}>
                    <i className={step.icon}></i>
                    
                    {/* Icon glow */}
                    <div style={{
                      position: 'absolute',
                      top: '-10px',
                      left: '-10px',
                      right: '-10px',
                      bottom: '-10px',
                      background: `radial-gradient(circle, ${step.color}40 0%, transparent 70%)`,
                      filter: 'blur(15px)',
                      opacity: isActive ? 0.8 : 0,
                      transition: 'opacity 0.3s ease',
                      zIndex: -1
                    }} />
                  </div>
                  
                  {/* Title */}
                  <h3 style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    color: '#1a365d',
                    marginBottom: '15px',
                    lineHeight: '1.4',
                    position: 'relative',
                    zIndex: 2,
                    transform: isActive ? 'translateY(-5px)' : 'translateY(0)',
                    transition: 'transform 0.3s ease'
                  }}>
                    {step.title}
                  </h3>
                  
                  {/* Description */}
                  <p style={{
                    color: '#4a5568',
                    fontSize: '15px',
                    lineHeight: '1.6',
                    flex: '1',
                    position: 'relative',
                    zIndex: 2,
                    transform: isActive ? 'translateY(-5px)' : 'translateY(0)',
                    transition: 'transform 0.3s ease'
                  }}>
                    {step.description}
                  </p>
                  
                  {/* Hoverda ko'rinadigan qo'shimcha ma'lumot */}
                  {isActive && (
                    <div style={{
                      marginTop: '20px',
                      padding: '15px',
                      background: `${step.color}10`,
                      borderRadius: '8px',
                      border: `1px solid ${step.color}30`,
                      width: '100%',
                      animation: 'slideUp 0.3s ease',
                      position: 'relative',
                      zIndex: 2
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        color: step.color,
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        <i className="fas fa-check-circle"></i>
                        <span>
                          {index === 0 && 'No credit card required • Instant access'}
                          {index === 1 && 'All skill levels • Full-length tests'}
                          {index === 2 && 'Real exam simulation • Time tracking'}
                          {index === 3 && 'Instant feedback • Personalized tips'}
                        </span>
                      </div>
                    </div>
                  )}
                  
                  {/* Bottom accent - Hoverda */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: step.gradient,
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
            Ready to Start Your IELTS Journey?
          </h3>
          
          <p style={{
            color: '#4a5568',
            fontSize: '1.1rem',
            maxWidth: '600px',
            margin: '0 auto 40px',
            lineHeight: '1.6'
          }}>
            Join thousands of successful students who achieved their target band score 
            with ExamPulse. Start free today.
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
              gap: '12px',
              transition: 'all 0.3s ease',
              boxShadow: '0 12px 30px rgba(30, 144, 255, 0.3)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(30, 144, 255, 0.4)';
              
              // Button glow effect
              const glow = document.createElement('div');
              glow.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
                filter: blur(10px);
                opacity: 0;
                animation: buttonGlow 0.5s ease;
              `;
              e.currentTarget.appendChild(glow);
              setTimeout(() => glow.remove(), 500);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(30, 144, 255, 0.3)';
            }}
          >
            <i className="fas fa-rocket"></i>
            Start Your Journey Now
            <i className="fas fa-arrow-right" style={{ marginLeft: '10px' }}></i>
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
        
        @keyframes buttonGlow {
          0% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 0.5; transform: scale(1.2); }
          100% { opacity: 0; transform: scale(1.5); }
        }
        
        /* Responsive */
        @media (max-width: 1024px) {
          .steps-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 30px !important;
          }
        }
        
        @media (max-width: 768px) {
          .steps-grid {
            grid-template-columns: 1fr !important;
            gap: 25px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HowItWorks;