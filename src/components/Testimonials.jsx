import React from 'react';
import { useTranslation } from 'react-i18next';

const Testimonials = () => {
  const { t } = useTranslation();

  const reviews = [
    { name: 'Ramesh', village: 'Coimbatore', crop: 'Sugarcane', text: 'After using customized fertilizer, my sugarcane yield increased significantly. The soil health improved a lot.' },
    { name: 'Kumar', village: 'Erode', crop: 'Turmeric', text: 'AGN Farms soil test helped me find the exact nutrient deficiency. Very scientific and cost-saving!' },
    { name: 'Murugan', village: 'Salem', crop: 'Mango', text: 'The customized organic mix brought back the fertility of my land. Best decision I made for my farm.' }
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">{t('testimonials.title')}</h2>
        <p className="section-subtitle">{t('testimonials.subtitle')}</p>

        {/* Video Testimonial */}
        <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto 4rem', padding: '1rem', borderRadius: '16px', overflow: 'hidden' }}>
          <video 
            controls 
            poster="/assets/fertilizer shed.jpeg"
            style={{ width: '100%', display: 'block', maxHeight: '500px', objectFit: 'cover', borderRadius: '12px' }}
          >
            <source src="/assets/agn_farms_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Text Testimonials */}
        <div className="grid-3">
          {reviews.map((review, i) => (
            <div key={i} className="glass-card">
              <div style={{ display: 'flex', gap: '2px', marginBottom: '1rem', color: '#fbbf24', textShadow: '0 0 10px rgba(251,191,36,0.5)' }}>
                {'★★★★★'}
              </div>
              <p style={{ color: 'var(--text-dark)', fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                "{review.text}"
              </p>
              <div>
                <h4 style={{ margin: '0 0 0.2rem 0', color: 'var(--primary-light)' }}>{review.name}</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-dark)' }}>
                  {review.village} • <span style={{ color: 'var(--text-light)', fontWeight: 600 }}>{review.crop}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
