import { StatKey } from '../types';

type Stats = Record<StatKey, number>;

const BASE_STAT = 50;
const MIN_STAT = 30;
const MAX_STAT = 70;

const CALLING_MODS: Record<string, Partial<Stats>> = {
  leader: { spirit: 5, testimony: 10, finances: 0, energy: -5 },
  personal: { spirit: 10, testimony: 5, finances: -5, energy: -5 },
  family: { spirit: 5, testimony: 5, finances: 0, energy: 0 },
  need: { spirit: -5, testimony: 10, finances: 5, energy: -10 }
};

const CHURCH_MODS: Record<string, Partial<Stats>> = {
  historical: { spirit: 10, testimony: 5, finances: 0, energy: -5 },
  pentecostal: { spirit: 10, testimony: -5, finances: 0, energy: 5 },
  neo: { spirit: -5, testimony: 5, finances: 10, energy: -5 },
  community: { spirit: 0, testimony: 10, finances: -5, energy: 5 }
};

export function getInitialStats(calling: string, church: string): Stats {
  const cMod = CALLING_MODS[calling] || {};
  const chMod = CHURCH_MODS[church] || {};

  const calculate = (key: StatKey) => {
    const val = BASE_STAT + (cMod[key] || 0) + (chMod[key] || 0);
    return Math.max(MIN_STAT, Math.min(MAX_STAT, val));
  };

  return {
    spirit: calculate('spirit'),
    testimony: calculate('testimony'),
    finances: calculate('finances'),
    energy: calculate('energy')
  };
}