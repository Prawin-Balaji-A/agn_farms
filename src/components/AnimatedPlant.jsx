import React from 'react';
import { useTranslation } from 'react-i18next';

const AnimatedPlant = () => {
  const { t } = useTranslation();
  
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Scientific Growth Process</h2>
        <p className="section-subtitle">Understanding the elemental needs of healthy crops.</p>
        
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4rem 2rem', position: 'relative', overflow: 'hidden' }}>
          
          {/* Cyberpunk Scanner Line */}
          <div className="scanner"></div>

          <svg viewBox="0 0 800 600" style={{ width: '100%', maxWidth: '600px', height: 'auto', zIndex: 1 }}>
            <defs>
              <linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#f97316" />
              </linearGradient>
              <linearGradient id="soilGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#052e16" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="strongGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="15" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Background / Soil */}
            <rect x="0" y="350" width="800" height="250" fill="url(#soilGrad)" rx="10" />
            
            {/* Soil Grid overlay */}
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,255,102,0.1)" strokeWidth="1"/>
            </pattern>
            <rect x="0" y="350" width="800" height="250" fill="url(#grid)" />

            {/* Sun */}
            <circle cx="100" cy="80" r="50" fill="url(#sunGrad)" filter="url(#strongGlow)">
              <animate attributeName="r" values="45;55;45" dur="4s" repeatCount="indefinite" />
            </circle>

            {/* Sun Rays Data packets */}
            <g stroke="#fcd34d" strokeWidth="2" strokeDasharray="5,15" filter="url(#glow)">
              <line x1="120" y1="100" x2="280" y2="180">
                <animate attributeName="stroke-dashoffset" values="40;0" dur="1s" repeatCount="indefinite" />
              </line>
              <line x1="140" y1="80" x2="320" y2="200">
                <animate attributeName="stroke-dashoffset" values="40;0" dur="1.2s" repeatCount="indefinite" />
              </line>
            </g>

            {/* Tech Plant Stem */}
            <path d="M400,350 Q380,250 400,150" fill="none" stroke="#00ff66" strokeWidth="6" strokeLinecap="round" filter="url(#glow)"/>
            <path d="M400,350 Q380,250 400,150" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="10,10">
              <animate attributeName="stroke-dashoffset" values="40;0" dur="2s" repeatCount="indefinite" />
            </path>
            
            {/* Holographic Leaves */}
            <path d="M400,280 Q350,250 340,280 Q370,300 400,280" fill="rgba(0,255,102,0.4)" stroke="#00ff66" strokeWidth="2" filter="url(#glow)">
              <animateTransform attributeName="transform" type="rotate" values="0 400 280; 3 400 280; 0 400 280" dur="4s" repeatCount="indefinite" />
            </path>
            <path d="M400,220 Q450,190 460,220 Q430,240 400,220" fill="rgba(0,255,102,0.4)" stroke="#00ff66" strokeWidth="2" filter="url(#glow)">
              <animateTransform attributeName="transform" type="rotate" values="0 400 220; -3 400 220; 0 400 220" dur="3.5s" repeatCount="indefinite" />
            </path>
            <path d="M400,160 Q360,130 350,160 Q380,180 400,160" fill="rgba(0,255,102,0.4)" stroke="#00ff66" strokeWidth="2" filter="url(#glow)">
              <animateTransform attributeName="transform" type="rotate" values="0 400 160; 4 400 160; 0 400 160" dur="5s" repeatCount="indefinite" />
            </path>
            
            {/* Cyber Roots */}
            <g stroke="#00ff66" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6">
              <path d="M400,350 Q380,400 320,450" />
              <path d="M400,350 Q420,420 480,460" />
              <path d="M400,350 Q400,450 400,500" />
              <path d="M360,400 Q340,430 300,420" />
              <path d="M440,410 Q480,430 500,410" />
            </g>

            {/* Water/Nutrient Flow Data */}
            <g stroke="#38bdf8" strokeWidth="4" strokeDasharray="2,15" strokeLinecap="round" filter="url(#glow)">
              <path d="M320,450 Q380,400 400,350">
                <animate attributeName="stroke-dashoffset" values="34;0" dur="1s" repeatCount="indefinite" />
              </path>
              <path d="M480,460 Q420,420 400,350">
                <animate attributeName="stroke-dashoffset" values="34;0" dur="1.2s" repeatCount="indefinite" />
              </path>
              <path d="M400,500 Q400,450 400,350">
                <animate attributeName="stroke-dashoffset" values="34;0" dur="0.8s" repeatCount="indefinite" />
              </path>
            </g>

            {/* Floating Nodes (Particles) */}
            <circle cx="350" cy="200" r="3" fill="#00ff66" filter="url(#glow)">
              <animate attributeName="cy" values="200;150;200" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="450" cy="260" r="4" fill="#38bdf8" filter="url(#glow)">
              <animate attributeName="cy" values="260;200;260" dur="4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" />
            </circle>

            {/* CO2 entering (Left) */}
            <g transform="translate(150, 200)">
              <text fill="#00ff66" fontSize="16" fontFamily="monospace" textShadow="0 0 5px #00ff66">[ CO2 ] IN</text>
              <path d="M20,10 L150,10" stroke="#00ff66" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrow-green)">
                <animate attributeName="stroke-dashoffset" values="20;0" dur="0.5s" repeatCount="indefinite" />
              </path>
            </g>

            {/* O2 leaving (Right) */}
            <g transform="translate(500, 180)">
              <text fill="#38bdf8" fontSize="16" fontFamily="monospace" textShadow="0 0 5px #38bdf8">[ O2 ] OUT</text>
              <path d="M-50,10 L80,10" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrow-blue)">
                <animate attributeName="stroke-dashoffset" values="0;20" dur="0.5s" repeatCount="indefinite" />
              </path>
            </g>

            {/* Water H2O entering (Right) */}
            <g transform="translate(500, 240)">
              <text fill="#38bdf8" fontSize="16" fontFamily="monospace" textShadow="0 0 5px #38bdf8">[ H2O ]</text>
              <path d="M80,10 L-50,10" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrow-blue)">
                <animate attributeName="stroke-dashoffset" values="20;0" dur="0.5s" repeatCount="indefinite" />
              </path>
            </g>

            {/* Nutrient Pyramid Hologram */}
            <g transform="translate(480, 420)" filter="url(#glow)">
              <polygon points="100,0 40,120 160,120" fill="rgba(0,255,102,0.1)" stroke="#00ff66" strokeWidth="2" />
              
              {/* Scanline inside pyramid */}
              <line x1="40" y1="0" x2="160" y2="0" stroke="#ffffff" strokeWidth="1">
                <animate attributeName="y1" values="0;120;0" dur="3s" repeatCount="indefinite" />
                <animate attributeName="y2" values="0;120;0" dur="3s" repeatCount="indefinite" />
              </line>

              <text x="100" y="30" fill="#ffffff" fontSize="14" textAnchor="middle" fontWeight="bold">N</text>
              <text x="80" y="60" fill="#ffffff" fontSize="14" textAnchor="middle" fontWeight="bold">P</text>
              <text x="120" y="60" fill="#ffffff" fontSize="14" textAnchor="middle" fontWeight="bold">K</text>
              <text x="70" y="90" fill="#00ff66" fontSize="12" textAnchor="middle">Ca</text>
              <text x="100" y="90" fill="#00ff66" fontSize="12" textAnchor="middle">Mg</text>
              <text x="130" y="90" fill="#00ff66" fontSize="12" textAnchor="middle">S</text>
              <text x="60" y="115" fill="#00ff66" fontSize="10" textAnchor="middle">Fe</text>
              <text x="90" y="115" fill="#00ff66" fontSize="10" textAnchor="middle">Mn</text>
              <text x="110" y="115" fill="#00ff66" fontSize="10" textAnchor="middle">Zn</text>
              <text x="140" y="115" fill="#00ff66" fontSize="10" textAnchor="middle">Cu</text>
              
              {/* Nutrient Labels */}
              <text x="-10" y="40" fill="#94a3b8" fontSize="12" fontFamily="monospace" textAnchor="end">PRIMARY</text>
              <text x="-10" y="80" fill="#94a3b8" fontSize="12" fontFamily="monospace" textAnchor="end">SECONDARY</text>
              <text x="-10" y="115" fill="#94a3b8" fontSize="12" fontFamily="monospace" textAnchor="end">MICRO</text>
            </g>

            {/* Definitions for Markers */}
            <defs>
              <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
              </marker>
              <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#00ff66" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>
      <style>{`
        .scanner {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: #00ff66;
          box-shadow: 0 0 20px #00ff66, 0 0 40px #00ff66;
          opacity: 0.5;
          z-index: 2;
          animation: scan 4s linear infinite;
        }
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          10% { opacity: 0.5; }
          90% { opacity: 0.5; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default AnimatedPlant;
