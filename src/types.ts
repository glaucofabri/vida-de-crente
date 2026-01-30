export interface Choice {
  label: string;
  spirit: number;
  testimony: number;
  finances: number;
  energy: number;
  fail?: "GAME_OVER_OR_DEMOTE";
  xpBonus?: number;
}

export interface CardData {
  emoji: string;
  text: string;
  a: Choice;
  b: Choice;
  isCrisis?: boolean;
  sensitive?: boolean;
}

export interface LevelTheme {
  accent: string;
  bgGradient: string;
}

export type StatKey = 'spirit' | 'testimony' | 'finances' | 'energy';

export interface SaveSlot {
  id: string;
  createdAt: number;
  updatedAt: number;
  name: string;
  level: number;
  xp: number;
  state: GameState;
}

export interface GameState {
  spirit: number;
  testimony: number;
  finances: number;
  energy: number;
  xp: number;
  level: number;
  name: string;
  sex: 'M' | 'F';
  church: string;
  churchName: string;
  autoSave: boolean;
  isPaused: boolean;
  deck: CardData[];
  currentCard: CardData | null;
  // Tracks drawn crisis cards per level/type to prevent repeats. Key ex: "0_fin"
  crisisDecks: Record<string, CardData[]>;
}