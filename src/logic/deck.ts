import { GameState, CardData } from '../types';
import { CARDS, CRISIS_CARDS_BY_LEVEL, CRISIS_TRIGGER_THRESHOLD } from '../constants';

function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

const filterSensitive = (cards: CardData[], allow: boolean) => {
  if (allow) return cards;
  return cards.filter(c => !c.sensitive);
};

/**
 * Helper to fetch and shuffle cards for a specific level.
 * Falls back to lvl0 if the level key is missing to prevent crashes.
 */
export function getCardsForLevel(level: number, allowSensitive: boolean = true): CardData[] {
  const key = `lvl${level}`;
  let levelCards = CARDS[key];

  if (!levelCards || levelCards.length === 0) {
    console.warn(`Deck for ${key} is empty or missing. Falling back to lvl0.`);
    levelCards = CARDS['lvl0'] || [];
  }

  const filtered = filterSensitive(levelCards, allowSensitive);
  
  // Safety check: if filtering removes all cards, revert to avoid empty deck crash (or handle gracefully)
  if (filtered.length === 0 && levelCards.length > 0) {
      console.warn("Sensitive filter removed all cards. Returning original set to avoid crash.");
      return shuffleArray([...levelCards]);
  }

  // Return a new shuffled copy
  return shuffleArray([...filtered]);
}

/**
 * Helper to get the next crisis card based on level and type using a shuffle bag.
 */
function getCrisisCard(state: GameState, type: 'fin' | 'spi' | 'ene' | 'tes', allowSensitive: boolean): { card: CardData, newCrisisDecks: Record<string, CardData[]> } {
  const deckKey = `${state.level}_${type}`;
  let currentDeck = state.crisisDecks[deckKey];

  // Refill if empty
  if (!currentDeck || currentDeck.length === 0) {
    const levelCrises = CRISIS_CARDS_BY_LEVEL[state.level];
    if (levelCrises && levelCrises[type] && levelCrises[type].length > 0) {
      const filtered = filterSensitive(levelCrises[type], allowSensitive);
      currentDeck = shuffleArray(filtered);
    } else {
      console.error(`Missing crisis cards for level ${state.level} type ${type}.`);
      // Fallback safe card to prevent crash
      const dummy: CardData = { emoji: "⚠️", text: "Erro de dados.", a: { label: "Ok", spirit:0, testimony:0, finances:0, energy:0}, b: {label:"Ok", spirit:0, testimony:0, finances:0, energy:0}, isCrisis: true};
      return { card: dummy, newCrisisDecks: state.crisisDecks };
    }
  }

  const nextCard = { ...currentDeck.pop() as CardData, isCrisis: true };
  
  return { 
    card: nextCard, 
    newCrisisDecks: {
      ...state.crisisDecks,
      [deckKey]: currentDeck
    }
  };
}

export function getNextCard(state: GameState, allowSensitive: boolean = true): { card: CardData | null; deck: CardData[], newCrisisDecks: Record<string, CardData[]> } {
  let nextCard: CardData | null = null;
  let newDeck = [...state.deck];
  let newCrisisDecks = { ...state.crisisDecks };

  // 1. Check Crisis Triggers
  const candidates: { type: 'fin' | 'spi' | 'ene' | 'tes', weight: number }[] = [];

  if (state.finances < CRISIS_TRIGGER_THRESHOLD) candidates.push({ type: 'fin', weight: CRISIS_TRIGGER_THRESHOLD - state.finances });
  if (state.spirit < CRISIS_TRIGGER_THRESHOLD) candidates.push({ type: 'spi', weight: CRISIS_TRIGGER_THRESHOLD - state.spirit });
  if (state.energy < CRISIS_TRIGGER_THRESHOLD) candidates.push({ type: 'ene', weight: CRISIS_TRIGGER_THRESHOLD - state.energy });
  if (state.testimony < CRISIS_TRIGGER_THRESHOLD) candidates.push({ type: 'tes', weight: CRISIS_TRIGGER_THRESHOLD - state.testimony });

  let crisisType: 'fin' | 'spi' | 'ene' | 'tes' | null = null;

  if (candidates.length > 0) {
    const totalWeight = candidates.reduce((acc, c) => acc + c.weight, 0);
    let random = Math.random() * totalWeight;
    
    for (const candidate of candidates) {
      random -= candidate.weight;
      if (random <= 0) {
        crisisType = candidate.type;
        break;
      }
    }
    // Fallback logic in case of floating point rounding errors
    if (!crisisType) crisisType = candidates[candidates.length - 1].type;
  }

  if (crisisType) {
    const result = getCrisisCard(state, crisisType, allowSensitive);
    nextCard = result.card;
    newCrisisDecks = result.newCrisisDecks;
  }
  
  // 2. Draw from Normal Deck if no crisis
  if (!nextCard) {
    // If deck is empty, refill it using cards strictly from the CURRENT level
    if (newDeck.length === 0) {
      newDeck = getCardsForLevel(state.level, allowSensitive);
    }
    
    nextCard = newDeck.pop() || null;
  }

  return { card: nextCard, deck: newDeck, newCrisisDecks };
}

export function ensureDeckInitialized(state: GameState, allowSensitive: boolean = true): GameState {
  if (state.currentCard) return state;
  
  // Ensure crisisDecks is initialized
  const safeState = {
      ...state,
      crisisDecks: state.crisisDecks || {}
  };

  const { card, deck, newCrisisDecks } = getNextCard(safeState, allowSensitive);
  return { ...safeState, deck, currentCard: card, crisisDecks: newCrisisDecks };
}