import { GameState } from '../types';

export function checkGameOver(state: GameState): boolean {
  return (
    state.spirit <= 0 || 
    state.testimony <= 0 || 
    state.finances <= 0 || 
    state.energy <= 0
  );
}

export function checkPromotion(xp: number): boolean {
  return xp >= 100;
}