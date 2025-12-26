import React, { useEffect, useState } from 'react';

const Features = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState(0);
  
  // Hero fonidan logo va ranglar
  const heroLogo = {
    text: "EP",
    gradient: "linear-gradient(135deg, #1e90ff, #00bfff, #87cefa)"
  };

  const features = [
    {
      icon: 'fas fa-file-alt',
      title: 'Realistic Mock Tests',
      description: 'Full-length IELTS exams with authentic questions and official test format simulation.',
      color: '#1e90ff'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Instant Scoring',
      description: 'Get band scores immediately with detailed explanations and personalized feedback.',
      color: '#00bfff'
    },
    {
      icon: 'fas fa-lock-open',
      title: 'Free & Unlimited',
      description: 'No subscriptions, access all materials forever. Complete preparation at zero cost.',
      color: '#87cefa'
    }
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    // Animatsiya uchun vaqt
    const interval = setInterval(() => {
      setTime(prev => prev + 0.01);
    }, 16);

    window.addEventListener('mousemove', handleMouseMove);

    // Cardlarni ketma-ket chiqish animatsiyasi
    const cards = document.querySelectorAll('.feature-card-hero');
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 200);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  // Dynamic gradient fon
  const backgroundStyle = {
    position: 'relative',
    padding: '120px 0',
    background: `
      radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, 
        rgba(30, 144, 255, 0.15) 0%, 
        rgba(135, 206, 250, 0.1) 25%, 
        rgba(240, 248, 255, 0.05) 50%, 
        transparent 70%
      ),
      linear-gradient(135deg, #f0f8ff 0%, #e6f7ff 50%, #d6f0ff 100%)
    `,
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden'
  };

  // Hero logo uchun 3D effekt
  const logo3D = {
    position: 'absolute',
    top: '40px',
    left: '40px',
    width: '80px',
    height: '80px',
    background: heroLogo.gradient,
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32px',
    fontWeight: 'bold',
    color: 'white',
    boxShadow: `
      0 20px 40px rgba(30, 144, 255, 0.4),
      inset 0 0 60px rgba(255, 255, 255, 0.3)
    `,
    border: '2px solid rgba(255, 255, 255, 0.5)',
    transformStyle: 'preserve-3d',
    animation: 'logoFloat 6s ease-in-out infinite',
    zIndex: 10,
    cursor: 'pointer',
    transform: `rotateX(${Math.sin(time) * 10}deg) rotateY(${Math.cos(time) * 10}deg)`
  };

  return (
    <section style={backgroundStyle}>
      {/* Hero Logo */}
      <div style={logo3D}>
        {heroLogo.text}
      </div>

      {/* Orqa fon uchun suzuvchi elementlar */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        fontSize: '60px',
        opacity: '0.1',
        animation: 'float 8s ease-in-out infinite',
        animationDelay: '0s'
      }}>📚</div>
      
      <div style={{
        position: 'absolute',
        top: '60%',
        right: '15%',
        fontSize: '50px',
        opacity: '0.08',
        animation: 'float 10s ease-in-out infinite',
        animationDelay: '2s'
      }}>✨</div>
      
      <div style={{
        position: 'absolute',
        bottom: '30%',
        left: '5%',
        fontSize: '40px',
        opacity: '0.06',
        animation: 'float 12s ease-in-out infinite',
        animationDelay: '4s'
      }}>🎯</div>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 40px',
        position: 'relative',
        zIndex: 2,
        width: '100%'
      }}>
        {/* Sarlavha */}
        <div style={{
          textAlign: 'center',
          marginBottom: '80px'
        }}>
          <div style={{
            background: heroLogo.gradient,
            padding: '12px 30px',
            borderRadius: '50px',
            display: 'inline-block',
            marginBottom: '20px',
            boxShadow: '0 10px 30px rgba(30, 144, 255, 0.3)'
          }}>
            <span style={{
              color: 'white',
              fontWeight: '600',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <i className="fas fa-star"></i>
              Premium Features
            </span>
          </div>
          
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: '800',
            lineHeight: '1.2',
            color: '#1a365d',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
          }}>
            Why Choose{' '}
            <span style={{
              background: heroLogo.gradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              ExamPulse
            </span>?
          </h2>
          
          <p style={{
            fontSize: '1.2rem',
            color: '#4a5568',
            maxWidth: '800px',
            margin: '20px auto 0',
            lineHeight: '1.6'
          }}>
            Experience the future of IELTS preparation with cutting-edge technology 
            and proven methodologies
          </p>
        </div>

        {/* Features cards - yonma-yon */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '40px',
          alignItems: 'stretch'
        }}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card-hero"
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '25px',
                padding: '50px 35px',
                boxShadow: `
                  0 25px 50px -12px rgba(30, 144, 255, 0.25),
                  0 0 60px rgba(30, 144, 255, 0.1),
                  inset 0 0 40px rgba(255, 255, 255, 0.5)
                `,
                backdropFilter: 'blur(10px)',
                border: `1px solid ${feature.color}20`,
                transform: 'translateY(50px)',
                opacity: '0',
                transition: 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                position: 'relative',
                overflow: 'hidden',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                e.currentTarget.style.transform = `
                  translateY(0) 
                  perspective(1000px) 
                  rotateX(${-(y - rect.height/2) / 20}deg) 
                  rotateY(${(x - rect.width/2) / 20}deg)
                `;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) perspective(1000px) rotateX(0) rotateY(0)';
              }}
            >
              {/* Gradient border top */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '5px',
                background: `linear-gradient(90deg, ${feature.color}, ${heroLogo.gradient})`,
                borderRadius: '25px 25px 0 0'
              }} />
              
              {/* Icon container */}
              <div style={{
                width: '90px',
                height: '90px',
                background: `linear-gradient(135deg, ${feature.color}, ${heroLogo.gradient})`,
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '30px',
                fontSize: '40px',
                color: 'white',
                boxShadow: `0 15px 35px ${feature.color}40`,
                position: 'relative'
              }}>
                <i className={feature.icon}></i>
                <div style={{
                  position: 'absolute',
                  top: '-10px',
                  left: '-10px',
                  right: '-10px',
                  bottom: '-10px',
                  background: `radial-gradient(circle, ${feature.color}30 0%, transparent 70%)`,
                  borderRadius: '30px',
                  filter: 'blur(15px)',
                  zIndex: -1
                }} />
              </div>
              
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                marginBottom: '15px',
                color: '#1a365d'
              }}>
                {feature.title}
              </h3>
              
              <p style={{
                color: '#4a5568',
                lineHeight: '1.6',
                flex: '1',
                fontSize: '1.05rem'
              }}>
                {feature.description}
              </p>
              
              {/* Bottom accent */}
              <div style={{
                marginTop: '30px',
                display: 'flex',
                alignItems: 'center',
                color: feature.color,
                fontWeight: '600'
              }}>
                <span>Learn more</span>
                <i className="fas fa-arrow-right" style={{ marginLeft: '10px' }}></i>
              </div>
              
              {/* Hover glow */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `radial-gradient(circle at var(--x) var(--y), ${feature.color}15 0%, transparent 50%)`,
                opacity: 0,
                transition: 'opacity 0.3s',
                pointerEvents: 'none'
              }} />
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '30px',
          marginTop: '60px',
          padding: '40px',
          background: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '25px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(30, 144, 255, 0.1)'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              background: heroLogo.gradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '10px'
            }}>
              99%
            </div>
            <div style={{
              fontSize: '14px',
              color: '#718096',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Success Rate
            </div>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              background: heroLogo.gradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '10px'
            }}>
              30 Days
            </div>
            <div style={{
              fontSize: '14px',
              color: '#718096',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Average Improvement
            </div>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              background: heroLogo.gradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '10px'
            }}>
              24/7
            </div>
            <div style={{
              fontSize: '14px',
              color: '#718096',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Support Available
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        
        @keyframes logoFloat {
          0%, 100% { transform: translateY(0px) rotateX(0deg) rotateY(0deg); }
          33% { transform: translateY(-20px) rotateX(10deg) rotateY(10deg); }
          66% { transform: translateY(10px) rotateX(-5deg) rotateY(-5deg); }
        }
        
        .feature-card-hero:hover {
          transform: translateY(-15px) !important;
          box-shadow: 
            0 40px 80px rgba(30, 144, 255, 0.3),
            0 0 80px rgba(30, 144, 255, 0.15),
            inset 0 0 60px rgba(255, 255, 255, 0.7) !important;
        }
        
        .feature-card-hero:hover > div:last-child {
          opacity: 1;
        }
        
        /* Responsive */
        @media (max-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        
        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr !important;
          }
          
          .stats-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Features;