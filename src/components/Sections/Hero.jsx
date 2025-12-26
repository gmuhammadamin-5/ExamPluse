// components/Sections/Hero.jsx
import React, { useEffect, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';

// GSAP plugin'larini ro'yxatdan o'tkazish
gsap.registerPlugin(TextPlugin);

const Hero = () => {
  const { openAuthModal } = useAuth();
  const heroRef = useRef(null);
  const logoRef = useRef(null);
  const titleRef = useRef(null);
  const cardRef = useRef(null);
  const statsRefs = useRef([]);
  
  // 3D va animatsiya effektlari
  useEffect(() => {
    // Logo uchun 3D aylanish effekti
    gsap.to(logoRef.current, {
      rotationY: 360,
      duration: 20,
      repeat: -1,
      ease: "none"
    });
    
    // Sarlavha uchun typing effekti
    gsap.to(titleRef.current.querySelector('.gradient-text'), {
      text: {
        value: "ExamPulse",
        speed: 1,
      },
      duration: 2,
      delay: 0.5
    });
    
    // Kartaga 3D hover effekti
    const card = cardRef.current;
    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateY = ((x - centerX) / centerX) * 10;
      const rotateX = ((centerY - y) / centerY) * 10;
      
      gsap.to(card, {
        rotationY: rotateY,
        rotationX: rotateX,
        duration: 0.5,
        transformPerspective: 1000
      });
    };
    
    const handleMouseLeave = () => {
      gsap.to(card, {
        rotationY: 0,
        rotationX: 0,
        duration: 1,
        ease: "elastic.out(1, 0.3)"
      });
    };
    
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);
    
    // Statistikalar uchun count-up animatsiyasi
    statsRefs.current.forEach((stat, index) => {
      if (stat) {
        const number = stat.querySelector('.stat-number');
        const target = parseInt(number.textContent.replace('+', ''));
        
        gsap.fromTo(number,
          { textContent: 0 },
          {
            textContent: target,
            duration: 2,
            delay: 1 + index * 0.3,
            snap: { textContent: 1 },
            ease: "power2.out"
          }
        );
      }
    });
    
    // Floating elementlar
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((el, i) => {
      gsap.to(el, {
        y: i % 2 === 0 ? -20 : 20,
        duration: 2 + i * 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
    
    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);
  
  return (
    <section 
      className="modern-hero"
      ref={heroRef}
      style={styles.hero}
    >
      {/* Orqa fondagi 3D elementlar */}
      <div className="floating-element" style={styles.floatingElement1}>📚</div>
      <div className="floating-element" style={styles.floatingElement2}>🎯</div>
      <div className="floating-element" style={styles.floatingElement3}>✨</div>
      <div className="floating-element" style={styles.floatingElement4}>🚀</div>
      
      <div className="container" style={styles.container}>
        <div className="hero-content" style={styles.heroContent}>
          
          {/* Matn qismi */}
          <div className="hero-text" style={styles.heroText}>
            {/* Badge */}
            <div className="hero-badge" style={styles.heroBadge}>
              <span style={styles.badgeText}>🎯 IELTS Preparation Platform</span>
            </div>
            
            {/* Logo va sarlavha */}
            <div style={styles.logoContainer}>
              <div 
                ref={logoRef}
                className="logo-3d"
                style={styles.logo3D}
              >
                <div style={styles.logoInner}>
                  <span style={styles.logoText}>EP</span>
                </div>
              </div>
              <div ref={titleRef}>
                <h1 style={styles.h1}>
                  Master IELTS with{' '}
                  <span className="gradient-text" style={styles.gradientText}>
                    ExamPulse
                  </span>
                </h1>
              </div>
            </div>
            
            {/* Tavsif */}
            <p className="hero-description" style={styles.description}>
              Free mock tests, personalized study plans, and expert guidance to help you 
              achieve your target band score. Start your journey to IELTS success today.
            </p>
            
            {/* Statistikalar */}
            <div className="hero-stats" style={styles.stats}>
              {[
                { number: '500+', label: 'Practice Tests' },
                { number: '10K+', label: 'Students' },
                { number: '1.5+', label: 'Avg Band Improvement' }
              ].map((stat, index) => (
                <div 
                  key={index}
                  ref={el => statsRefs.current[index] = el}
                  className="stat"
                  style={styles.stat}
                >
                  <div className="stat-number" style={styles.statNumber}>
                    {stat.number}
                  </div>
                  <div className="stat-label" style={styles.statLabel}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Harakatlar */}
            <div className="hero-actions" style={styles.actions}>
              <button 
                className="btn btn-primary btn-large"
                onClick={() => openAuthModal('register')}
                style={styles.primaryButton}
              >
                <i className="fas fa-rocket" style={styles.buttonIcon}></i>
                Start Free Today
              </button>
              <button 
                className="btn btn-outline btn-large"
                style={styles.outlineButton}
              >
                <i className="fas fa-play-circle" style={styles.buttonIcon}></i>
                Watch Demo
              </button>
            </div>
          </div>
          
          {/* Vizual qism (3D kartalar) */}
          <div className="hero-visual" style={styles.heroVisual}>
            {/* Asosiy 3D karta */}
            <div 
              ref={cardRef}
              className="hero-card card-3d"
              style={styles.heroCard}
            >
              {/* Karta sarlavhasi */}
              <div className="card-header" style={styles.cardHeader}>
                <div className="card-icon" style={styles.cardIcon}>📊</div>
                <div className="card-title" style={styles.cardTitle}>
                  Band 8.0 Achieved!
                </div>
              </div>
              
              {/* Karta kontenti */}
              <div className="card-content" style={styles.cardContent}>
                {/* Progress circle - 3D effektli */}
                <div className="progress-circle-3d" style={styles.progressCircle}>
                  <div className="circle-inner" style={styles.circleInner}>
                    <span style={styles.progressText}>8.0</span>
                  </div>
                  <div className="circle-glow" style={styles.circleGlow}></div>
                </div>
                
                <p style={styles.cardText}>
                  Sarah improved from 6.5 to 8.0 in 2 months
                </p>
                
                {/* Additional stats */}
                <div className="mini-stats" style={styles.miniStats}>
                  <div style={styles.miniStat}>
                    <span style={styles.miniStatNumber}>94%</span>
                    <span style={styles.miniStatLabel}>Success Rate</span>
                  </div>
                  <div style={styles.miniStat}>
                    <span style={styles.miniStatNumber}>30 days</span>
                    <span style={styles.miniStatLabel}>Avg. Improvement</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Kichik 3D kartalar */}
            <div className="floating-card" style={styles.floatingCard1}>
              <div>🎧</div>
              <span>Live Classes</span>
            </div>
            <div className="floating-card" style={styles.floatingCard2}>
              <div>📝</div>
              <span>Mock Tests</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Pastki qismdagi gradient chiziq */}
      <div style={styles.bottomLine}></div>
    </section>
  );
};

// Inline styles - chiroyli och ko'k rang palitrasi
const styles = {
  hero: {
    background: 'linear-gradient(135deg, #f0f8ff 0%, #e6f7ff 50%, #d6f0ff 100%)',
    position: 'relative',
    overflow: 'hidden',
    padding: '100px 0',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center'
  },
  
  floatingElement1: {
    position: 'absolute',
    top: '20%',
    left: '10%',
    fontSize: '60px',
    opacity: 0.1,
    transform: 'rotate(15deg)'
  },
  
  floatingElement2: {
    position: 'absolute',
    top: '60%',
    right: '15%',
    fontSize: '50px',
    opacity: 0.08,
    transform: 'rotate(-20deg)'
  },
  
  floatingElement3: {
    position: 'absolute',
    bottom: '30%',
    left: '5%',
    fontSize: '40px',
    opacity: 0.06,
    transform: 'rotate(10deg)'
  },
  
  floatingElement4: {
    position: 'absolute',
    top: '40%',
    right: '5%',
    fontSize: '70px',
    opacity: 0.05,
    transform: 'rotate(45deg)'
  },
  
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    position: 'relative',
    zIndex: 2
  },
  
  heroContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '80px',
    alignItems: 'center'
  },
  
  heroText: {
    maxWidth: '600px'
  },
  
  heroBadge: {
    background: 'linear-gradient(90deg, #1e90ff, #00bfff)',
    padding: '12px 24px',
    borderRadius: '50px',
    display: 'inline-block',
    marginBottom: '30px',
    boxShadow: '0 10px 20px rgba(30, 144, 255, 0.3)'
  },
  
  badgeText: {
    color: 'white',
    fontWeight: '600',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '30px'
  },
  
  logo3D: {
    width: '80px',
    height: '80px',
    perspective: '1000px',
    transformStyle: 'preserve-3d'
  },
  
  logoInner: {
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, #1e90ff, #00bfff, #87cefa)',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transform: 'rotateX(10deg) rotateY(10deg)',
    boxShadow: `
      0 20px 40px rgba(30, 144, 255, 0.4),
      inset 0 0 60px rgba(255, 255, 255, 0.3)
    `,
    border: '2px solid rgba(255, 255, 255, 0.5)'
  },
  
  logoText: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: 'white',
    textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)'
  },
  
  h1: {
    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
    fontWeight: '800',
    lineHeight: '1.2',
    margin: '0',
    color: '#1a365d'
  },
  
  gradientText: {
    background: 'linear-gradient(90deg, #1e90ff, #00bfff, #87cefa)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    display: 'inline-block'
  },
  
  description: {
    fontSize: '18px',
    lineHeight: '1.6',
    color: '#4a5568',
    marginBottom: '40px'
  },
  
  stats: {
    display: 'flex',
    gap: '40px',
    marginBottom: '50px'
  },
  
  stat: {
    textAlign: 'center'
  },
  
  statNumber: {
    fontSize: 'clamp(2rem, 4vw, 3rem)',
    fontWeight: '800',
    background: 'linear-gradient(90deg, #1e90ff, #00bfff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  
  statLabel: {
    fontSize: '14px',
    color: '#718096',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },
  
  actions: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap'
  },
  
  primaryButton: {
    background: 'linear-gradient(90deg, #1e90ff, #00bfff)',
    color: 'white',
    border: 'none',
    padding: '18px 36px',
    borderRadius: '50px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 20px rgba(30, 144, 255, 0.3)',
    transform: 'translateY(0)',
    position: 'relative',
    overflow: 'hidden'
  },
  
  outlineButton: {
    background: 'transparent',
    color: '#1e90ff',
    border: '2px solid #1e90ff',
    padding: '18px 36px',
    borderRadius: '50px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    transition: 'all 0.3s ease'
  },
  
  buttonIcon: {
    fontSize: '20px'
  },
  
  heroVisual: {
    position: 'relative',
    height: '500px'
  },
  
  heroCard: {
    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,248,255,0.98) 100%)',
    borderRadius: '30px',
    padding: '40px',
    boxShadow: `
      0 25px 50px -12px rgba(30, 144, 255, 0.25),
      0 0 60px rgba(30, 144, 255, 0.1),
      inset 0 0 40px rgba(255, 255, 255, 0.5)
    `,
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.5)',
    transformStyle: 'preserve-3d',
    perspective: '1000px',
    width: '100%',
    maxWidth: '400px',
    margin: '0 auto',
    transition: 'transform 0.3s ease'
  },
  
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '30px'
  },
  
  cardIcon: {
    fontSize: '40px'
  },
  
  cardTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#1a365d',
    textShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  
  cardContent: {
    textAlign: 'center'
  },
  
  progressCircle: {
    width: '200px',
    height: '200px',
    margin: '0 auto 30px',
    position: 'relative',
    transformStyle: 'preserve-3d'
  },
  
  circleInner: {
    width: '100%',
    height: '100%',
    background: 'conic-gradient(#1e90ff 0% 80%, #e6f7ff 80% 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 2,
    transform: 'translateZ(20px)',
    boxShadow: '0 15px 35px rgba(30, 144, 255, 0.3)',
    border: '10px solid white'
  },
  
  circleGlow: {
    position: 'absolute',
    top: '-20px',
    left: '-20px',
    right: '-20px',
    bottom: '-20px',
    background: 'radial-gradient(circle, rgba(30, 144, 255, 0.2) 0%, transparent 70%)',
    borderRadius: '50%',
    filter: 'blur(20px)',
    zIndex: 1
  },
  
  progressText: {
    fontSize: '48px',
    fontWeight: '800',
    color: '#1a365d',
    textShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  
  cardText: {
    fontSize: '16px',
    color: '#4a5568',
    marginBottom: '25px'
  },
  
  miniStats: {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    marginTop: '30px'
  },
  
  miniStat: {
    textAlign: 'center'
  },
  
  miniStatNumber: {
    display: 'block',
    fontSize: '24px',
    fontWeight: '700',
    color: '#1e90ff',
    marginBottom: '5px'
  },
  
  miniStatLabel: {
    fontSize: '12px',
    color: '#718096',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },
  
  floatingCard1: {
    position: 'absolute',
    top: '10%',
    right: '5%',
    background: 'rgba(255, 255, 255, 0.9)',
    padding: '20px',
    borderRadius: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 15px 30px rgba(30, 144, 255, 0.2)',
    border: '1px solid rgba(255, 255, 255, 0.5)',
    backdropFilter: 'blur(5px)',
    transform: 'rotate(-5deg)',
    width: '120px'
  },
  
  floatingCard2: {
    position: 'absolute',
    bottom: '10%',
    left: '5%',
    background: 'rgba(255, 255, 255, 0.9)',
    padding: '20px',
    borderRadius: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 15px 30px rgba(30, 144, 255, 0.2)',
    border: '1px solid rgba(255, 255, 255, 0.5)',
    backdropFilter: 'blur(5px)',
    transform: 'rotate(5deg)',
    width: '120px'
  },
  
  bottomLine: {
    position: 'absolute',
    bottom: '0',
    left: '0',
    right: '0',
    height: '4px',
    background: 'linear-gradient(90deg, #1e90ff, #00bfff, #87cefa)',
    filter: 'blur(2px)'
  }
  
};

export default Hero;