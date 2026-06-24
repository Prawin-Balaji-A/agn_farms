import React from 'react';
import { PhoneCall, MessageCircle } from 'lucide-react';

const FloatingActions = () => {
  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
      zIndex: 1000
    }}>
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/919443473789" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{
          width: '60px',
          height: '60px',
          backgroundColor: '#25D366',
          color: 'white',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
          transition: 'transform 0.3s ease',
          textDecoration: 'none'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <MessageCircle size={30} />
      </a>

      {/* Mobile Sticky Phone Button (Visible mostly on mobile, but keeping it for all for easy access) */}
      <a 
        href="tel:+919443473789"
        style={{
          width: '60px',
          height: '60px',
          backgroundColor: 'var(--primary-dark)',
          color: 'white',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(27, 94, 32, 0.4)',
          transition: 'transform 0.3s ease',
          textDecoration: 'none'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <PhoneCall size={26} />
      </a>
    </div>
  );
};

export default FloatingActions;
