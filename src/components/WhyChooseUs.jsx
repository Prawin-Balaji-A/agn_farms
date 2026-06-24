import React from 'react';
import { Check, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const WhyChooseUs = () => {
  const { t } = useTranslation();

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">{t('why.title')}</h2>
        <p className="section-subtitle">{t('why.subtitle')}</p>
        
        <div className="grid-2" style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Typical Suppliers */}
          <div className="glass-card" style={{ borderColor: 'rgba(239, 68, 68, 0.4)' }}>
            <h3 style={{ borderBottom: '1px solid rgba(239, 68, 68, 0.4)', paddingBottom: '1rem', marginBottom: '1.5rem', textAlign: 'center', color: '#ef4444' }}>
              {t('why.typical.title')}
            </h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[t('why.typical.1'), t('why.typical.2'), t('why.typical.3'), t('why.typical.4'), t('why.typical.5')].map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem', color: 'var(--text-dark)' }}>
                  <X color="#ef4444" size={24} /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* AGN Farms */}
          <div className="glass-card" style={{ borderColor: 'var(--primary-light)', transform: 'scale(1.05)', zIndex: 1, boxShadow: '0 0 30px rgba(0, 255, 102, 0.2)' }}>
            <h3 style={{ color: 'var(--primary-light)', borderBottom: '1px solid rgba(0, 255, 102, 0.4)', paddingBottom: '1rem', marginBottom: '1.5rem', textAlign: 'center' }}>
              {t('why.agn.title')}
            </h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[t('why.agn.1'), t('why.agn.2'), t('why.agn.3'), t('why.agn.4'), t('why.agn.5'), t('why.agn.6')].map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem', color: 'var(--text-light)', fontWeight: 500 }}>
                  <Check color="var(--primary-light)" size={24} /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
