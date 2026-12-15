import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pause, RefreshCw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { BattleStage } from './components/BattleStage';
import { ResultOverlay } from './components/ResultOverlay';
import { TitleScreen } from './components/TitleScreen';
import { GUARDIANS, VILLAINS, loadHighScores, saveHighScore } from './data/sailorMoonR';
import {
  BeamEffect,
  EquationFeedback,
  GameState,
  GuardianId,
  NumberTile,
  StageHighScores,
  VillainId,
} from './types/game';
import { checkPair, ensurePlayableBoard, generateBoard, replaceMatchedPair, shuffleBoard } from './utils/puzzleEngine';
import { soundEngine } from './utils/sound';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [selectedGuardianId, setSelectedGuardianId] = useState<GuardianId>('moon');
  const [selectedVillainId, setSelectedVillainId] = useState<VillainId>('cardian');
  const [highScores, setHighScores] = useState<StageHighScores>(() => loadHighScores());
  const [isMuted, setIsMuted] = useState(false);

  const guardian = useMemo(
    () => GUARDIANS.find((g) => g.id === selectedGuardianId) ?? GUARDIANS[0],
    [selectedGuardianId]
  );
  const villain = useMemo(
    () => VILLAINS.find((v) => v.id === selectedVillainId) ?? VILLAINS[0],
    [selectedVillainId]
  );

  // Active Match State
  const [tiles, setTiles] = useState<NumberTile[]>(() => generateBoard(2));
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [shakeIndices, setShakeIndices] = useState<[number, number] | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [playerScore, setPlayerScore] = useState<number>(0);
  const [demonScore, setDemonScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [attacksLanded, setAttacksLanded] = useState<number>(0);
  const [crystalCharge, setCrystalCharge] = useState<number>(0);
  const [currentDivisor, setCurrentDivisor] = useState<number>(2);
  const [isNewRecord, setIsNewRecord] = useState<boolean>(false);
  const [shuffleCooldown, setShuffleCooldown] = useState<number>(0);

  // Visual FX State
  const [isAttacking, setIsAttacking] = useState(false);
  const [isEnemyHit, setIsEnemyHit] = useState(false);
  const [beams, setBeams] = useState<BeamEffect[]>([]);
  const [feedback, setFeedback] = useState<EquationFeedback>({
    type: 'idle',
    divisor: 2,
    message: 'จิ้มเลขเหมือนกัน 2 ช่องที่บวกกันหารลงตัว',
  });

  // Refs for clean end-of-round score reads & timeout cleanup
  const playerScoreRef = useRef(0);
  const demonScoreRef = useRef(0);
  const timeLeftRef = useRef(60);
  const divisorRef = useRef(2);
  const lastTickSecondRef = useRef<number>(60);
  const activeTimeoutsRef = useRef<number[]>([]);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      activeTimeoutsRef.current = activeTimeoutsRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    activeTimeoutsRef.current.push(id);
    return id;
  }, []);

  const clearAllTimeouts = useCallback(() => {
    activeTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
    activeTimeoutsRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearAllTimeouts();
  }, [clearAllTimeouts]);

  useEffect(() => {
    playerScoreRef.current = playerScore;
  }, [playerScore]);

  useEffect(() => {
    demonScoreRef.current = demonScore;
  }, [demonScore]);

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundEngine.setMuted(next);
  };

  const spawnBeam = useCallback(
    (damage: number, label: string, isUltimate = false) => {
      const beamId = `beam-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setBeams((prev) => [
        ...prev,
        {
          id: beamId,
          color: guardian.beamGradient,
          glow: guardian.glowColor,
          damage,
          isUltimate,
          label,
        },
      ]);
      setIsAttacking(true);
      setIsEnemyHit(true);

      scheduleTimeout(() => setIsAttacking(false), 260);
      scheduleTimeout(() => setIsEnemyHit(false), 300);
      scheduleTimeout(() => {
        setBeams((prev) => prev.filter((b) => b.id !== beamId));
      }, 760);
    },
    [guardian, scheduleTimeout]
  );

  const startBattleForVillain = useCallback(
    (targetVillainId: VillainId) => {
      clearAllTimeouts();
      const targetVillain = VILLAINS.find((v) => v.id === targetVillainId) ?? VILLAINS[0];
      const initialDivisor = targetVillain.divisors[0];

      setSelectedVillainId(targetVillainId);
      setTiles(generateBoard(initialDivisor));
      setSelectedIndex(null);
      setShakeIndices(null);
      setTimeLeft(targetVillain.durationSec);
      timeLeftRef.current = targetVillain.durationSec;
      lastTickSecondRef.current = targetVillain.durationSec;
      setPlayerScore(0);
      setDemonScore(0);
      playerScoreRef.current = 0;
      demonScoreRef.current = 0;
      setCombo(0);
      setMaxCombo(0);
      setAttacksLanded(0);
      setCrystalCharge(0);
      setCurrentDivisor(initialDivisor);
      divisorRef.current = initialDivisor;
      setIsNewRecord(false);
      setShuffleCooldown(0);
      setBeams([]);
      setIsAttacking(false);
      setIsEnemyHit(false);
      setFeedback({
        type: 'idle',
        divisor: initialDivisor,
        message: `จิ้มเลขเหมือนกัน 2 ช่องที่บวกกันหาร ÷${initialDivisor} ลงตัว`,
      });
      setGameState('PLAYING');
    },
    [clearAllTimeouts]
  );

  // Main Countdown & Demon Charge Loop (100ms precision)
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const interval = window.setInterval(() => {
      const next = Math.max(0, Number((timeLeftRef.current - 0.1).toFixed(1)));
      timeLeftRef.current = next;
      setTimeLeft(next);

      const wholeSec = Math.ceil(next);
      if (wholeSec <= 10 && wholeSec > 0 && wholeSec !== lastTickSecondRef.current) {
        lastTickSecondRef.current = wholeSec;
        soundEngine.playTick();
      }

      // Dynamic Divisor Rotation based on elapsed seconds
      const elapsed = villain.durationSec - next;
      const divisorIdx = Math.min(
        villain.divisors.length - 1,
        Math.floor(elapsed / villain.divisorIntervalSec)
      );
      const scheduledDivisor = villain.divisors[divisorIdx];

      if (divisorRef.current !== scheduledDivisor) {
        divisorRef.current = scheduledDivisor;
        setCurrentDivisor(scheduledDivisor);
        setTiles((currTiles) => ensurePlayableBoard(currTiles, scheduledDivisor));
        setSelectedIndex(null);
        setFeedback({
          type: 'idle',
          divisor: scheduledDivisor,
          message: `ปีศาจเปลี่ยนเกราะ! หารด้วย ÷${scheduledDivisor} ลงตัว`,
        });
      }

      if (next <= 0) {
        const finalPlayer = playerScoreRef.current;
        const finalDemon = demonScoreRef.current;
        if (finalPlayer > finalDemon) {
          soundEngine.playVictory();
          const prevBest = highScores[villain.id] ?? 0;
          if (finalPlayer > prevBest) {
            setIsNewRecord(true);
            setHighScores(saveHighScore(villain.id, finalPlayer));
          }
          setGameState('VICTORY');
        } else {
          soundEngine.playDefeat();
          setGameState('DEFEAT');
        }
        return;
      }

      // Demon steady dark energy charge
      setDemonScore((prev) => Math.round(prev + villain.demonPointsPerSec * 0.1));

      // Decrement shuffle cooldown
      setShuffleCooldown((prev) => (prev > 0 ? Math.max(0, Number((prev - 0.1).toFixed(1))) : 0));
    }, 100);

    return () => window.clearInterval(interval);
  }, [gameState, villain, highScores]);

  const handleTileTap = (index: number) => {
    if (gameState !== 'PLAYING' || shakeIndices !== null) return;

    const tappedTile = tiles[index];
    if (!tappedTile) return;

    // Deselect if tapping the already-selected tile
    if (selectedIndex === index) {
      setSelectedIndex(null);
      setFeedback({
        type: 'idle',
        divisor: currentDivisor,
        message: `เลือก 2 ช่องที่เหมือนกันและหาร ÷${currentDivisor} ลงตัว`,
      });
      return;
    }

    // First tile selection
    if (selectedIndex === null) {
      soundEngine.playSelect();
      setSelectedIndex(index);
      setFeedback({
        type: 'pending',
        firstValue: tappedTile.value,
        divisor: currentDivisor,
        message: `${tappedTile.value} + ? ÷ ${currentDivisor} (เลือกเลข ${tappedTile.value} อีกช่อง)`,
      });
      return;
    }

    // Second tile selection -> Check identical + divisible!
    const firstTile = tiles[selectedIndex];
    const result = checkPair(firstTile.value, tappedTile.value, currentDivisor);

    if (result.valid && result.quotient !== undefined) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setAttacksLanded((a) => a + 1);

      let points = (result.sum * 15 + currentDivisor * 20 + Math.min(nextCombo, 8) * 25);
      if (guardian.id === 'moon' && nextCombo >= 3) {
        points = Math.round(points * 1.2);
      } else if (guardian.id === 'mars' && currentDivisor >= 3) {
        points = Math.round(points * 1.25);
      }

      setPlayerScore((prev) => prev + points);
      setCrystalCharge((prev) => Math.min(100, prev + 20));
      setSelectedIndex(null);

      soundEngine.playAttack(nextCombo, false);
      spawnBeam(points, nextCombo >= 3 ? `${guardian.attackName} x${nextCombo}` : guardian.attackName, false);

      setFeedback({
        type: 'success',
        firstValue: firstTile.value,
        secondValue: tappedTile.value,
        divisor: currentDivisor,
        message: `${firstTile.value} + ${tappedTile.value} = ${result.sum} ÷ ${currentDivisor} = ${result.quotient} ลงตัว!`,
      });

      setTiles((prev) => replaceMatchedPair(prev, selectedIndex, index, currentDivisor));
    } else {
      // Invalid match feedback
      soundEngine.playError();
      const firstIdx = selectedIndex;
      setSelectedIndex(null);
      setCombo(0);
      setShakeIndices([firstIdx, index]);

      if (guardian.id !== 'mercury') {
        setDemonScore((prev) => prev + 35);
      }

      const errMsg =
        result.reason === 'not-identical'
          ? `${firstTile.value} กับ ${tappedTile.value} ตัวเลขไม่เหมือนกัน!`
          : `${firstTile.value} + ${tappedTile.value} = ${result.sum} ÷ ${currentDivisor} เหลือเศษ ${result.remainder}!`;

      setFeedback({
        type: 'error',
        firstValue: firstTile.value,
        secondValue: tappedTile.value,
        divisor: currentDivisor,
        message: errMsg,
      });

      scheduleTimeout(() => {
        setShakeIndices(null);
      }, 290);
    }
  };

  const handleUltimateBurst = () => {
    if (gameState !== 'PLAYING' || crystalCharge < 100) return;

    const bonusDamage = 480 + combo * 30;
    setCrystalCharge(0);
    setPlayerScore((prev) => prev + bonusDamage);
    setAttacksLanded((a) => a + 1);

    soundEngine.playAttack(combo + 3, true);
    spawnBeam(bonusDamage, guardian.ultimateName, true);
    setTiles((prev) => shuffleBoard(prev, currentDivisor));
    setSelectedIndex(null);
    setFeedback({
      type: 'success',
      divisor: currentDivisor,
      message: `${guardian.ultimateName} ปล่อยพลังแสงจันทร์เต็มพิกัด!`,
    });
  };

  const handleShuffle = () => {
    if (gameState !== 'PLAYING' || shuffleCooldown > 0) return;
    soundEngine.playSelect();
    setSelectedIndex(null);
    setTiles((prev) => shuffleBoard(prev, currentDivisor));
    setShuffleCooldown(3);
    setFeedback({
      type: 'idle',
      divisor: currentDivisor,
      message: `สลับกระดานแล้ว! หาคู่เหมือนกันที่หาร ÷${currentDivisor} ลงตัว`,
    });
  };

  const handleNextStage = () => {
    const idx = VILLAINS.findIndex((v) => v.id === selectedVillainId);
    const nextVillain = VILLAINS[idx + 1];
    if (nextVillain) {
      startBattleForVillain(nextVillain.id);
    }
  };

  // Tug-of-war power ratio bar
  const totalPool = Math.max(1, playerScore + demonScore);
  const playerRatioPct =
    playerScore === 0 && demonScore === 0
      ? 50
      : Math.min(92, Math.max(8, Math.round((playerScore / totalPool) * 100)));

  const currentVillainIndex = VILLAINS.findIndex((v) => v.id === selectedVillainId);
  const hasNextStage = currentVillainIndex >= 0 && currentVillainIndex < VILLAINS.length - 1;

  return (
    <main className="relative flex min-h-[100dvh] w-full items-center justify-center bg-[#060514] sm:p-4">
      {/* Subtle Desktop Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 hidden sm:block overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[120px]" />
      </div>

      {/* 9:16 Mobile Game Frame */}
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0D0A26] sm:aspect-[9/16] sm:h-[94dvh] sm:max-h-[860px] sm:w-auto sm:rounded-[28px] sm:border sm:border-white/15 sm:shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        {gameState === 'TITLE_MENU' ? (
          <TitleScreen
            selectedGuardian={selectedGuardianId}
            selectedVillain={selectedVillainId}
            highScores={highScores}
            onSelectGuardian={setSelectedGuardianId}
            onSelectVillain={setSelectedVillainId}
            onStartBattle={() => startBattleForVillain(selectedVillainId)}
          />
        ) : (
          <>
            {/* 1. Compact Top Battle HUD */}
            <header className="z-20 flex shrink-0 flex-col gap-1.5 border-b border-white/10 bg-[#0B0820]/95 px-3 py-2">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setGameState('PAUSED')}
                  aria-label="พักเกม"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 active:scale-95"
                >
                  <Pause className="h-4 w-4" />
                </button>

                {/* Countdown Timer */}
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-medium text-slate-400">เวลาที่เหลือ</span>
                  <span
                    className={`font-mono-num text-xl font-extrabold leading-none ${
                      timeLeft <= 10 ? 'text-rose-400' : 'text-amber-300'
                    }`}
                  >
                    {timeLeft.toFixed(1)}s
                  </span>
                </div>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'เปิดเสียง' : 'ปิดเสียง'}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 active:scale-95"
                >
                  {isMuted ? <VolumeX className="h-4 w-4 text-slate-400" /> : <Volume2 className="h-4 w-4 text-pink-300" />}
                </button>
              </div>

              {/* Score Tug-of-War Meter */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="font-mono-num text-pink-300">
                    เรา {playerScore.toLocaleString()}
                  </span>
                  <span className="text-[11px] font-medium text-slate-300">
                    {combo >= 2 ? `คอมโบ x${combo}` : 'แข่งสะสมแต้ม'}
                  </span>
                  <span className="font-mono-num text-purple-300">
                    {demonScore.toLocaleString()} ปีศาจ
                  </span>
                </div>
                <div className="relative flex h-2.5 w-full overflow-hidden rounded-full bg-purple-950/90 border border-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-amber-300 transition-[width] duration-200 ease-out"
                    style={{ width: `${playerRatioPct}%` }}
                  />
                  <div className="h-full flex-1 bg-gradient-to-r from-purple-600 to-indigo-900" />
                </div>
              </div>
            </header>

            {/* 2. Sailor Moon R Battle Stage (~34%) */}
            <section className="relative h-[33%] min-h-[190px] w-full shrink-0 border-b border-white/10">
              <BattleStage
                guardian={guardian}
                villain={villain}
                currentDivisor={currentDivisor}
                isAttacking={isAttacking}
                isEnemyHit={isEnemyHit}
                beams={beams}
                playerScore={playerScore}
                demonScore={demonScore}
              />
            </section>

            {/* 3. Live Equation Feedback + Crystal Ultimate & Shuffle Strip */}
            <section className="shrink-0 bg-[#120E30] px-3 py-2 border-b border-white/10">
              <div
                className={`flex min-h-[34px] items-center justify-center rounded-xl border px-2.5 py-1 text-center text-xs font-semibold transition-colors ${
                  feedback.type === 'success'
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                    : feedback.type === 'error'
                      ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                      : feedback.type === 'pending'
                        ? 'border-amber-300/60 bg-amber-500/15 text-amber-200'
                        : 'border-white/10 bg-white/5 text-slate-200'
                }`}
              >
                <span className="font-mono-num truncate">{feedback.message}</span>
              </div>

              <div className="mt-2 flex items-center gap-2">
                {/* Ultimate Crystal Burst Button */}
                <button
                  type="button"
                  onClick={handleUltimateBurst}
                  disabled={crystalCharge < 100}
                  className={`font-display flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-all active:scale-95 ${
                    crystalCharge >= 100
                      ? 'border-amber-200 bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 text-white shadow-[0_0_20px_rgba(244,114,182,0.6)]'
                      : 'border-white/10 bg-white/5 text-slate-300'
                  }`}
                >
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {crystalCharge >= 100
                      ? `กดปล่อยท่าไม้ตาย! (${guardian.ultimateName})`
                      : `เกจผลึกเงิน ${crystalCharge}%`}
                  </span>
                </button>

                {/* Shuffle Board Button */}
                <button
                  type="button"
                  onClick={handleShuffle}
                  disabled={shuffleCooldown > 0}
                  className="font-display flex h-11 min-w-[84px] items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-semibold text-slate-100 active:scale-95 disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="font-mono-num">
                    {shuffleCooldown > 0 ? `${Math.ceil(shuffleCooldown)}s` : 'สลับ'}
                  </span>
                </button>
              </div>
            </section>

            {/* 4. 4x4 Number Grid (Thumb Zone) */}
            <section
              aria-label="กระดานตัวเลขพลังแสงจันทร์"
              className="flex-1 bg-gradient-to-b from-[#0E0B26] to-[#080618] p-3 pb-4 flex items-center justify-center"
            >
              <div className="grid h-full w-full max-h-[340px] grid-cols-4 grid-rows-4 gap-2.5">
                {tiles.map((tile, index) => {
                  const isSelected = selectedIndex === index;
                  const isShaking =
                    shakeIndices !== null &&
                    (shakeIndices[0] === index || shakeIndices[1] === index);

                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => handleTileTap(index)}
                      className={`font-mono-num relative flex min-h-[48px] items-center justify-center rounded-2xl border-2 text-2xl font-extrabold transition-transform duration-100 select-none active:scale-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                        isShaking
                          ? 'animate-tile-shake border-rose-400 bg-rose-500/30 text-rose-100'
                          : isSelected
                            ? 'scale-[1.04] border-amber-300 bg-gradient-to-b from-pink-500 to-rose-600 text-white shadow-[0_0_20px_rgba(244,114,182,0.65)]'
                            : `${tile.isNew ? 'animate-tile-enter' : ''} border-indigo-400/25 bg-gradient-to-b from-[#231C54] to-[#17123A] text-slate-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] hover:border-pink-400/50`
                      }`}
                    >
                      <span>{tile.value}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Pause / Victory / Defeat Overlay */}
            {(gameState === 'PAUSED' || gameState === 'VICTORY' || gameState === 'DEFEAT') && (
              <ResultOverlay
                gameState={gameState}
                guardian={guardian}
                villain={villain}
                playerScore={playerScore}
                demonScore={demonScore}
                maxCombo={maxCombo}
                attacksLanded={attacksLanded}
                isNewRecord={isNewRecord}
                hasNextStage={hasNextStage}
                onResume={() => setGameState('PLAYING')}
                onReplay={() => startBattleForVillain(selectedVillainId)}
                onNextStage={handleNextStage}
                onBackToMenu={() => setGameState('TITLE_MENU')}
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}
