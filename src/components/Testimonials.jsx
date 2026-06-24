import React from 'react';
import { useTranslation } from 'react-i18next';

const Testimonials = () => {
  const { t } = useTranslation();

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">{t('testimonials.title')}</h2>
        <p className="section-subtitle">{t('testimonials.subtitle')}</p>

        {/* Video Testimonial */}
        <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem', borderRadius: '16px', overflow: 'hidden' }}>
          <video 
            controls 
            poster="/assets/fertilizer shed.jpeg"
            style={{ width: '100%', display: 'block', maxHeight: '500px', objectFit: 'cover', borderRadius: '12px' }}
          >
            <source src="/assets/agn_farms_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
