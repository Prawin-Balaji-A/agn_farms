import React, { useState, useEffect } from 'react';
import { PhoneCall, Menu, X, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ta' : 'en';
    i18n.changeLanguage(newLang);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      background: isScrolled ? 'rgba(3, 15, 8, 0.95)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(12px)' : 'none',
      borderBottom: isScrolled ? '1px solid rgba(0, 255, 102, 0.2)' : 'none',
      transition: 'all 0.3s ease',
      padding: isScrolled ? '1rem 0' : '1.5rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img src="/assets/logo.png" alt="AGN Farms Logo" style={{ width: '50px', height: '50px', borderRadius: '50%', border: '2px solid var(--primary-light)' }} onError={(e) => { e.target.style.display = 'none' }} />
          <h1 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-light)', textShadow: '0 0 10px rgba(0, 255, 102, 0.5)' }}>
            AGN Farms
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#services" style={{ fontWeight: 600, color: 'var(--text-light)', opacity: 0.8 }}>{t('nav.services')}</a>
          <a href="#benefits" style={{ fontWeight: 600, color: 'var(--text-light)', opacity: 0.8 }}>{t('nav.benefits')}</a>
          <a href="#about" style={{ fontWeight: 600, color: 'var(--text-light)', opacity: 0.8 }}>{t('nav.about')}</a>
          
          <button onClick={toggleLanguage} className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>
            <Globe size={18} /> {i18n.language === 'en' ? 'தமிழ்' : 'English'}
          </button>
          
          <a href="tel:+919443473789" className="btn-primary">
            <PhoneCall size={18} />
            {t('nav.call')}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="mobile-toggle" style={{ display: 'none', cursor: 'pointer', color: 'var(--primary-light)' }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
        .desktop-menu a:hover {
          color: var(--primary-light) !important;
          opacity: 1 !important;
          text-shadow: 0 0 8px rgba(0,255,102,0.4);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
