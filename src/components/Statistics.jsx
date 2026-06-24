import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const Statistics = () => {
  const { t } = useTranslation();

  const stats = [
    { label: t('stats.1'), value: 500, suffix: '+' },
    { label: t('stats.2'), value: 300, suffix: '+' },
    { label: t('stats.3'), value: 100, suffix: '%' },
    { label: t('stats.4'), value: 95, suffix: '%' },
  ];

  const Counter = ({ end, suffix }) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      });
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, []);

    useEffect(() => {
      if (isVisible) {
        let start = 0;
        const duration = 2000;
        const increment = end / (duration / 16);
        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.ceil(start));
          }
        }, 16);
        return () => clearInterval(timer);
      }
    }, [isVisible, end]);

    return (
      <h3 ref={ref} style={{ fontSize: '3rem', color: 'var(--primary-light)', margin: '0 0 0.5rem 0', textShadow: '0 0 20px rgba(0,255,102,0.5)' }}>
        {count}{suffix}
      </h3>
    );
  };

  return (
    <section className="section" style={{ position: 'relative' }}>
      {/* Background glow overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, rgba(0,255,102,0.05) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {stats.map((stat, i) => (
            <div key={i} className="glass-card" style={{ borderColor: 'rgba(0,255,102,0.2)' }}>
              <Counter end={stat.value} suffix={stat.suffix} />
              <p style={{ color: 'var(--text-light)', fontWeight: 600, margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
