import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer style={{ background: 'var(--primary-dark)', borderTop: '2px solid rgba(0, 255, 102, 0.2)', color: 'white', paddingTop: '4rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <img src="/assets/logo.png" alt="AGN Farms" style={{ width: '40px', height: '40px', borderRadius: '50%' }} onError={(e) => { e.target.style.display = 'none' }} />
              <h2 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--primary-light)' }}>AGN Farms</h2>
            </div>
            <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>
              {t('footer.desc')}
            </p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--primary-light)' }}>{t('footer.links')}</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="#services" style={{ color: '#cbd5e1' }}>{t('nav.services')}</a></li>
              <li><a href="#benefits" style={{ color: '#cbd5e1' }}>{t('nav.benefits')}</a></li>
              <li><a href="#about" style={{ color: '#cbd5e1' }}>{t('nav.about')}</a></li>
              <li><a href="#contact" style={{ color: '#cbd5e1' }}>Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--primary-light)' }}>{t('footer.scan')}</h3>
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem', display: 'inline-block', borderRadius: '8px', border: '1px solid var(--primary-light)' }}>
              <img src="/assets/Qr code.png" alt="AGN Farms QR" style={{ width: '100px', height: '100px' }} />
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--primary-light)' }}>{t('footer.location')}</h3>
            <div style={{ width: '100%', height: '150px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--primary-light)' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15682.02927230495!2d77.5992356!3d9.948617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b073fd1f11d0313%3A0xe032237eba22d9a2!2sAGN%20Farms!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                title="AGN Farms Location"
              ></iframe>
            </div>
          </div>

        </div>

        <div style={{ borderTop: '1px solid rgba(0, 255, 102, 0.2)', padding: '1.5rem 0', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
