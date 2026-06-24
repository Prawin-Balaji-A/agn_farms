import React from 'react';
import { TestTube, Factory, GraduationCap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Services = () => {
  const { t } = useTranslation();
  
  const services = [
    {
      title: t('services.1.title'),
      icon: <TestTube size={40} color="var(--primary-light)" />,
      items: [t('services.1.item1'), t('services.1.item2'), t('services.1.item3'), t('services.1.item4')]
    },
    {
      title: t('services.2.title'),
      icon: <Factory size={40} color="var(--primary-light)" />,
      items: [t('services.2.item1'), t('services.2.item2'), t('services.2.item3'), t('services.2.item4'), t('services.2.item5')]
    },
    {
      title: t('services.3.title'),
      icon: <GraduationCap size={40} color="var(--primary-light)" />,
      items: [t('services.3.item1'), t('services.3.item2'), t('services.3.item3'), t('services.3.item4')]
    }
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="section-title">{t('services.title')}</h2>
        <p className="section-subtitle">{t('services.subtitle')}</p>
        
        <div className="grid-3">
          {services.map((service, idx) => (
            <div key={idx} className="glass-card" style={{ textAlign: 'center' }}>
              <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                {service.icon}
              </div>
              <h3 style={{ color: 'var(--primary-light)', marginBottom: '1.5rem', minHeight: '3rem' }}>{service.title}</h3>
              <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left' }}>
                {service.items.map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.8rem', display: 'flex', gap: '0.5rem', alignItems: 'flex-start', color: 'var(--text-light)' }}>
                    <span style={{ color: 'var(--primary-light)', fontWeight: 'bold' }}>•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
