import React from 'react';
import { GuardianId, VillainId } from '../types/game';

interface SpriteProps {
  className?: string;
}

export const GuardianAvatar: React.FC<{ id: GuardianId; className?: string }> = ({ id, className = 'w-20 h-20' }) => {
  if (id === 'moon') return <SailorMoonRSprite className={className} />;
  if (id === 'mercury') return <SailorMercurySprite className={className} />;
  return <SailorMarsSprite className={className} />;
};

export const VillainAvatar: React.FC<{ id: VillainId; className?: string }> = ({ id, className = 'w-20 h-20' }) => {
  if (id === 'cardian') return <CardianSprite className={className} />;
  if (id === 'esmeraude') return <EsmeraudeSprite className={className} />;
  return <PrinceDemandeSprite className={className} />;
};

const SailorMoonRSprite: React.FC<SpriteProps> = ({ className }) => (
  <svg viewBox="0 0 120 120" className={className} aria-label="Sailor Moon R">
    <defs>
      <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F472B6" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="goldHair" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="100%" stopColor="#EAB308" />
      </linearGradient>
    </defs>
    <circle cx="60" cy="60" r="56" fill="url(#moonGlow)" />
    {/* Flowing twin tails */}
    <path d="M28 45 C14 60 12 92 24 106 C30 96 32 76 36 58 Z" fill="url(#goldHair)" stroke="#713F12" strokeWidth="2" />
    <path d="M92 45 C106 60 108 92 96 106 C90 96 88 76 84 58 Z" fill="url(#goldHair)" stroke="#713F12" strokeWidth="2" />
    {/* Odango buns */}
    <circle cx="32" cy="30" r="11" fill="url(#goldHair)" stroke="#713F12" strokeWidth="2" />
    <circle cx="88" cy="30" r="11" fill="url(#goldHair)" stroke="#713F12" strokeWidth="2" />
    <circle cx="33" cy="33" r="4.5" fill="#E11D48" stroke="#881337" strokeWidth="1.5" />
    <circle cx="87" cy="33" r="4.5" fill="#E11D48" stroke="#881337" strokeWidth="1.5" />
    {/* White hairpins */}
    <path d="M25 26 L21 20 M28 24 L27 18" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M95 26 L99 20 M92 24 L93 18" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    {/* Sailor collar & body */}
    <path d="M36 86 L60 106 L84 86 L92 114 L28 114 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
    <path d="M36 80 L60 100 L84 80 L76 74 L60 88 L44 74 Z" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
    {/* Red bow + R Crystal Star brooch */}
    <path d="M44 82 L60 90 L46 98 Z" fill="#E11D48" stroke="#881337" strokeWidth="1.5" />
    <path d="M76 82 L60 90 L74 98 Z" fill="#E11D48" stroke="#881337" strokeWidth="1.5" />
    <circle cx="60" cy="90" r="7" fill="#F472B6" stroke="#FACC15" strokeWidth="2.5" />
    <polygon points="60,85 61.8,88.8 65.8,89.3 62.8,92 63.6,95.8 60,93.8 56.4,95.8 57.2,92 54.2,89.3 58.2,88.8" fill="#FEF08A" />
    {/* Head & face */}
    <path d="M36 44 C36 24 84 24 84 44 C84 65 73 76 60 76 C47 76 36 65 36 44 Z" fill="#FFE4C4" stroke="#78350F" strokeWidth="2" />
    {/* Front hair */}
    <path d="M34 45 C36 23 84 23 86 45 C78 34 68 32 60 40 C52 32 42 34 34 45 Z" fill="url(#goldHair)" stroke="#713F12" strokeWidth="2" />
    {/* Golden Tiara */}
    <path d="M44 37 L60 43 L76 37 L60 33 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.5" />
    <circle cx="60" cy="38" r="2.8" fill="#EF4444" />
    {/* Expressive anime eyes */}
    <ellipse cx="49" cy="54" rx="4.5" ry="5.5" fill="#1D4ED8" />
    <circle cx="48" cy="52" r="1.8" fill="#FFFFFF" />
    <ellipse cx="71" cy="54" rx="4.5" ry="5.5" fill="#1D4ED8" />
    <circle cx="70" cy="52" r="1.8" fill="#FFFFFF" />
    {/* Smile */}
    <path d="M55 65 Q60 69 65 65" fill="none" stroke="#9F1239" strokeWidth="2" strokeLinecap="round" />
    {/* Cutie Moon Rod */}
    <line x1="98" y1="54" x2="105" y2="108" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M90 42 A11 11 0 1 0 109 49 A8 8 0 1 1 90 42 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.5" />
    <circle cx="98" cy="48" r="4" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1.2" />
  </svg>
);

