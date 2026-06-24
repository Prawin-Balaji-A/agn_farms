import React from 'react';
import { MapPin, Phone, Mail, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="section">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
          
          {/* Contact Details */}
          <div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>{t('contact.title')}</h2>
            <p style={{ color: 'var(--text-dark)', marginBottom: '2rem' }}>
              {t('contact.subtitle')}
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ background: 'rgba(0,255,102,0.1)', border: '1px solid var(--primary-light)', padding: '1rem', borderRadius: '50%', color: 'var(--primary-light)', boxShadow: '0 0 10px rgba(0,255,102,0.3)' }}>
                  <User size={24} />
                </div>
                <div>
                  <p style={{ margin: 0, color: 'var(--text-dark)', fontSize: '0.9rem' }}>Owner</p>
                  <h4 style={{ margin: 0, color: 'var(--text-light)', fontSize: '1.1rem' }}>
                    Angaiyan <span style={{ fontSize: '0.9rem', color: 'var(--primary-light)', fontWeight: 'normal' }}>M.E Structural Engineer</span>
                  </h4>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ background: 'rgba(0,255,102,0.1)', border: '1px solid var(--primary-light)', padding: '1rem', borderRadius: '50%', color: 'var(--primary-light)', boxShadow: '0 0 10px rgba(0,255,102,0.3)' }}>
                  <Phone size={24} />
                </div>
                <div>
                  <p style={{ margin: 0, color: 'var(--text-dark)', fontSize: '0.9rem' }}>Phone / WhatsApp</p>
                  <h4 style={{ margin: 0, color: 'var(--text-light)', fontSize: '1.1rem' }}>+91 94434 73789</h4>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ background: 'rgba(0,255,102,0.1)', border: '1px solid var(--primary-light)', padding: '1rem', borderRadius: '50%', color: 'var(--primary-light)', boxShadow: '0 0 10px rgba(0,255,102,0.3)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <p style={{ margin: 0, color: 'var(--text-dark)', fontSize: '0.9rem' }}>Location</p>
                  <h4 style={{ margin: 0, color: 'var(--text-light)', fontSize: '1.1rem' }}>AGN Farms, Tamil Nadu, India</h4>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-light)', textShadow: '0 0 10px rgba(0,255,102,0.4)' }}>
              {t('contact.form.title')}
            </h3>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder={t('contact.form.name')} style={{ padding: '0.8rem', borderRadius: '8px', width: '100%' }} />
              <input type="tel" placeholder={t('contact.form.mobile')} style={{ padding: '0.8rem', borderRadius: '8px', width: '100%' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <input type="text" placeholder={t('contact.form.village')} style={{ padding: '0.8rem', borderRadius: '8px', width: '100%' }} />
                <input type="text" placeholder={t('contact.form.crop')} style={{ padding: '0.8rem', borderRadius: '8px', width: '100%' }} />
              </div>
              <input type="text" placeholder={t('contact.form.land')} style={{ padding: '0.8rem', borderRadius: '8px', width: '100%' }} />
              <textarea placeholder={t('contact.form.msg')} rows={4} style={{ padding: '0.8rem', borderRadius: '8px', width: '100%', resize: 'vertical' }}></textarea>
              <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
                {t('contact.form.submit')}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
