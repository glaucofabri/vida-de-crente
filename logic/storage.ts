import { GameState, SaveSlot } from '../types';

const STORAGE_KEY = 'vida_de_crente_saves';

export const getSaves = (): SaveSlot[] => {
  try { 
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); 
  } catch { 
    return []; 
  }
};

export const saveGame = (state: GameState, saveId: string) => {
  const saves = getSaves();
  const idx = saves.findIndex(s => s.id === saveId);
  
  const slot: SaveSlot = {
    id: saveId,
    createdAt: idx >= 0 ? saves[idx].createdAt : Date.now(),
    updatedAt: Date.now(),
    name: state.name,
    level: state.level,
    xp: state.xp,
    state
  };

  if (idx >= 0) {
    saves[idx] = slot;
  } else {
    saves.unshift(slot);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
};