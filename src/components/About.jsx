import React from 'react';
import { useTranslation } from 'react-i18next';

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          
          <div className="animate-fade-in">
            <h2 className="section-title" style={{ textAlign: 'left' }}>{t('about.title')}</h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-dark)', lineHeight: 1.8 }}>
              {t('about.desc1')}
            </p>
            <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: 'var(--text-dark)', lineHeight: 1.8 }}>
              {t('about.desc2')}
            </p>
            
            <div className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--primary-light)', marginBottom: '2rem' }}>
              <h3 style={{ margin: 0, color: 'var(--primary-light)', fontSize: '1.2rem', textShadow: '0 0 10px rgba(0,255,102,0.3)' }}>
                {t('about.motto')}
              </h3>
            </div>
            
            <div>
              <p style={{ margin: 0, color: 'var(--text-dark)' }}>{t('about.founder')}</p>
              <h4 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-light)' }}>
                Angaiyan <span style={{ fontSize: '1rem', color: 'var(--primary-light)', fontWeight: 'normal' }}>M.E Structural Engineer</span>
              </h4>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <img 
              src="/assets/Company outside.jpeg" 
              alt="AGN Farms Facility" 
              style={{ width: '100%', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', border: '1px solid rgba(0,255,102,0.2)' }}
            />
            <div className="glass-card" style={{ position: 'absolute', bottom: '-20px', left: '-20px', padding: '1.5rem', border: '1px solid var(--primary-light)' }}>
              <h4 style={{ margin: 0, color: 'var(--primary-light)', fontSize: '1.2rem' }}>{t('about.based')}</h4>
              <p style={{ margin: 0, color: 'var(--text-light)' }}>{t('about.serving')}</p>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about .container > div {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