const SailorMercurySprite: React.FC<SpriteProps> = ({ className }) => (
  <svg viewBox="0 0 120 120" className={className} aria-label="Sailor Mercury">
    <defs>
      <radialGradient id="mercGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="56" fill="url(#mercGlow)" />
    {/* Aqua bubbles */}
    <circle cx="22" cy="42" r="7" fill="#7DD3FC" fillOpacity="0.4" stroke="#BAE6FD" strokeWidth="1.5" />
    <circle cx="98" cy="36" r="9" fill="#38BDF8" fillOpacity="0.35" stroke="#E0F2FE" strokeWidth="1.5" />
    {/* Body & Collar */}
    <path d="M36 86 L60 106 L84 86 L92 114 L28 114 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
    <path d="M36 80 L60 100 L84 80 L76 74 L60 88 L44 74 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
    <path d="M45 82 L60 90 L47 97 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.5" />
    <path d="M75 82 L60 90 L73 97 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.5" />
    <circle cx="60" cy="90" r="5.5" fill="#FACC15" stroke="#0369A1" strokeWidth="2" />
    {/* Short Blue Bob */}
    <path d="M30 48 C30 22 90 22 90 48 C92 64 85 74 78 72 L42 72 C35 74 28 64 30 48 Z" fill="#1D4ED8" stroke="#0F172A" strokeWidth="2" />
    <path d="M37 46 C37 26 83 26 83 46 C83 66 72 76 60 76 C48 76 37 66 37 46 Z" fill="#FFE4C4" stroke="#78350F" strokeWidth="2" />
    <path d="M35 45 C39 24 81 24 85 45 C75 34 65 36 60 44 C53 35 44 35 35 45 Z" fill="#2563EB" stroke="#0F172A" strokeWidth="2" />
    <path d="M45 36 L60 42 L75 36 L60 32 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.5" />
    <circle cx="60" cy="37" r="2.6" fill="#38BDF8" />
    <ellipse cx="49" cy="54" rx="4.2" ry="5" fill="#0369A1" />
    <circle cx="48" cy="52" r="1.7" fill="#FFFFFF" />
    <ellipse cx="71" cy="54" rx="4.2" ry="5" fill="#0369A1" />
    <circle cx="70" cy="52" r="1.7" fill="#FFFFFF" />
    <path d="M56 65 Q60 67.5 64 65" fill="none" stroke="#9F1239" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const SailorMarsSprite: React.FC<SpriteProps> = ({ className }) => (
  <svg viewBox="0 0 120 120" className={className} aria-label="Sailor Mars">
    <defs>
      <radialGradient id="marsGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#EF4444" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="56" fill="url(#marsGlow)" />
    {/* Flame ring behind */}
    <path d="M20 75 Q14 55 28 38 Q30 50 38 45" fill="none" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" />
    <path d="M100 75 Q106 55 92 38 Q90 50 82 45" fill="none" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" />
    {/* Long raven hair */}
    <path d="M28 42 C24 72 22 98 28 112 L92 112 C98 98 96 72 92 42 C86 20 34 20 28 42 Z" fill="#1E1B4B" stroke="#09090B" strokeWidth="2" />
    {/* Body & Collar */}
    <path d="M36 86 L60 106 L84 86 L92 114 L28 114 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
    <path d="M36 80 L60 100 L84 80 L76 74 L60 88 L44 74 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
    <path d="M45 82 L60 90 L47 97 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.5" />
    <path d="M75 82 L60 90 L73 97 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.5" />
    <circle cx="60" cy="90" r="5.5" fill="#FACC15" stroke="#991B1B" strokeWidth="2" />
    {/* Face */}
    <path d="M37 46 C37 26 83 26 83 46 C83 66 72 76 60 76 C48 76 37 66 37 46 Z" fill="#FFE4C4" stroke="#78350F" strokeWidth="2" />
    <path d="M34 45 C38 22 82 22 86 45 C76 34 65 36 60 46 C53 36 44 35 34 45 Z" fill="#1E1B4B" stroke="#09090B" strokeWidth="2" />
    <path d="M45 36 L60 42 L75 36 L60 32 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.5" />
    <circle cx="60" cy="37" r="2.6" fill="#EF4444" />
    <ellipse cx="49" cy="54" rx="4.2" ry="5" fill="#7C3AED" />
    <circle cx="48" cy="52" r="1.7" fill="#FFFFFF" />
    <ellipse cx="71" cy="54" rx="4.2" ry="5" fill="#7C3AED" />
    <circle cx="70" cy="52" r="1.7" fill="#FFFFFF" />
    <path d="M55 65 Q60 63 65 65" fill="none" stroke="#9F1239" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const CardianSprite: React.FC<SpriteProps> = ({ className }) => (
  <svg viewBox="0 0 120 120" className={className} aria-label="Makai Tree Cardian">
    <defs>
      <radialGradient id="cardianGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#10B981" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="56" fill="url(#cardianGlow)" />
    {/* Thorny Makai wings/petals */}
    <path d="M16 48 L44 62 L24 88 Z" fill="#065F46" stroke="#34D399" strokeWidth="1.8" />
    <path d="M104 48 L76 62 L96 88 Z" fill="#065F46" stroke="#34D399" strokeWidth="1.8" />
    <path d="M36 22 L52 44 L24 38 Z" fill="#047857" stroke="#6EE7B7" strokeWidth="1.5" />
    <path d="M84 22 L68 44 L96 38 Z" fill="#047857" stroke="#6EE7B7" strokeWidth="1.5" />
    {/* Body */}
    <path d="M36 78 L60 112 L84 78 L72 68 L48 68 Z" fill="#312E81" stroke="#34D399" strokeWidth="2" />
    {/* Demon Head */}
    <path d="M40 44 C40 24 80 24 80 44 C80 62 70 72 60 72 C50 72 40 62 40 44 Z" fill="#C4B5FD" stroke="#3B0764" strokeWidth="2" />
    <path d="M40 38 L52 24 L60 36 L68 24 L80 38" fill="#065F46" stroke="#34D399" strokeWidth="1.8" />
    {/* Glowing yellow eyes */}
    <polygon points="44,48 54,51 47,55" fill="#FACC15" />
    <polygon points="76,48 66,51 73,55" fill="#FACC15" />
    <path d="M52 62 L60 59 L68 62" fill="none" stroke="#4C1D95" strokeWidth="2" />
  </svg>
);

const EsmeraudeSprite: React.FC<SpriteProps> = ({ className }) => (
  <svg viewBox="0 0 120 120" className={className} aria-label="Esmeraude">
    <defs>
      <radialGradient id="esmGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="56" fill="url(#esmGlow)" />
    {/* Voluminous green hair */}
    <path d="M20 56 C16 20 104 20 100 56 C106 80 96 102 82 108 L38 108 C24 102 14 80 20 56 Z" fill="#10B981" stroke="#064E3B" strokeWidth="2" />
    {/* Gown */}
    <path d="M36 86 L60 112 L84 86 L94 114 L26 114 Z" fill="#581C87" stroke="#C084FC" strokeWidth="2" />
    {/* Face */}
    <path d="M39 46 C39 26 81 26 81 46 C81 66 71 76 60 76 C49 76 39 66 39 46 Z" fill="#FDE68A" fillOpacity="0.88" stroke="#4C1D95" strokeWidth="2" />
    {/* Inverted Black Crescent Moon */}
    <path d="M55 34 A6 6 0 1 0 65 34 A4.5 4.5 0 1 1 55 34 Z" fill="#09090B" />
    {/* Dark Crystal Earrings */}
    <polygon points="35,58 32,68 38,68" fill="#1E1B4B" stroke="#C084FC" strokeWidth="1" />
    <polygon points="85,58 82,68 88,68" fill="#1E1B4B" stroke="#C084FC" strokeWidth="1" />
    {/* Sharp Eyes & Smirk */}
    <ellipse cx="49" cy="53" rx="4.5" ry="3.8" fill="#9333EA" />
    <ellipse cx="71" cy="53" rx="4.5" ry="3.8" fill="#9333EA" />
    <path d="M53 64 Q60 67 68 62" fill="none" stroke="#831843" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const PrinceDemandeSprite: React.FC<SpriteProps> = ({ className }) => (
  <svg viewBox="0 0 120 120" className={className} aria-label="Prince Demande">
    <defs>
      <radialGradient id="demGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#DC2626" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="56" fill="url(#demGlow)" />
    {/* Silver hair */}
    <path d="M24 52 L34 22 L52 28 L60 16 L68 28 L86 22 L96 52 L88 84 L32 84 Z" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
    {/* High-collared Royal Cape */}
    <path d="M24 72 L40 114 L80 114 L96 72 L78 82 L60 100 L42 82 Z" fill="#F8FAFC" stroke="#DC2626" strokeWidth="2.5" />
    <path d="M40 84 L60 112 L80 84 Z" fill="#1E293B" stroke="#FACC15" strokeWidth="1.5" />
    {/* Face */}
    <path d="M40 46 C40 28 80 28 80 46 C80 66 70 76 60 76 C50 76 40 66 40 46 Z" fill="#F1F5F9" stroke="#334155" strokeWidth="2" />
    {/* Inverted Black Crescent Moon */}
    <path d="M55 34 A6 6 0 1 0 65 34 A4.5 4.5 0 1 1 55 34 Z" fill="#09090B" />
    {/* Crimson Eyes */}
    <ellipse cx="49" cy="53" rx="4.5" ry="3.5" fill="#DC2626" />
    <ellipse cx="71" cy="53" rx="4.5" ry="3.5" fill="#DC2626" />
    <path d="M54 64 L66 64" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
    {/* Floating Black Crystal */}
    <polygon points="60,84 67,95 60,106 53,95" fill="#7E22CE" stroke="#F43F5E" strokeWidth="1.5" />
  </svg>
);
