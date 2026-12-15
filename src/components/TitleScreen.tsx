import React from 'react';
import { Crown, Flame, Play, Shield, Trophy } from 'lucide-react';
import { GUARDIANS, VILLAINS } from '../data/sailorMoonR';
import { GuardianId, StageHighScores, VillainId } from '../types/game';
import { GuardianAvatar, VillainAvatar } from './SailorSprites';

interface TitleScreenProps {
  selectedGuardian: GuardianId;
  selectedVillain: VillainId;
  highScores: StageHighScores;
  onSelectGuardian: (id: GuardianId) => void;
  onSelectVillain: (id: VillainId) => void;
  onStartBattle: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  selectedGuardian,
  selectedVillain,
  highScores,
  onSelectGuardian,
  onSelectVillain,
  onStartBattle,
}) => {
  const activeGuardian = GUARDIANS.find((g) => g.id === selectedGuardian) ?? GUARDIANS[0];
  const activeVillain = VILLAINS.find((v) => v.id === selectedVillain) ?? VILLAINS[0];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-y-auto bg-gradient-to-b from-[#0E0B2B] via-[#15103C] to-[#0A081E] px-4 py-4 text-slate-50">
      {/* Subtle Moonlit Starfield */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-12 right-[-20px] h-40 w-40 rounded-full bg-amber-300/10 blur-2xl" />
        <svg className="absolute top-3 right-4 h-16 w-16 opacity-35" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M36 8 A22 22 0 1 0 54 42 A17 17 0 1 1 36 8 Z" fill="#FDE047" />
        </svg>
      </div>

      {/* Header */}
      <header className="relative z-10 text-center pt-1">
        <p className="text-xs font-medium tracking-wide text-pink-300">
          ศึกพลังแสงจันทร์ · ภาค R
        </p>
        <h1 className="font-display mt-0.5 text-2xl font-extrabold tracking-tight text-white [text-wrap:balance]">
          เซเลอร์มูน R ปล่อยพลังตัวเลข
        </h1>
      </header>

      {/* Section 1: Guardian Picker */}
      <section className="relative z-10 mt-2">
        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-300">
          <span className="font-semibold text-amber-200">เลือกอัศวินเซเลอร์</span>
          <span className="text-slate-400">{activeGuardian.attackName}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {GUARDIANS.map((guardian) => {
            const isSelected = guardian.id === selectedGuardian;
            return (
              <button
                key={guardian.id}
                type="button"
                onClick={() => onSelectGuardian(guardian.id)}
                className={`flex min-h-[44px] flex-col items-center rounded-xl border p-2 text-center transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                  isSelected
                    ? 'border-pink-400 bg-pink-500/20 shadow-[0_0_18px_rgba(236,72,153,0.3)]'
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                <GuardianAvatar id={guardian.id} className="h-14 w-14" />
                <span className="font-display mt-1 text-xs font-bold leading-tight text-white">
                  {guardian.nameTh}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-1.5 text-center text-[11px] text-pink-200/90">
          ความสามารถ: {activeGuardian.traitTh}
        </p>
      </section>

      {/* Section 2: Villain Stage Picker */}
      <section className="relative z-10 mt-2">
        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-300">
          <span className="font-semibold text-purple-200">เลือกศัตรูภาค R</span>
          <span className="font-mono-num text-slate-400">
            สถิติสูงสุด: {(highScores[activeVillain.id] ?? 0).toLocaleString()}
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          {VILLAINS.map((villain) => {
            const isSelected = villain.id === selectedVillain;
            const best = highScores[villain.id] ?? 0;
            return (
              <button
                key={villain.id}
                type="button"
                onClick={() => onSelectVillain(villain.id)}
                className={`flex min-h-[54px] items-center justify-between rounded-xl border px-3 py-2 text-left transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                  isSelected
                    ? 'border-amber-300 bg-indigo-900/70 shadow-[0_0_16px_rgba(250,204,21,0.22)]'
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <VillainAvatar id={villain.id} className="h-11 w-11 shrink-0" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-display text-sm font-bold text-white">
                        {villain.nameTh}
                      </span>
                      {villain.stageNumber === 3 && (
                        <Crown className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-300">
                      {villain.arcLabel} · {villain.durationSec} วิ · หาร{' '}
                      {villain.divisors.map((d) => `÷${d}`).join(' ')}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0 pl-2">
                  {best > 0 ? (
                    <div className="flex items-center justify-end gap-1 text-xs font-semibold text-amber-300 font-mono-num">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{best.toLocaleString()}</span>
                    </div>
                  ) : (
                    <span className="text-[11px] text-slate-400">ท้าดวล</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Rule Card + Primary Start CTA */}
      <footer className="relative z-10 mt-2 space-y-2.5 pb-1">
        <div className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-xs leading-relaxed text-slate-200">
          <div className="flex items-center gap-1.5 font-semibold text-amber-300">
            <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>กติกาการปล่อยพลัง</span>
          </div>
          <p className="mt-0.5 text-[11px] text-slate-300">
            จิ้ม <strong className="text-white">ตัวเลขที่เหมือนกัน 2 ช่อง</strong> ที่บวกกันแล้ว
            <strong className="text-pink-300"> หารลงตัวไม่มีเศษ</strong> แข่งทำแต้มให้มากกว่าปีศาจก่อนหมดเวลา!
          </p>
        </div>

        <button
          type="button"
          onClick={onStartBattle}
          className="font-display flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 text-base font-bold text-white shadow-[0_6px_24px_rgba(236,72,153,0.45)] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <Play className="h-5 w-5 fill-current" aria-hidden="true" />
          <span>เริ่มต่อสู้!</span>
          <Flame className="h-4 w-4" aria-hidden="true" />
        </button>
      </footer>
    </div>
  );
};
