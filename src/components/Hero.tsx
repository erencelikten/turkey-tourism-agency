import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Hero.css';

const Hero: React.FC = () => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [activePhase, setActivePhase] = useState(0);
  const [opacities, setOpacities] = useState([1, 0, 0]);

  useEffect(() => {
    const handleScroll = () => {
      if (!videoRef.current || !containerRef.current) return;
      
      const containerTop = containerRef.current.offsetTop;
      const containerHeight = containerRef.current.offsetHeight;
      const windowHeight = window.innerHeight;
      
      const scrollTop = window.scrollY;
      
      if (scrollTop >= containerTop && scrollTop <= containerTop + containerHeight) {
        // Progress from 0 to 1
        const scrollProgress = (scrollTop - containerTop) / (containerHeight - windowHeight);
        const clampedProgress = Math.max(0, Math.min(1, scrollProgress));
        
        const duration = isNaN(videoRef.current.duration) ? 10 : videoRef.current.duration;
        videoRef.current.currentTime = clampedProgress * duration;

        // Phase calculations for scroll-telling
        // Phase 0: 0.0 to 0.25 (fully visible at 0, fading out 0.2-0.3)
        // Phase 1: 0.35 to 0.6 (fading in 0.3-0.4, fully visible 0.4-0.6, fading out 0.6-0.7)
        // Phase 2: 0.7 to 1.0 (fading in 0.7-0.8, fully visible 0.8-1.0)
        
        let op0 = 0, op1 = 0, op2 = 0;
        let phase = 0;

        if (clampedProgress < 0.3) {
          op0 = 1 - Math.max(0, (clampedProgress - 0.2) * 10); // fades out from 0.2 to 0.3
          phase = 0;
        } else if (clampedProgress < 0.65) {
          if (clampedProgress < 0.4) {
            op1 = (clampedProgress - 0.3) * 10; // fades in from 0.3 to 0.4
          } else if (clampedProgress < 0.55) {
            op1 = 1;
          } else {
            op1 = 1 - (clampedProgress - 0.55) * 10; // fades out from 0.55 to 0.65
          }
          phase = 1;
        } else {
          op2 = Math.min(1, Math.max(0, (clampedProgress - 0.65) * 10)); // fades in 0.65 to 0.75
          phase = 2;
        }

        setOpacities([op0, op1, op2]);
        setActivePhase(phase);
      }
    };

    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.pause();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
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
            preload="auto"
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
