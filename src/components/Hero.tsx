import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Hero.css';

const Hero: React.FC = () => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [activePhase, setActivePhase] = useState(0);
  const [opacities, setOpacities] = useState([1, 0, 0]);

  // Use refs to store mutable values for the animation frame loop without causing re-renders
  const scrollTarget = useRef(0);
  const currentVideoTime = useRef(0);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // 1. SCROLL LISTENER (Passive & Lightweight)
    // Only updates the target value, does NOT interact with the DOM or Video directly
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const containerTop = containerRef.current.offsetTop;
      const containerHeight = containerRef.current.offsetHeight;
      const windowHeight = window.innerHeight;
      
      const scrollTop = window.scrollY;
      
      if (scrollTop >= containerTop && scrollTop <= containerTop + containerHeight) {
        // Calculate target progress from 0 to 1
        const rawProgress = (scrollTop - containerTop) / (containerHeight - windowHeight);
        scrollTarget.current = Math.max(0, Math.min(1, rawProgress));
      }
    };

    // 2. RENDER LOOP (requestAnimationFrame)
    // Runs at 60fps, smoothly interpolates values and updates DOM only when necessary
    const updateFrame = () => {
      if (videoRef.current) {
        const duration = isNaN(videoRef.current.duration) || videoRef.current.duration === 0 ? 10 : videoRef.current.duration;
        const targetTime = scrollTarget.current * duration;

        // Only update if the difference is significant (prevents CPU thrashing on Android/Windows)
        if (Math.abs(currentVideoTime.current - targetTime) > 0.05) {
          // Optional: Smooth interpolation can be added here, but direct assignment is often best for scroll-linked
          videoRef.current.currentTime = targetTime;
          currentVideoTime.current = targetTime;
        }

        // Calculate Phases
        const progress = scrollTarget.current;
        let op0 = 0, op1 = 0, op2 = 0;
        let phase = 0;

        if (progress < 0.3) {
          op0 = 1 - Math.max(0, (progress - 0.2) * 10);
          phase = 0;
        } else if (progress < 0.65) {
          if (progress < 0.4) {
            op1 = (progress - 0.3) * 10;
          } else if (progress < 0.55) {
            op1 = 1;
          } else {
            op1 = 1 - (progress - 0.55) * 10;
          }
          phase = 1;
        } else {
          op2 = Math.min(1, Math.max(0, (progress - 0.65) * 10));
          phase = 2;
        }

        // Only update React state if phase or opacities significantly changed to avoid infinite re-renders
        setOpacities((prev) => {
          if (
            Math.abs(prev[0] - op0) > 0.05 || 
            Math.abs(prev[1] - op1) > 0.05 || 
            Math.abs(prev[2] - op2) > 0.05
          ) {
            return [op0, op1, op2];
          }
          return prev;
        });

        setActivePhase((prev) => (prev !== phase ? phase : prev));
      }

      rafId.current = requestAnimationFrame(updateFrame);
    };

    // Start the loop
    rafId.current = requestAnimationFrame(updateFrame);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <section className="hero-scroll-container" ref={containerRef}>
      <div className="hero-sticky-wrapper">
        
        <div className="hero-video-container">
          <video 
            ref={videoRef}
            className="hero-video" 
            muted 
            playsInline
            autoPlay
            preload="auto"
            poster="/assets/hero.jpg"
          >
            <source src="/assets/bg.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay"></div>
        </div>

        {/* Phase 0 Content */}
        <div className="container hero-content" style={{ opacity: opacities[0], pointerEvents: activePhase === 0 ? 'auto' : 'none' }}>
          <div className="hero-text-wrapper">
            <h2 className="premium-subtitle">{t('hero.subtitle')}</h2>
            <h1 className="premium-title">{t('hero.text1')}</h1>
            
            <div className="hero-actions">
              <button className="btn-premium btn-premium-solid">
                <span>{t('hero.explore')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Phase 1 Content */}
        <div className="container hero-content" style={{ opacity: opacities[1], pointerEvents: activePhase === 1 ? 'auto' : 'none' }}>
          <div className="hero-text-wrapper center-text">
            <h1 className="premium-title italic-serif">{t('hero.text2')}</h1>
          </div>
        </div>

        {/* Phase 2 Content */}
        <div className="container hero-content" style={{ opacity: opacities[2], pointerEvents: activePhase === 2 ? 'auto' : 'none' }}>
          <div className="hero-text-wrapper right-text">
            <h1 className="premium-title">{t('hero.text3')}</h1>
            <div className="hero-actions">
              <button className="btn-premium btn-premium-solid">
                <span>{t('hero.view')}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="scroll-indicator" style={{ opacity: Math.max(0, 1 - opacities[2] * 2) }}>
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span>{t('hero.scroll')}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
