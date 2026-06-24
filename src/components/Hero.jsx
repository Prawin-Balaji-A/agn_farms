import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      backgroundImage: `linear-gradient(rgba(3, 15, 8, 0.7), rgba(3, 15, 8, 0.9)), url('/assets/Farm outside.jpeg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      color: 'white',
      paddingTop: '80px'
    }}>
      <div className="container animate-fade-in" style={{ maxWidth: '800px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--primary-light)', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem', textShadow: '0 0 10px rgba(0,255,102,0.5)' }}>
          {t('hero.tagline')}
        </h2>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: '1.2', color: 'var(--text-light)' }}>
          {t('hero.title')}
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', opacity: 0.9, lineHeight: 1.6, color: '#e2e8f0' }}>
          {t('hero.subtitle')}
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#contact" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            {t('hero.btn.test')} <ArrowRight size={20} />
          </a>
          <a href="tel:+919443473789" className="btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            <Phone size={20} /> {t('hero.btn.call')}
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-section h1 { font-size: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
