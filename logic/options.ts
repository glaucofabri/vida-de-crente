export interface GameOptions {
  soundEnabled: boolean;
  sensitiveContent: boolean;
}

const KEY = 'vida_de_crente_options_v1';

export const DEFAULT_OPTIONS: GameOptions = {
  soundEnabled: true,
  sensitiveContent: true,
};

export function getOptions(): GameOptions {
  try {
    const stored = localStorage.getItem(KEY);
    if (!stored) return DEFAULT_OPTIONS;
    return { ...DEFAULT_OPTIONS, ...JSON.parse(stored) };
  } catch {
    return DEFAULT_OPTIONS;
  }
}

export function saveOptions(options: GameOptions): void {
  localStorage.setItem(KEY, JSON.stringify(options));
}