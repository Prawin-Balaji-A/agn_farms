import React from 'react';
import { Sprout, Droplet, TrendingDown, Heart, Leaf, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Benefits = () => {
  const { t } = useTranslation();
  
  const benefits = [
    { title: t('benefits.1.title'), desc: t('benefits.1.desc'), icon: <Sprout size={32} /> },
    { title: t('benefits.2.title'), desc: t('benefits.2.desc'), icon: <Droplet size={32} /> },
    { title: t('benefits.3.title'), desc: t('benefits.3.desc'), icon: <TrendingDown size={32} /> },
    { title: t('benefits.4.title'), desc: t('benefits.4.desc'), icon: <Heart size={32} /> },
    { title: t('benefits.5.title'), desc: t('benefits.5.desc'), icon: <Leaf size={32} /> },
    { title: t('benefits.6.title'), desc: t('benefits.6.desc'), icon: <ShieldCheck size={32} /> }
  ];

  return (
    <section id="benefits" className="section">
      <div className="container">
        <h2 className="section-title">{t('benefits.title')}</h2>
        <p className="section-subtitle">{t('benefits.subtitle')}</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {benefits.map((b, i) => (
            <div key={i} className="glass-card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(0, 255, 102, 0.1)', padding: '1rem', borderRadius: '12px', color: 'var(--primary-light)', border: '1px solid rgba(0,255,102,0.2)' }}>
                {b.icon}
              </div>
              <div>
                <h3 style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>{b.title}</h3>
                <p style={{ color: 'var(--text-dark)' }}>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
