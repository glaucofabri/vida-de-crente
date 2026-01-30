import { GameState, Choice } from '../types';

export function applyChoiceEffects(current: GameState, choice: Choice): Partial<GameState> {
  return {
    spirit: Math.max(0, Math.min(100, current.spirit + choice.spirit)),
    testimony: Math.max(0, Math.min(100, current.testimony + choice.testimony)),
    finances: Math.max(0, Math.min(100, current.finances + choice.finances)),
    energy: Math.max(0, Math.min(100, current.energy + choice.energy)),
  };
}