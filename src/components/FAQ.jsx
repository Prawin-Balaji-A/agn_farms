import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FAQ = () => {
  const { t } = useTranslation();

  const faqs = [
    { q: t('faq.1.q'), a: t('faq.1.a') },
    { q: t('faq.2.q'), a: t('faq.2.a') },
    { q: t('faq.3.q'), a: t('faq.3.a') },
    { q: t('faq.4.q'), a: t('faq.4.a') },
  ];

  const [open, setOpen] = useState(0);

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 className="section-title">{t('faq.title')}</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '3rem' }}>
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className="glass-card" 
              style={{ cursor: 'pointer', padding: '1.5rem', borderColor: open === i ? 'var(--primary-light)' : 'rgba(0,255,102,0.2)' }}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ margin: 0, fontSize: '1.1rem', color: open === i ? 'var(--primary-light)' : 'var(--text-light)' }}>{faq.q}</h4>
                {open === i ? <ChevronUp color="var(--primary-light)" /> : <ChevronDown color="var(--text-dark)" />}
              </div>
              {open === i && (
                <p style={{ marginTop: '1rem', marginBottom: 0, color: 'var(--text-dark)', lineHeight: 1.6 }} className="animate-fade-in">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
