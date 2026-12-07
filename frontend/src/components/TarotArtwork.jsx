import React from 'react';

const ROMAN_MAP = {
  fool: '0',
  magician: 'I',
  'high priestess': 'II',
  empress: 'III',
  emperor: 'IV',
  hierophant: 'V',
  lovers: 'VI',
  chariot: 'VII',
  strength: 'VIII',
  hermit: 'IX',
  'wheel of fortune': 'X',
  justice: 'XI',
  'hanged man': 'XII',
  death: 'XIII',
  temperance: 'XIV',
  devil: 'XV',
  tower: 'XVI',
  star: 'XVII',
  moon: 'XVIII',
  sun: 'XIX',
  judgement: 'XX',
  world: 'XXI',
};

export function getArcanaNumeral(cardName = '') {
  const lower = cardName.toLowerCase();
  for (const [key, numeral] of Object.entries(ROMAN_MAP)) {
    if (lower.includes(key)) return numeral;
  }
  return '✦';
}

export function TarotArtwork({ cardName = '', accentColor = '#e5c158' }) {
  const lower = cardName.toLowerCase();

  // Pick a tailored mystical + sysadmin SVG motif based on card name
  if (lower.includes('hermit')) {
    return (
      <svg viewBox="0 0 200 260" className="w-full h-full" fill="none">
        <circle cx="100" cy="112" r="70" stroke={accentColor} strokeOpacity="0.25" strokeDasharray="3 5" />
        <path d="M55 215 L100 120 L145 215 Z" stroke={accentColor} strokeWidth="1.5" fill="rgba(212,175,55,0.06)" />
        {/* Cloak & Hood */}
        <path d="M100 58 C82 65 72 95 66 198 L134 198 C128 95 118 65 100 58 Z" stroke={accentColor} strokeWidth="1.8" fill="rgba(15,18,35,0.85)" />
        {/* Lantern */}
        <line x1="126" y1="112" x2="146" y2="112" stroke={accentColor} strokeWidth="1.5" />
        <rect x="140" y="118" width="14" height="22" rx="2" stroke={accentColor} strokeWidth="1.5" fill="rgba(251,191,36,0.18)" />
        <circle cx="147" cy="129" r="22" fill={accentColor} fillOpacity="0.12" />
        {/* K3s Hex Star inside Lantern */}
        <polygon points="147,122 152,132 142,132" stroke="#fde68a" strokeWidth="1.2" />
        <polygon points="147,135 152,125 142,125" stroke="#fde68a" strokeWidth="1.2" />
        {/* Stars */}
        <circle cx="52" cy="54" r="2" fill={accentColor} />
        <circle cx="152" cy="48" r="1.5" fill={accentColor} />
        <circle cx="42" cy="126" r="1.5" fill={accentColor} />
      </svg>
    );
  }

  if (lower.includes('tower')) {
    return (
      <svg viewBox="0 0 200 260" className="w-full h-full" fill="none">
        {/* Lightning bolt */}
        <path d="M148 24 L112 72 L128 76 L96 118" stroke="#fb7185" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Cracked Crown */}
        <path d="M74 88 L82 68 L94 80 L106 64 L118 80 L126 68 L130 90 Z" stroke={accentColor} strokeWidth="1.6" fill="rgba(251,113,133,0.12)" />
        {/* Server Tower */}
        <rect x="74" y="96" width="52" height="114" rx="3" stroke={accentColor} strokeWidth="1.8" fill="rgba(15,18,35,0.88)" />
        <line x1="82" y1="118" x2="118" y2="118" stroke={accentColor} strokeOpacity="0.5" />
        <line x1="82" y1="142" x2="118" y2="142" stroke={accentColor} strokeOpacity="0.5" />
        <line x1="82" y1="166" x2="118" y2="166" stroke={accentColor} strokeOpacity="0.5" />
        <circle cx="90" cy="108" r="2.5" fill="#fb7185" />
        <circle cx="90" cy="130" r="2.5" fill="#fbbf24" />
        <circle cx="90" cy="154" r="2.5" fill="#fb7185" />
        <path d="M54 210 L146 210" stroke={accentColor} strokeWidth="1.5" />
      </svg>
    );
  }

  if (lower.includes('wheel')) {
    return (
      <svg viewBox="0 0 200 260" className="w-full h-full" fill="none">
        <circle cx="100" cy="128" r="66" stroke={accentColor} strokeWidth="2" />
        <circle cx="100" cy="128" r="48" stroke={accentColor} strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="100" cy="128" r="18" stroke={accentColor} strokeWidth="1.8" fill="rgba(212,175,55,0.12)" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 100 + Math.cos(rad) * 18;
          const y1 = 128 + Math.sin(rad) * 18;
          const x2 = 100 + Math.cos(rad) * 66;
          const y2 = 128 + Math.sin(rad) * 66;
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accentColor} strokeWidth="1.3" strokeOpacity="0.7" />;
        })}
        {/* Kube pods at cardinal points */}
        <circle cx="100" cy="62" r="5" fill={accentColor} />
        <circle cx="166" cy="128" r="5" fill={accentColor} />
        <circle cx="100" cy="194" r="5" fill={accentColor} />
        <circle cx="34" cy="128" r="5" fill={accentColor} />
      </svg>
    );
  }

  // Default Cosmic K3s Hexagram Sigil (works beautifully for any card!)
  return (
    <svg viewBox="0 0 200 260" className="w-full h-full" fill="none">
      <circle cx="100" cy="126" r="68" stroke={accentColor} strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray="4 4" />
      <circle cx="100" cy="126" r="52" stroke={accentColor} strokeWidth="1.6" />
      {/* Kubernetes-inspired 7-spoke sacred geometry */}
      <polygon
        points="100,76 143,101 143,151 100,176 57,151 57,101"
        stroke={accentColor}
        strokeWidth="1.6"
        fill="rgba(212,175,55,0.08)"
      />
      <polygon points="100,88 134,146 66,146" stroke={accentColor} strokeWidth="1.3" />
      <polygon points="100,164 134,106 66,106" stroke={accentColor} strokeWidth="1.3" />
      <circle cx="100" cy="126" r="10" fill={accentColor} fillOpacity="0.25" stroke={accentColor} strokeWidth="1.5" />
      <circle cx="100" cy="40" r="2.5" fill={accentColor} />
      <circle cx="100" cy="212" r="2.5" fill={accentColor} />
      <circle cx="38" cy="70" r="1.8" fill={accentColor} />
      <circle cx="162" cy="70" r="1.8" fill={accentColor} />
      <circle cx="38" cy="182" r="1.8" fill={accentColor} />
      <circle cx="162" cy="182" r="1.8" fill={accentColor} />
    </svg>
  );
}
