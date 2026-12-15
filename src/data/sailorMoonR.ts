import { Guardian, StageHighScores, Villain } from '../types/game';

export const GUARDIANS: Guardian[] = [
  {
    id: 'moon',
    nameTh: 'เซเลอร์มูน R',
    nameEn: 'Sailor Moon R',
    titleTh: 'ตัวแทนแห่งดวงจันทร์ · ผลึกเงินมายา',
    attackName: 'Moon Tiara Action!',
    ultimateName: 'Moon Princess Halation!',
    traitTh: 'คอมโบ 3+ รับคะแนนพลังแสงจันทร์ +20%',
    primaryColor: '#EC4899',
    secondaryColor: '#FACC15',
    beamGradient: 'from-pink-400 via-rose-300 to-amber-200',
    glowColor: 'rgba(236, 72, 153, 0.75)',
  },
  {
    id: 'mercury',
    nameTh: 'เซเลอร์เมอร์คิวรี',
    nameEn: 'Sailor Mercury',
    titleTh: 'อัศวินแห่งสายน้ำและปัญญา',
    attackName: 'Shabon Spray!',
    ultimateName: 'Shine Aqua Illusion!',
    traitTh: 'กดพลาดไม่เพิ่มแต้มความมืดให้ปีศาจ',
    primaryColor: '#38BDF8',
    secondaryColor: '#BAE6FD',
    beamGradient: 'from-sky-400 via-cyan-300 to-white',
    glowColor: 'rgba(56, 189, 248, 0.75)',
  },
  {
    id: 'mars',
    nameTh: 'เซเลอร์มาร์ส',
    nameEn: 'Sailor Mars',
    titleTh: 'อัศวินแห่งเปลวเพลิงศักดิ์สิทธิ์',
    attackName: 'Fire Soul Bird!',
    ultimateName: 'Burning Mandala!',
    traitTh: 'ตัวหาร ÷3, ÷4, ÷5 ทำแต้มโบนัส +25%',
    primaryColor: '#EF4444',
    secondaryColor: '#FB923C',
    beamGradient: 'from-red-500 via-orange-400 to-amber-200',
    glowColor: 'rgba(239, 68, 68, 0.75)',
  },
];

export const VILLAINS: Villain[] = [
  {
    id: 'cardian',
    stageNumber: 1,
    nameTh: 'คาร์เดียน ต้นไม้มาร',
    nameEn: 'Makai Tree Cardian',
    arcLabel: 'ด่าน 1 · ภาคต้นไม้มาร',
    quoteTh: 'พลังชีวิตของเจ้าจงกลายเป็นอาหารให้ต้นไม้มาร!',
    durationSec: 60,
    divisors: [2, 3],
    divisorIntervalSec: 20,
    demonPointsPerSec: 38,
    darkAccent: '#10B981',
    auraColor: 'rgba(16, 185, 129, 0.5)',
  },
  {
    id: 'esmeraude',
    stageNumber: 2,
    nameTh: 'เอสเมอราวด์',
    nameEn: 'Esmeraude of Black Moon',
    arcLabel: 'ด่าน 2 · กลุ่มแบล็กมูน',
    quoteTh: 'โฮะๆ! ผลึกดำจะกลืนกินแสงจันทร์ให้สิ้นซาก!',
    durationSec: 60,
    divisors: [2, 3, 4],
    divisorIntervalSec: 15,
    demonPointsPerSec: 52,
    darkAccent: '#A855F7',
    auraColor: 'rgba(168, 85, 247, 0.55)',
  },
  {
    id: 'demande',
    stageNumber: 3,
    nameTh: 'เจ้าชายดีมานด์',
    nameEn: 'Prince Demande',
    arcLabel: 'ด่านบอส · ราชาจันทราสีดำ',
    quoteTh: 'เนตรปีศาจแบล็กมูนจะพิชิตคริสตัลโตเกียว!',
    durationSec: 75,
    divisors: [2, 3, 4, 5],
    divisorIntervalSec: 15,
    demonPointsPerSec: 68,
    darkAccent: '#DC2626',
    auraColor: 'rgba(220, 38, 38, 0.55)',
  },
];

const HIGH_SCORE_STORAGE_KEY = 'sailor_moon_r_high_scores_v1';

export function loadHighScores(): StageHighScores {
  try {
    const raw = localStorage.getItem(HIGH_SCORE_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as StageHighScores;
  } catch {
    return {};
  }
}

export function saveHighScore(villainId: string, score: number): StageHighScores {
  const current = loadHighScores();
  const prev = current[villainId] ?? 0;
  if (score > prev) {
    const updated = { ...current, [villainId]: score };
    try {
      localStorage.setItem(HIGH_SCORE_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    return updated;
  }
  return current;
}
