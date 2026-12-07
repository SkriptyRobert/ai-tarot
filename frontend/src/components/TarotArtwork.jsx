import React, { useState } from 'react';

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

function toCardSlug(cardName = '') {
  return cardName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Renders a Tarot card illustration:
 * 1. If a custom image exists in /cards/<slug>.png (e.g. /cards/the-hermit.png), renders it cleanly.
 * 2. Otherwise renders bespoke dark-obsidian & gold-foil engraved SVG artwork.
 */
export function TarotArtwork({ cardName = '', accentColor = '#e5c158', reversed = false }) {
  const [imgFailed, setImgFailed] = useState(false);
  const slug = toCardSlug(cardName);
  const imgSrc = slug ? `/cards/${slug}.png` : '';

  return (
    <div className={`w-full h-full transition-transform duration-500 ${reversed ? 'rotate-180' : ''}`}>
      {imgSrc && !imgFailed ? (
        <img
          src={imgSrc}
          alt={cardName}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover rounded-lg border border-amber-400/20"
        />
      ) : (
        <EngravedTarotSvg cardName={cardName} accentColor={accentColor} />
      )}
    </div>
  );
}

function EngravedTarotSvg({ cardName = '', accentColor = '#e5c158' }) {
  const lower = cardName.toLowerCase();

  return (
    <svg viewBox="0 0 220 280" className="w-full h-full" fill="none">
      <defs>
        <radialGradient id="tarotGlow" cx="50%" cy="42%" r="52%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.24" />
          <stop offset="65%" stopColor={accentColor} stopOpacity="0.05" />
          <stop offset="100%" stopColor="#070812" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor={accentColor} />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      {/* Cosmic aura backdrop */}
      <rect x="8" y="8" width="204" height="264" rx="10" fill="url(#tarotGlow)" />
      {/* Engraved inner arch */}
      <path
        d="M24 256 L24 96 C24 44 62 20 110 20 C158 20 196 44 196 96 L196 256 Z"
        stroke={accentColor}
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      {/* Corner stars */}
      <circle cx="32" cy="34" r="1.6" fill={accentColor} fillOpacity="0.7" />
      <circle cx="188" cy="34" r="1.6" fill={accentColor} fillOpacity="0.7" />
      <circle cx="32" cy="248" r="1.4" fill={accentColor} fillOpacity="0.5" />
      <circle cx="188" cy="248" r="1.4" fill={accentColor} fillOpacity="0.5" />

      {renderCardMotif(lower, accentColor)}
    </svg>
  );
}

function renderCardMotif(lower, accentColor) {
  if (lower.includes('hermit')) {
    return (
      <g>
        {/* Mountain ridge */}
        <path d="M28 242 L74 176 L104 202 L144 166 L192 242 Z" fill="rgba(15,18,35,0.9)" stroke={accentColor} strokeOpacity="0.45" strokeWidth="1.4" />
        {/* Crescent moon */}
        <path d="M62 56 A16 16 0 1 0 78 74 A12 12 0 1 1 62 56 Z" fill={accentColor} fillOpacity="0.75" />
        {/* Cloaked Hermit */}
        <path d="M106 72 C86 80 74 114 68 228 L138 228 C132 114 122 80 106 72 Z" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="2" />
        <path d="M94 86 C102 96 112 96 118 86" stroke={accentColor} strokeOpacity="0.6" strokeWidth="1.3" />
        {/* Staff */}
        <line x1="74" y1="112" x2="64" y2="232" stroke="url(#goldFoil)" strokeWidth="2" />
        {/* Server-lantern */}
        <line x1="128" y1="122" x2="156" y2="122" stroke={accentColor} strokeWidth="1.6" />
        <circle cx="156" cy="144" r="30" fill={accentColor} fillOpacity="0.14" />
        <rect x="145" y="128" width="22" height="32" rx="3" fill="#0f172a" stroke="url(#goldFoil)" strokeWidth="1.8" />
        {/* Tiny 6-pointed K3s star inside lantern */}
        <polygon points="156,134 163,147 149,147" stroke="#fde68a" strokeWidth="1.3" />
        <polygon points="156,153 163,140 149,140" stroke="#fde68a" strokeWidth="1.3" />
        <circle cx="164" cy="64" r="1.8" fill="#fde68a" />
        <circle cx="142" cy="48" r="1.4" fill={accentColor} />
      </g>
    );
  }

  if (lower.includes('tower')) {
    return (
      <g>
        {/* Storm clouds */}
        <path d="M40 66 C52 50 76 50 86 62 C98 48 124 50 132 64 C146 56 168 62 174 74" stroke={accentColor} strokeOpacity="0.45" strokeWidth="1.5" />
        {/* Lightning bolt */}
        <path d="M174 28 L128 84 L146 90 L106 142" stroke="#fb7185" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M174 28 L128 84 L146 90 L106 142" stroke="#fde68a" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        {/* Falling Crown */}
        <path d="M74 96 L84 74 L98 88 L110 70 L122 88 L134 74 L140 98 Z" transform="rotate(-12 108 86)" stroke="url(#goldFoil)" strokeWidth="1.8" fill="rgba(251,113,133,0.16)" />
        {/* Server Rack Monolith */}
        <rect x="76" y="108" width="68" height="132" rx="4" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="2" />
        {[128, 152, 176, 200, 222].map((y, idx) => (
          <g key={y}>
            <line x1="86" y1={y} x2="134" y2={y} stroke={accentColor} strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx="92" cy={y - 10} r="2.6" fill={idx % 2 === 0 ? '#fb7185' : '#fbbf24'} />
            <rect x="102" y={y - 12} width="26" height="4" rx="1" fill={accentColor} fillOpacity="0.25" />
          </g>
        ))}
        {/* Cracks & sparks */}
        <path d="M112 108 L104 134 L118 150" stroke="#fb7185" strokeWidth="1.6" />
        <path d="M46 240 L174 240" stroke={accentColor} strokeWidth="1.6" />
      </g>
    );
  }

  if (lower.includes('wheel')) {
    return (
      <g>
        {/* Outer cosmic ring */}
        <circle cx="110" cy="142" r="76" stroke={accentColor} strokeOpacity="0.3" strokeDasharray="3 5" strokeWidth="1.3" />
        <circle cx="110" cy="142" r="64" stroke="url(#goldFoil)" strokeWidth="2.4" fill="rgba(11,13,27,0.75)" />
        <circle cx="110" cy="142" r="46" stroke={accentColor} strokeWidth="1.3" strokeDasharray="5 4" />
        <circle cx="110" cy="142" r="18" stroke="url(#goldFoil)" strokeWidth="2" fill="rgba(212,175,55,0.16)" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 110 + Math.cos(rad) * 18;
          const y1 = 142 + Math.sin(rad) * 18;
          const x2 = 110 + Math.cos(rad) * 64;
          const y2 = 142 + Math.sin(rad) * 64;
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accentColor} strokeWidth="1.5" strokeOpacity="0.8" />;
        })}
        {/* Cardinal pod nodes */}
        <circle cx="110" cy="78" r="6" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="2" />
        <circle cx="174" cy="142" r="6" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="2" />
        <circle cx="110" cy="206" r="6" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="2" />
        <circle cx="46" cy="142" r="6" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="2" />
        {/* Top crown star */}
        <polygon points="110,34 114,44 124,44 116,50 119,60 110,54 101,60 104,50 96,44 106,44" fill={accentColor} fillOpacity="0.85" />
      </g>
    );
  }

  if (lower.includes('star')) {
    return (
      <g>
        {/* Radiant 8-pointed Star */}
        <circle cx="110" cy="86" r="36" fill={accentColor} fillOpacity="0.14" />
        <path d="M110 42 L117 79 L154 86 L117 93 L110 130 L103 93 L66 86 L103 79 Z" fill="url(#goldFoil)" />
        <path d="M84 60 L110 80 L136 60 L116 86 L136 112 L110 92 L84 112 L104 86 Z" stroke="#fde68a" strokeWidth="1.2" fill={accentColor} fillOpacity="0.55" />
        {/* Surrounding mini stars */}
        <circle cx="54" cy="70" r="2.2" fill="#fde68a" />
        <circle cx="166" cy="70" r="2.2" fill="#fde68a" />
        <circle cx="62" cy="116" r="1.8" fill={accentColor} />
        <circle cx="158" cy="116" r="1.8" fill={accentColor} />
        {/* Flowing data streams into calm pool */}
        <path d="M88 158 C78 182 68 202 58 224" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.8" />
        <path d="M132 158 C142 182 152 202 162 224" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.8" />
        <ellipse cx="110" cy="226" rx="68" ry="14" fill="rgba(56,189,248,0.12)" stroke={accentColor} strokeOpacity="0.6" strokeWidth="1.4" />
        <path d="M92 178 C98 156 122 156 128 178 C122 206 98 206 92 178 Z" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="1.8" />
      </g>
    );
  }

  if (lower.includes('magician')) {
    return (
      <g>
        {/* Infinity lemniscate above head */}
        <path d="M86 58 C86 46 104 46 110 58 C116 70 134 70 134 58 C134 46 116 46 110 58 C104 70 86 70 86 58 Z" stroke="url(#goldFoil)" strokeWidth="2" />
        {/* Magician silhouette */}
        <circle cx="110" cy="94" r="14" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="1.8" />
        <path d="M82 178 L96 112 L124 112 L138 178 Z" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="1.8" />
        {/* Wand & floating kube-cube */}
        <line x1="138" y1="118" x2="164" y2="82" stroke="#fde68a" strokeWidth="2" />
        <circle cx="166" cy="78" r="5" fill="#fde68a" fillOpacity="0.85" />
        {/* Altar & 4 elemental terminal sigils */}
        <rect x="48" y="192" width="124" height="44" rx="4" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="1.8" />
        <text x="64" y="218" fill={accentColor} fontSize="14" fontFamily="monospace">&gt;_</text>
        <text x="102" y="218" fill={accentColor} fontSize="14" fontFamily="monospace">{'{}'}</text>
        <text x="138" y="218" fill={accentColor} fontSize="14" fontFamily="monospace">k3s</text>
      </g>
    );
  }

  if (lower.includes('devil')) {
    return (
      <g>
        {/* Horns & Daemon Head */}
        <path d="M86 76 C72 56 72 38 88 46 C94 52 96 66 98 76" stroke="#fb7185" strokeWidth="2.2" fill="rgba(251,113,133,0.12)" />
        <path d="M134 76 C148 56 148 38 132 46 C126 52 124 66 122 76" stroke="#fb7185" strokeWidth="2.2" fill="rgba(251,113,133,0.12)" />
        <polygon points="110,70 132,96 110,132 88,96" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="2" />
        {/* Inverted pentagram */}
        <polygon points="110,118 100,90 124,106 96,106 120,90" stroke="#fb7185" strokeWidth="1.2" />
        {/* Pedestal */}
        <rect x="74" y="148" width="72" height="58" rx="4" fill="#0b0d1b" stroke="url(#goldFoil)" strokeWidth="1.8" />
        {/* Tangled fiber-optic chains */}
        <path d="M74 166 C48 184 54 218 82 232" stroke={accentColor} strokeWidth="2" strokeDasharray="5 3" />
        <path d="M146 166 C172 184 166 218 138 232" stroke={accentColor} strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="76" cy="232" r="7" stroke="#fb7185" strokeWidth="1.8" fill="#0b0d1b" />
        <circle cx="144" cy="232" r="7" stroke="#fb7185" strokeWidth="1.8" fill="#0b0d1b" />
      </g>
    );
  }

  // Universal Sacred K3s Hexagram Sigil (for any other Major Arcana card)
  return (
    <g>
      <circle cx="110" cy="138" r="72" stroke={accentColor} strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="4 4" />
      <circle cx="110" cy="138" r="56" stroke="url(#goldFoil)" strokeWidth="1.8" />
      <polygon
        points="110,82 158,110 158,166 110,194 62,166 62,110"
        stroke={accentColor}
        strokeWidth="1.7"
        fill="rgba(212,175,55,0.08)"
      />
      <polygon points="110,96 146,158 74,158" stroke="url(#goldFoil)" strokeWidth="1.4" />
      <polygon points="110,180 146,118 74,118" stroke="url(#goldFoil)" strokeWidth="1.4" />
      <circle cx="110" cy="138" r="11" fill={accentColor} fillOpacity="0.25" stroke="url(#goldFoil)" strokeWidth="1.6" />
      <circle cx="110" cy="44" r="2.6" fill={accentColor} />
      <circle cx="110" cy="232" r="2.6" fill={accentColor} />
    </g>
  );
}
