import React from 'react';
import { BeamEffect, Guardian, Villain } from '../types/game';
import { GuardianAvatar, VillainAvatar } from './SailorSprites';

interface BattleStageProps {
  guardian: Guardian;
  villain: Villain;
  currentDivisor: number;
  isAttacking: boolean;
  isEnemyHit: boolean;
  beams: BeamEffect[];
  playerScore: number;
  demonScore: number;
}

export const BattleStage: React.FC<BattleStageProps> = ({
  guardian,
  villain,
  currentDivisor,
  isAttacking,
  isEnemyHit,
  beams,
  playerScore,
  demonScore,
}) => {
  const playerLeading = playerScore >= demonScore;

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#090820] via-[#17123E] to-[#23164B] select-none">
      {/* Starry Night & Crescent Moon Sky */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 360 220"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="stageMoonHalo" cx="50%" cy="32%" r="45%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="220" fill="url(#stageMoonHalo)" />
        {/* Crescent Moon */}
        <path d="M188 22 A28 28 0 1 0 212 66 A22 22 0 1 1 188 22 Z" fill="#FEF08A" opacity="0.88" />
        {/* Twinkling Stars */}
        <circle cx="38" cy="34" r="1.5" fill="#FFF" opacity="0.7" />
        <circle cx="96" cy="24" r="1.8" fill="#FDE047" opacity="0.8" />
        <circle cx="145" cy="48" r="1.2" fill="#FFF" opacity="0.6" />
        <circle cx="270" cy="28" r="1.6" fill="#F9A8D4" opacity="0.85" />
        <circle cx="322" cy="52" r="1.4" fill="#FFF" opacity="0.7" />
        <circle cx="62" cy="86" r="1.2" fill="#BAE6FD" opacity="0.6" />
        <circle cx="305" cy="96" r="1.5" fill="#FFF" opacity="0.65" />
        {/* Crystal Tokyo Spire Silhouette */}
        <path
          d="M0 220 L0 185 L28 185 L34 168 L42 185 L72 185 L84 150 L96 185 L138 185 L154 134 L168 112 L182 134 L196 185 L240 185 L254 156 L268 185 L312 185 L322 165 L334 185 L360 185 L360 220 Z"
          fill="#0B0921"
          opacity="0.72"
        />
      </svg>

      {/* Active Divisor Target Badge (Center-Top Focal Point) */}
      <div className="absolute top-2.5 left-3 z-20 flex flex-col items-start">
        <div className="rounded-xl border border-amber-300/60 bg-slate-950/85 px-3 py-1.5 shadow-[0_0_20px_rgba(250,204,21,0.28)] backdrop-blur-sm">
          <div className="text-[10px] font-medium text-amber-200/90">
            เกราะผลึกปีศาจ (หารลงตัว)
          </div>
          <div className="font-mono-num flex items-baseline gap-1.5">
            <span className="text-xl font-extrabold text-amber-300">÷ {currentDivisor}</span>
            <span className="text-[11px] font-normal text-slate-300">ไม่มีเศษ</span>
          </div>
        </div>
        <span className="mt-1 text-[10px] font-medium text-slate-300/90">
          {playerLeading ? 'พลังแสงจันทร์นำอยู่!' : 'รีบปล่อยพลัง! ปีศาจกำลังนำ'}
        </span>
      </div>

      {/* Villain Fighter (Top-Right) */}
      <div
        className={`absolute top-2.5 right-3 z-10 flex flex-col items-center ${
          isEnemyHit ? 'animate-enemy-hit' : 'animate-enemy-charge'
        }`}
      >
        <div
          className="relative rounded-full p-1"
          style={{ boxShadow: `0 0 28px ${villain.auraColor}` }}
        >
          <VillainAvatar id={villain.id} className="h-[88px] w-[88px] drop-shadow-lg" />
        </div>
        <span className="font-display -mt-1 rounded-md bg-slate-950/80 px-2 py-0.5 text-[11px] font-bold text-purple-200 border border-purple-400/30">
          {villain.nameTh}
        </span>
      </div>

      {/* Sailor Guardian Fighter (Bottom-Left) */}
      <div
        className={`absolute bottom-2 left-3 z-10 flex flex-col items-center ${
          isAttacking ? 'animate-hero-lunge' : ''
        }`}
      >
        <div
          className="relative rounded-full p-1"
          style={{ boxShadow: `0 0 26px ${guardian.glowColor}` }}
        >
          <GuardianAvatar id={guardian.id} className="h-[92px] w-[92px] drop-shadow-xl" />
        </div>
        <span className="font-display -mt-1 rounded-md bg-slate-950/80 px-2 py-0.5 text-[11px] font-bold text-pink-200 border border-pink-400/30">
          {guardian.nameTh}
        </span>
      </div>

      {/* Diagonal Power Beams & Impact Bursts */}
      <div className="pointer-events-none absolute inset-0 z-30">
        {beams.map((beam) => (
          <React.Fragment key={beam.id}>
            {/* Diagonal Energy Beam from Bottom-Left Guardian to Top-Right Villain */}
            <div
              className={`animate-beam-shoot absolute left-[18%] bottom-[26%] h-3 w-[68%] origin-left -rotate-[22deg] rounded-full bg-gradient-to-r ${beam.color}`}
              style={{
                boxShadow: `0 0 20px ${beam.glow}, 0 0 40px ${beam.glow}`,
                height: beam.isUltimate ? '20px' : '11px',
              }}
            />
            {/* Impact Star Burst on Villain */}
            <svg
              viewBox="0 0 80 80"
              className="animate-burst-pop absolute right-[10%] top-[24%] h-20 w-20"
              aria-hidden="true"
            >
              <polygon
                points="40,4 48,28 74,24 54,42 70,66 44,54 32,76 30,50 6,48 28,34 16,12 36,26"
                fill={beam.isUltimate ? '#FDE047' : '#F472B6'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </svg>
            {/* Floating Damage Number */}
            <div className="animate-damage-float absolute right-[16%] top-[14%] text-center">
              <div className="font-mono-num text-xl font-extrabold text-amber-300 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
                +{beam.damage}
              </div>
              <div className="font-display whitespace-nowrap text-[11px] font-bold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
                {beam.label}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
