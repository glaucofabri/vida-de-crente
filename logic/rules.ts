
import { GameState, Choice } from '../types';
import { XP_PER_CARD, MIN_XP_GAIN } from '../constants';

export function calculateXpGain(level: number, choice: Choice, isCrisis: boolean): number {
  if (isCrisis) return 0;
  return Math.max(MIN_XP_GAIN, XP_PER_CARD[level] || 1);
}
