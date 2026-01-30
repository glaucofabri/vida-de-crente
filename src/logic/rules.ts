import { Choice } from '../types';
import { XP_PER_CARD, MIN_XP_GAIN } from '../constants';

export function calculateXpGain(level: number, choice: Choice, isCrisis: boolean): number {
  // Crisis cards typically do not grant XP, representing a stall in progress
  if (isCrisis) return 0;

  const baseXp = XP_PER_CARD[level] || 1;
  const bonusXp = choice.xpBonus || 0;

  // Ensure minimum XP gain is met, summing base + bonus
  return Math.max(MIN_XP_GAIN, baseXp + bonusXp);
}