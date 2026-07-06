import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLangMenuOpen(false);
  };

  const languages = [
    { code: 'en', flag: '🇬🇧', name: 'English' },
    { code: 'tr', flag: '🇹🇷', name: 'Türkçe' },
    { code: 'es', flag: '🇪🇸', name: 'Español' },
    { code: 'ru', flag: '🇷🇺', name: 'Русский' },
    { code: 'de', flag: '🇩🇪', name: 'Deutsch' }
  ];

  const currentLang = languages.find(l => l.code === i18n.language) || languages[1];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-content">
        <div className="logo-container">
          <Link to="/" className="logo-link">
            <span className="logo-text">{t('brand')}</span>
            <span className="logo-subtext">Tourism</span>
          </Link>
        </div>

        <nav className="nav-links">
          <Link to="/about" className="nav-item">{t('nav.about')}</Link>
          <Link to="/private-tours" className="nav-item">{t('nav.privateTours')}</Link>
          <Link to="/special-interest" className="nav-item">{t('nav.specialInterest')}</Link>
          <Link to="/sustainability" className="nav-item">{t('nav.sustainability')}</Link>
        </nav>

        <div className="nav-actions">
          {/* Language Switcher */}
          <div className="lang-switcher" onMouseLeave={() => setLangMenuOpen(false)}>
            <button 
              className="lang-btn" 
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              onMouseEnter={() => setLangMenuOpen(true)}
            >
              <span className="flag-icon">{currentLang.flag}</span>
              <span className="lang-code">{currentLang.code.toUpperCase()}</span>
            </button>
            
            {langMenuOpen && (
              <div className="lang-dropdown glass-panel">
                {languages.map((lng) => (
                  <button 
                    key={lng.code} 
                    className={`lang-option ${i18n.language === lng.code ? 'active' : ''}`}
                    onClick={() => changeLanguage(lng.code)}
                  >
                    <span className="flag-icon">{lng.flag}</span>
                    <span className="lang-name">{lng.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <a href="#contact" className="btn-premium btn-premium-solid nav-cta">
            {t('nav.contact')}
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
