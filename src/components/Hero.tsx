import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [textOpacity, setTextOpacity] = React.useState(1);

  useEffect(() => {
    const handleScroll = () => {
      if (!videoRef.current || !containerRef.current) return;
      
      const containerTop = containerRef.current.offsetTop;
      const containerHeight = containerRef.current.offsetHeight;
      const windowHeight = window.innerHeight;
      
      const scrollTop = window.scrollY;
      
      if (scrollTop >= containerTop && scrollTop <= containerTop + containerHeight) {
        const scrollProgress = (scrollTop - containerTop) / (containerHeight - windowHeight);
        const clampedProgress = Math.max(0, Math.min(1, scrollProgress));
        
        const duration = isNaN(videoRef.current.duration) ? 10 : videoRef.current.duration;
        videoRef.current.currentTime = clampedProgress * duration;

        // Fade text out between 0 and 0.2 progress
        const opacity = Math.max(0, 1 - clampedProgress * 5);
        setTextOpacity(opacity);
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
            Your browser does not support the video tag.
          </video>
          <div className="hero-overlay"></div>
        </div>

        <div className="container hero-content" style={{ opacity: textOpacity, transition: 'opacity 0.1s' }}>
          <div className="hero-text-wrapper">
            <h2 className="tech-subtitle">ADVANCED TRAVEL EXPERIENCES</h2>
            <h1 className="tech-title">
              BEYOND <br />
              <span className="text-glow">BOUNDARIES</span>
            </h1>
            <p className="tech-desc">
              Discover the ancient ruins and azure shores of Türkiye with unparalleled precision and luxury.
              Scroll down to explore the 3D environment.
            </p>
            
            <div className="hero-actions">
              <button className="btn btn-tech">
                <span>EXPLORE PROTOCOLS</span>
              </button>
              <button className="btn btn-glass-tech">
                <span>VIEW DOSSIER</span>
              </button>
            </div>
          </div>
        </div>

        <div className="scroll-indicator-tech">
          <div className="mouse-tech">
            <div className="wheel-tech"></div>
          </div>
          <span>SYSTEM.SCROLL</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
