import React from 'react';
import { AlertTriangle, CheckCircle, ArrowDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ProblemSolution = () => {
  const { t } = useTranslation();
  
  const steps = [
    { id: 1, title: t('workflow.step1'), icon: '🌱' },
    { id: 2, title: t('workflow.step2'), icon: '🔬' },
    { id: 3, title: t('workflow.step3'), icon: '📊' },
    { id: 4, title: t('workflow.step4'), icon: '💧' },
    { id: 5, title: t('workflow.step5'), icon: '⚙️' },
    { id: 6, title: t('workflow.step6'), icon: '🌾' },
  ];

  return (
    <section className="section">
      <div className="container">
        {/* Problem Section */}
        <div style={{ marginBottom: '5rem' }}>
          <h2 className="section-title">{t('problem.title')}</h2>
          <p className="section-subtitle">{t('problem.subtitle')}</p>
          
          <div className="grid-2">
            <div className="glass-card" style={{ border: '1px solid rgba(239, 68, 68, 0.4)', boxShadow: '0 0 20px rgba(239, 68, 68, 0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <AlertTriangle color="#ef4444" size={32} />
                <h3 style={{ color: '#ef4444', margin: 0 }}>{t('problem.generic.title')}</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '0.5rem', color: 'var(--text-dark)' }}>❌ {t('problem.generic.1')}</li>
                <li style={{ marginBottom: '0.5rem', color: 'var(--text-dark)' }}>❌ {t('problem.generic.2')}</li>
                <li style={{ marginBottom: '0.5rem', color: 'var(--text-dark)' }}>❌ {t('problem.generic.3')}</li>
                <li style={{ color: 'var(--text-dark)' }}>❌ {t('problem.generic.4')}</li>
              </ul>
            </div>

            <div className="glass-card" style={{ border: '1px solid rgba(0, 255, 102, 0.4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <CheckCircle color="var(--primary-light)" size={32} />
                <h3 style={{ color: 'var(--primary-light)', margin: 0 }}>{t('problem.custom.title')}</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '0.5rem', color: 'var(--text-light)' }}>✅ {t('problem.custom.1')}</li>
                <li style={{ marginBottom: '0.5rem', color: 'var(--text-light)' }}>✅ {t('problem.custom.2')}</li>
                <li style={{ marginBottom: '0.5rem', color: 'var(--text-light)' }}>✅ {t('problem.custom.3')}</li>
                <li style={{ color: 'var(--text-light)' }}>✅ {t('problem.custom.4')}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Solution Section */}
        <div>
          <h2 className="section-title">{t('workflow.title')}</h2>
          <p className="section-subtitle">{t('workflow.subtitle')}</p>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem' }}>
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="glass-card" style={{ width: '180px', textAlign: 'center', padding: '1.5rem 1rem' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{step.icon}</div>
                  <h4 style={{ fontSize: '1rem', color: 'var(--text-light)' }}>{step.title}</h4>
                </div>
                {index < steps.length - 1 && (
                  <div style={{ display: 'flex', alignItems: 'center', color: 'var(--primary-light)' }}>
                    <ArrowDown className="workflow-arrow" size={24} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (min-width: 768px) {
          .workflow-arrow { transform: rotate(-90deg); }
        }
      `}</style>
    </section>
  );
};

export default ProblemSolution;
