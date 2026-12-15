import React from 'react';
import { ArrowRight, Home, Play, RotateCcw, Trophy } from 'lucide-react';
import { GameState, Guardian, Villain } from '../types/game';
import { GuardianAvatar, VillainAvatar } from './SailorSprites';

interface ResultOverlayProps {
  gameState: Extract<GameState, 'PAUSED' | 'VICTORY' | 'DEFEAT'>;
  guardian: Guardian;
  villain: Villain;
  playerScore: number;
  demonScore: number;
  maxCombo: number;
  attacksLanded: number;
  isNewRecord: boolean;
  hasNextStage: boolean;
  onResume: () => void;
  onReplay: () => void;
  onNextStage: () => void;
  onBackToMenu: () => void;
}

export const ResultOverlay: React.FC<ResultOverlayProps> = ({
  gameState,
  guardian,
  villain,
  playerScore,
  demonScore,
  maxCombo,
  attacksLanded,
  isNewRecord,
  hasNextStage,
  onResume,
  onReplay,
  onNextStage,
  onBackToMenu,
}) => {
  if (gameState === 'PAUSED') {
    return (
      <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-5 backdrop-blur-sm">
        <div className="w-full max-w-[320px] rounded-2xl border border-white/15 bg-[#161238] p-5 text-center shadow-2xl">
          <h2 className="font-display text-xl font-bold text-white">พักการต่อสู้ชั่วคราว</h2>
          <p className="mt-1 text-xs text-slate-300">
            {guardian.nameTh} ปะทะ {villain.nameTh}
          </p>

          <div className="mt-5 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onResume}
              className="font-display flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-sm font-bold text-white shadow-lg active:scale-95"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>เล่นต่อ</span>
            </button>
            <button
              type="button"
              onClick={onReplay}
              className="font-display flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 text-sm font-semibold text-white active:scale-95"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>เริ่มด่านนี้ใหม่</span>
            </button>
            <button
              type="button"
              onClick={onBackToMenu}
              className="font-display flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-transparent text-sm font-medium text-slate-300 hover:bg-white/5 active:scale-95"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>กลับหน้าเลือกตัวละคร</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isVictory = gameState === 'VICTORY';

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-5 backdrop-blur-md">
      <div className="w-full max-w-[340px] rounded-3xl border border-white/15 bg-gradient-to-b from-[#1A1444] to-[#0E0B29] p-5 text-center shadow-2xl">
        <div className="mx-auto flex w-fit items-center justify-center">
          {isVictory ? (
            <GuardianAvatar id={guardian.id} className="h-24 w-24 drop-shadow-[0_0_20px_rgba(236,72,153,0.6)]" />
          ) : (
            <VillainAvatar id={villain.id} className="h-24 w-24 drop-shadow-[0_0_20px_rgba(168,85,247,0.6)]" />
          )}
        </div>

        <h2
          className={`font-display mt-2 text-2xl font-extrabold ${
            isVictory ? 'text-amber-300' : 'text-rose-400'
          }`}
        >
          {isVictory ? 'ชนะแล้ว! ชำระล้างปีศาจสำเร็จ' : 'พลังความมืดครอบงำ!'}
        </h2>
        <p className="mt-1 text-xs text-slate-300">
          {isVictory
            ? `${guardian.nameTh} ทำแต้มเหนือกว่า ${villain.nameTh} ได้สำเร็จ!`
            : `${villain.nameTh} สะสมพลังได้มากกว่า ลองใหม่อีกครั้ง!`}
        </p>

        {isNewRecord && isVictory && (
          <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span>ทำลายสถิติใหม่ประจำด่าน!</span>
          </div>
        )}

        {/* Score Comparison */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-2xl border border-white/10 bg-slate-950/60 p-3">
          <div>
            <div className="text-[11px] text-pink-300">แต้มฝั่งเรา</div>
            <div className="font-mono-num mt-0.5 text-xl font-extrabold text-white">
              {playerScore.toLocaleString()}
            </div>
          </div>
          <div className="border-l border-white/10 pl-2">
            <div className="text-[11px] text-purple-300">แต้มปีศาจ</div>
            <div className="font-mono-num mt-0.5 text-xl font-extrabold text-purple-200">
              {demonScore.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-2.5 flex items-center justify-center gap-4 text-xs text-slate-300 font-mono-num">
          <span>ปล่อยพลัง {attacksLanded} ครั้ง</span>
          <span aria-hidden="true">·</span>
          <span>คอมโบสูงสุด x{maxCombo}</span>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2.5">
          {isVictory && hasNextStage && (
            <button
              type="button"
              onClick={onNextStage}
              className="font-display flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 text-sm font-bold text-slate-950 shadow-lg active:scale-95"
            >
              <span>ลุยด่านถัดไป</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onReplay}
            className="font-display flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-sm font-bold text-white shadow-lg active:scale-95"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>เล่นอีกครั้ง</span>
          </button>
          <button
            type="button"
            onClick={onBackToMenu}
            className="font-display flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 text-sm font-medium text-slate-200 active:scale-95"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>กลับหน้าหลัก</span>
          </button>
        </div>
      </div>
    </div>
  );
};
