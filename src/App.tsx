import React, { useState } from 'react';
import HUD from './components/HUD';
import Card from './components/Card';
import { GameState, StatKey, SaveSlot } from './types';
import { LEVEL_THEMES, TITLES_M, TITLES_F, MAX_LEVEL, XP_PER_CARD, MIN_XP_GAIN, PROMOTION_REQUIREMENTS } from './constants';
import { ensureDeckInitialized, getNextCard } from './logic/deck';
import { applyChoiceEffects } from './logic/stats';
import { calculateXpGain } from './logic/rules';
import { checkGameOver } from './logic/checks';
import { saveGame, getSaves } from './logic/storage';
import { getOptions, saveOptions, GameOptions } from './logic/options';
import { getInitialStats } from './logic/initialStats';
import { playSound } from './logic/sound';

// Promotion Screen Component (Internal)
const PromotionScreen = ({ currentLevel, nextTitle, onAccept, onDecline }: { currentLevel: number, nextTitle: string, onAccept: ()=>void, onDecline: ()=>void }) => (
  <div className="flex flex-col items-center justify-center h-full p-6 text-center space-y-8 bg-slate-900/95 animate-in fade-in">
    <div className="text-6xl animate-bounce">🕊️</div>
    <div>
      <h2 className="text-2xl font-black text-yellow-400 mb-2">A PAZ DO SENHOR!</h2>
      <p className="text-white/80">Crente, o Senhor tem prosperado o teu caminho.</p>
    </div>
    
    <div className="bg-white/10 p-6 rounded-xl border border-white/20 w-full max-w-xs">
      <p className="text-sm opacity-60 mb-2">CHAMADO PARA:</p>
      <p className="text-2xl font-black text-white">{nextTitle}</p>
    </div>

    <p className="text-white/60 text-sm max-w-xs">
      Você sente que é o momento de assumir esse novo ministério na obra?
    </p>

    <div className="flex flex-col gap-3 w-full max-w-xs">
      <button onClick={onAccept} className="py-4 bg-green-600 rounded-xl font-bold text-white shadow-lg hover:bg-green-500 transition-all">
        EIS-ME AQUI (Aceitar)
      </button>
      <button onClick={onDecline} className="py-4 bg-transparent border border-white/20 rounded-xl font-bold text-white/60 hover:bg-white/5 transition-all">
        AINDA NÃO (Continuar {currentLevel === 0 ? 'Membro' : 'na posição atual'})
      </button>
    </div>
  </div>
);

// Demotion Screen Component (Internal)
const DemotionScreen = ({ previousTitle, onAccept, onGiveUp }: { previousTitle: string, onAccept: ()=>void, onGiveUp: ()=>void }) => (
  <div className="flex flex-col items-center justify-center h-full p-6 text-center space-y-8 bg-slate-900/95 animate-in fade-in">
    <div className="text-6xl animate-pulse">📉</div>
    <div>
      <h2 className="text-2xl font-black text-red-500 mb-2">DISCIPLINA E ARREPENDIMENTO</h2>
      <p className="text-white/80">A provação foi grande demais e você não suportou as exigências deste nível.</p>
    </div>
    
    <div className="bg-red-500/10 p-6 rounded-xl border border-red-500/20 w-full max-w-xs">
      <p className="text-sm opacity-60 mb-2">STATUS ATUAL:</p>
      <p className="text-lg font-bold text-red-400">EM DISCIPLINA</p>
    </div>

    <p className="text-white/60 text-sm max-w-xs">
      Você deseja aceitar a disciplina e recomeçar um degrau abaixo (como {previousTitle}), ou desistir da caminhada?
    </p>

    <div className="flex flex-col gap-3 w-full max-w-xs">
      <button onClick={onAccept} className="py-4 bg-blue-600 rounded-xl font-bold text-white shadow-lg hover:bg-blue-500 transition-all">
        ACEITAR DISCIPLINA (Recuperar Forças)
      </button>
      <button onClick={onGiveUp} className="py-4 bg-transparent border border-red-500/30 rounded-xl font-bold text-red-400 hover:bg-red-950/30 transition-all">
        DESISTIR DA FÉ (Fim de Jogo)
      </button>
    </div>
  </div>
);

// Not Ready Screen Component (Internal)
const NotReadyScreen = ({ currentLevel, nextTitle, missingReqs, onContinue, onGiveUp }: { currentLevel: number, nextTitle: string, missingReqs: string[], onContinue: ()=>void, onGiveUp: ()=>void }) => {
    const translateStat = (key: string) => {
        switch(key) {
            case 'spirit': return 'Espírito';
            case 'testimony': return 'Testemunho';
            case 'finances': return 'Finanças';
            case 'energy': return 'Energia';
            default: return key;
        }
    }
    
    return (
        <div className="flex flex-col items-center justify-center h-full p-6 text-center space-y-8 bg-slate-900/95 animate-in fade-in">
            <div className="text-6xl animate-pulse">✋</div>
            <div>
                <h2 className="text-2xl font-black text-red-400 mb-2">AINDA NÃO É O TEMPO</h2>
                <p className="text-white/80">Você tem a experiência, mas falta preparo em algumas áreas para assumir como <span className="text-yellow-400 font-bold">{nextTitle}</span>.</p>
            </div>
            
            <div className="bg-red-500/10 p-6 rounded-xl border border-red-500/20 w-full max-w-xs">
                <p className="text-sm opacity-60 mb-4 uppercase tracking-wider">Requisitos não atendidos:</p>
                <div className="space-y-2">
                    {missingReqs.map(req => (
                        <div key={req} className="flex items-center justify-between text-white/90 font-bold">
                            <span>{translateStat(req)}</span>
                            <span className="text-red-400">Insuficiente</span>
                        </div>
                    ))}
                </div>
            </div>

            <p className="text-white/60 text-sm max-w-xs">
                Sua experiência foi resetada. O que você deseja fazer?
            </p>

            <div className="flex flex-col gap-3 w-full max-w-xs">
                <button onClick={onContinue} className="py-4 bg-white/10 border border-white/20 rounded-xl font-bold text-white hover:bg-white/20 transition-all">
                    CONTINUAR JORNADA (Tentar de novo)
                </button>
                <button onClick={onGiveUp} className="py-4 bg-transparent border border-red-500/30 rounded-xl font-bold text-red-400 hover:bg-red-950/30 transition-all">
                    DESISTIR DA FÉ (Fim de Jogo)
                </button>
            </div>
        </div>
    );
};

// Setup Component (Internal)
const SetupScreen = ({ onStart, onBack }: { onStart: (n:string, s:'M'|'F', c:string, ch:string, chn:string, as: boolean)=>void, onBack: ()=>void }) => {
    const [step, setStep] = useState(1);
    const [name, setName] = useState("");
    const [sex, setSex] = useState<'M'|'F'>("M");
    const [calling, setCalling] = useState("leader");
    const [church, setChurch] = useState("historical");
    const [churchName, setChurchName] = useState("");
    const [autoSave, setAutoSave] = useState(true);

    const isNameValid = name.trim().length >= 3 && name.length <= 20;
    const isChurchNameValid = churchName.trim().length >= 3 && churchName.length <= 24;

    return (
        <div className="flex flex-col h-full w-full max-w-[450px] mx-auto p-6 bg-slate-900 text-white">
            <div className="flex-1 flex flex-col justify-center">
                {step === 1 && (
                    <div className="animate-in slide-in-from-right duration-300">
                        <h2 className="text-xl font-bold mb-6 text-center text-slate-200">QUEM É VOCÊ?</h2>
                        <input 
                            value={name} onChange={e => setName(e.target.value)} 
                            placeholder="Seu Nome" 
                            maxLength={20}
                            className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-center text-lg focus:border-green-500 outline-none mb-2 placeholder:text-white/30"
                        />
                        <div className="h-6 text-center mb-4">
                            {name.length > 0 && !isNameValid && (
                                <span className="text-xs text-red-400 font-bold animate-pulse">O nome deve ter entre 3 e 20 caracteres</span>
                            )}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <button onClick={() => setSex('M')} className={`p-4 rounded-xl border ${sex==='M' ? 'bg-blue-600 border-blue-400' : 'bg-white/5 border-white/10'}`}>Varão</button>
                            <button onClick={() => setSex('F')} className={`p-4 rounded-xl border ${sex==='F' ? 'bg-pink-600 border-pink-400' : 'bg-white/5 border-white/10'}`}>Varoa</button>
                        </div>
                    </div>
                )}
                {step === 2 && (
                    <div className="animate-in slide-in-from-right duration-300">
                        <h2 className="text-xl font-bold mb-6 text-center text-slate-200">SEU CHAMADO</h2>
                        <div className="space-y-3">
                            {[
                                {id: 'leader', label: 'Líder chamou', desc: 'O pastor enxergou a graça de Deus na sua vida e te incentivou a servir.'},
                                {id: 'personal', label: 'Convicção pessoal', desc: 'Você sentiu no coração que Deus estava te chamando para esse caminho.'},
                                {id: 'family', label: 'Família cristã', desc: 'Você cresceu na igreja e, com familiares no ministério, servir sempre foi algo esperado.'},
                                {id: 'need', label: 'Necessidade da Igreja', desc: 'Faltavam pessoas dispostas a ajudar, então você decidiu se dispor para a obra.'}
                            ].map(opt => (
                                <button key={opt.id} onClick={() => setCalling(opt.id)} className={`w-full p-4 rounded-xl border text-left transition-all ${calling===opt.id ? 'bg-white text-slate-900 border-white' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                                    <div className="font-bold text-sm uppercase mb-1">{opt.label}</div>
                                    <div className={`text-xs ${calling===opt.id ? 'text-slate-600' : 'text-slate-400'}`}>{opt.desc}</div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                {step === 3 && (
                    <div className="animate-in slide-in-from-right duration-300">
                        <h2 className="text-xl font-bold mb-6 text-center text-slate-200">QUAL SUA IGREJA?</h2>
                        <div className="space-y-3">
                            {[
                                {id: 'historical', label: 'Histórica', desc: 'Ênfase na Palavra, tradição e ensino bíblico.'},
                                {id: 'pentecostal', label: 'Pentecostal', desc: 'Ênfase no mover do Espírito, dons e oração.'},
                                {id: 'neo', label: 'Neopentecostal', desc: 'Ênfase em prosperidade, metas e crescimento.'},
                                {id: 'community', label: 'Comunitária', desc: 'Ênfase em comunhão, família e acolhimento.'}
                            ].map(opt => (
                                <button key={opt.id} onClick={() => setChurch(opt.id)} className={`w-full p-4 rounded-xl border text-left transition-all ${church===opt.id ? 'bg-white text-slate-900 border-white' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                                    <div className="font-bold text-sm uppercase mb-1">{opt.label}</div>
                                    <div className={`text-xs ${church===opt.id ? 'text-slate-600' : 'text-slate-400'}`}>{opt.desc}</div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                {step === 4 && (
                    <div className="animate-in slide-in-from-right duration-300">
                        <h2 className="text-xl font-bold mb-6 text-center text-slate-200">NOME DA SUA IGREJA</h2>
                        <input 
                            value={churchName} onChange={e => setChurchName(e.target.value)} 
                            placeholder="Nome da sua igreja" 
                            maxLength={24}
                            className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-center text-lg focus:border-green-500 outline-none mb-2 placeholder:text-white/30"
                        />
                        <div className="h-6 text-center mb-4">
                            {churchName.length > 0 && !isChurchNameValid && (
                                <span className="text-xs text-red-400 font-bold animate-pulse">O nome deve ter entre 3 e 24 caracteres.</span>
                            )}
                        </div>
                        
                        <div 
                            onClick={() => setAutoSave(!autoSave)}
                            className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/10 cursor-pointer hover:bg-white/10 transition-all"
                        >
                            <div className="flex flex-col text-left">
                                <span className="font-bold text-sm">Salvar Automaticamente</span>
                                <span className="text-[10px] opacity-60">Seu progresso será salvo a cada escolha</span>
                            </div>
                            <div className={`w-10 h-6 rounded-full relative transition-colors ${autoSave ? 'bg-green-500' : 'bg-slate-600'}`}>
                                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${autoSave ? 'left-5' : 'left-1'}`} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className="mt-6 flex gap-3">
                {step === 1 && <button onClick={onBack} className="flex-1 py-4 rounded-xl font-bold bg-white/5">VOLTAR</button>}
                {(step > 1) && <button onClick={() => setStep(step - 1)} className="flex-1 py-4 rounded-xl font-bold bg-white/5">VOLTAR</button>}
                
                <button 
                    onClick={() => {
                        if(step === 1 && isNameValid) setStep(2);
                        else if(step === 2) setStep(3);
                        else if(step === 3) setStep(4);
                        else if(step === 4 && isChurchNameValid) onStart(name, sex, calling, church, churchName, autoSave);
                    }} 
                    disabled={(!isNameValid && step === 1) || (!isChurchNameValid && step === 4)}
                    className="flex-[2] py-4 rounded-xl font-black bg-green-500 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                >
                    {step === 4 ? 'COMEÇAR' : 'PRÓXIMO'}
                </button>
            </div>
        </div>
    );
}

const App = () => {
  const [view, setView] = useState<'MENU' | 'SETUP' | 'GAME' | 'GAMEOVER' | 'LOAD' | 'OPTIONS' | 'PROMOTION' | 'NOT_READY' | 'DEMOTION'>('MENU');
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [previewStats, setPreviewStats] = useState<Record<StatKey, number> | null>(null);
  const [gameOptions, setGameOptions] = useState<GameOptions>(getOptions());
  const [missingReqs, setMissingReqs] = useState<string[]>([]);

  const handleStartGame = (name: string, sex: 'M' | 'F', calling: string, church: string, churchName: string, autoSave: boolean) => {
     playSound('ui', gameOptions.soundEnabled);
     const initialStats = getInitialStats(calling, church);
     const initialState: GameState = {
        ...initialStats,
        xp: 0, 
        level: 0, // Starts at 0 (MEMBRO)
        name, sex, church, churchName, autoSave,
        isPaused: false,
        deck: [], 
        currentCard: null,
        crisisDecks: {}
     };
     // Pass sensitive content option to deck initializer
     const startedState = ensureDeckInitialized(initialState, gameOptions.sensitiveContent);
     setGameState(startedState);
     setView('GAME');
     if (autoSave) {
        saveGame(startedState, 'autosave');
     }
  };

  const loadSave = (save: SaveSlot) => {
      playSound('ui', gameOptions.soundEnabled);
      setGameState(save.state);
      setView('GAME');
  };

  const quickContinue = () => {
      const saves = getSaves();
      if (saves.length > 0) {
          loadSave(saves[0]);
      }
  };

  const toggleOption = (key: keyof GameOptions) => {
      playSound('ui', gameOptions.soundEnabled);
      const newOptions = { ...gameOptions, [key]: !gameOptions[key] };
      setGameOptions(newOptions);
      saveOptions(newOptions);
  };

  const handlePromotion = (accepted: boolean) => {
    if (!gameState) return;

    if (accepted) {
      playSound('levelUp', gameOptions.soundEnabled);
      // Level Up logic
      const newLevel = gameState.level + 1;
      const newState: GameState = {
        ...gameState,
        level: newLevel,
        xp: 0,
        deck: [] // Force deck refresh for new level
      };
      // Initialize new deck immediately, passing filter option
      const initializedState = ensureDeckInitialized(newState, gameOptions.sensitiveContent);
      setGameState(initializedState);
      if (initializedState.autoSave) saveGame(initializedState, 'autosave');
      setView('GAME');
    } else {
      playSound('ui', gameOptions.soundEnabled);
      // Decline Logic
      // Reset XP, Keep Level, Keep Stats, KEEP DECK (do not reset deck to avoid repetition)
      const newState: GameState = {
        ...gameState,
        xp: 0
        // deck is preserved automatically by spread
      };
      
      // Ensure we get a new card since the previous flow was interrupted
      const { card, deck, newCrisisDecks } = getNextCard(newState, gameOptions.sensitiveContent);
      newState.currentCard = card;
      newState.deck = deck;
      newState.crisisDecks = newCrisisDecks;

      setGameState(newState);
      if (newState.autoSave) saveGame(newState, 'autosave');
      setView('GAME');
    }
  };

  const handleDemotion = (accepted: boolean) => {
    if (!gameState) return;

    if (accepted) {
        playSound('fail', gameOptions.soundEnabled);
        // Demotion Logic with Mercy Rule
        const newLevel = Math.max(0, gameState.level - 1);
        
        // Mercy Rule function: Recover critical stats to survivable baseline (25)
        const recoverStat = (val: number) => Math.max(val, 25);
        
        const newState: GameState = {
            ...gameState,
            level: newLevel,
            xp: 0, // Reset XP for new level cycle
            spirit: recoverStat(gameState.spirit),
            testimony: recoverStat(gameState.testimony),
            finances: recoverStat(gameState.finances),
            energy: recoverStat(gameState.energy),
            deck: [] // Force deck refresh
        };

        // Get fresh cards for the new level
        const { card, deck, newCrisisDecks } = getNextCard(newState, gameOptions.sensitiveContent);
        newState.currentCard = card;
        newState.deck = deck;
        newState.crisisDecks = newCrisisDecks;

        setGameState(newState);
        if (newState.autoSave) saveGame(newState, 'autosave');
        setView('GAME');
    } else {
        // Give up -> Game Over
        playSound('gameover', gameOptions.soundEnabled);
        setView('GAMEOVER');
    }
  };

  const handleNotReadyContinue = () => {
    playSound('ui', gameOptions.soundEnabled);
    setView('GAME');
  };

  const handleNotReadyGiveUp = () => {
    playSound('gameover', gameOptions.soundEnabled);
    setView('GAMEOVER');
  };

  const handleChoice = (choiceKey: 'a' | 'b') => {
    if (!gameState || !gameState.currentCard) return;

    playSound('swipe', gameOptions.soundEnabled);

    const choice = gameState.currentCard[choiceKey];
    const isCrisis = !!gameState.currentCard.isCrisis;

    // 1. Lógica para cartas de "Morte Súbita" (ex: "Preso", "Escândalo")
    if (choice.fail === "GAME_OVER_OR_DEMOTE") {
        if (gameState.level === 0) {
            const finalState = { ...gameState, ...applyChoiceEffects(gameState, choice) }; 
            setGameState(finalState);
            playSound('gameover', gameOptions.soundEnabled);
            setView('GAMEOVER');
            return;
        } else {
            // Mostra o dano e joga para a tela de Disciplina
            const statsUpdate = applyChoiceEffects(gameState, choice);
            const tempState = { ...gameState, ...statsUpdate };
            setGameState(tempState);
            playSound('fail', gameOptions.soundEnabled);
            setView('DEMOTION');
            return;
        }
    }

    // 2. Lógica Normal
    const statsUpdate = applyChoiceEffects(gameState, choice);
    const tempState = { ...gameState, ...statsUpdate };

    // Se zerar status, oferece a Disciplina (Segunda Chance) se nível > 0
    if (checkGameOver(tempState)) {
        if (gameState.level > 0) {
            // Jogador "morreu", mas tem nível para queimar. Vai para a tela de Disciplina.
            setGameState(tempState);
            playSound('fail', gameOptions.soundEnabled);
            setView('DEMOTION');
            return;
        } else {
            // Nível 0 não tem para onde voltar. Game Over real.
            setGameState(tempState);
            playSound('gameover', gameOptions.soundEnabled);
            setView('GAMEOVER');
            return;
        }
    }
    
    // Se sobreviveu, calcula XP
    const xpGain = calculateXpGain(gameState.level, choice, isCrisis);
    let newXp = gameState.xp + xpGain;
    const newLevel = gameState.level;

    // Verificação de Promoção
    if (newXp >= 100 && newLevel < MAX_LEVEL) {
        const nextLevelIndex = parseInt(String(newLevel), 10) + 1;
        const reqs = PROMOTION_REQUIREMENTS[nextLevelIndex];

        if (!reqs) {
            console.error(`⛔ ERROR: Requirements missing for Level ${nextLevelIndex}`);
            return;
        }

        const finalStats = { ...gameState, ...statsUpdate };

        const minSpirit = reqs.spirit !== undefined ? reqs.spirit : 999;
        const minTestimony = reqs.testimony !== undefined ? reqs.testimony : 999;
        const minFinances = reqs.finances !== undefined ? reqs.finances : 0;
        const minEnergy = reqs.energy !== undefined ? reqs.energy : 0;

        const missing: string[] = [];
        if (finalStats.spirit < minSpirit) missing.push('spirit');
        if (finalStats.testimony < minTestimony) missing.push('testimony');
        if (finalStats.finances < minFinances) missing.push('finances');
        if (finalStats.energy < minEnergy) missing.push('energy');

        if (missing.length > 0) {
            setMissingReqs(missing);
            
            // BLOCK PROMOTION & PUNISHMENT: Reset XP to 0 and Force Replay
            let notReadyState: GameState = {
                ...gameState,
                ...statsUpdate,
                xp: 0, 
                level: newLevel,
                deck: gameState.deck
            };

            const { card, deck, newCrisisDecks } = getNextCard(notReadyState, gameOptions.sensitiveContent);
            notReadyState.currentCard = card;
            notReadyState.deck = deck;
            notReadyState.crisisDecks = newCrisisDecks;

            setGameState(notReadyState);
            if (notReadyState.autoSave) saveGame(notReadyState, 'autosave');
            playSound('fail', gameOptions.soundEnabled);
            setView('NOT_READY');
            return;
        } else {
            const promotionState: GameState = {
                ...gameState,
                ...statsUpdate,
                xp: 100, 
                level: newLevel,
                deck: gameState.deck 
            };
            setGameState(promotionState);
            playSound('success', gameOptions.soundEnabled);
            setView('PROMOTION');
            return;
        }
    } else if (newXp >= 100 && newLevel >= MAX_LEVEL) {
        newXp = 100;
    }

    // Atualiza estado final
    let newState: GameState = {
        ...gameState,
        ...statsUpdate,
        xp: newXp,
        level: newLevel,
        deck: gameState.deck
    };

    const { card, deck, newCrisisDecks } = getNextCard(newState, gameOptions.sensitiveContent);
    newState.currentCard = card;
    newState.deck = deck;
    newState.crisisDecks = newCrisisDecks;

    setGameState(newState);
    
    if (newState.autoSave) {
        saveGame(newState, 'autosave');
    }
    setPreviewStats(null);
  };

  const handlePreview = (side: 'left' | 'right' | null) => {
    if (!gameState || !gameState.currentCard) {
        setPreviewStats(null);
        return;
    }

    if (side === 'left') {
        setPreviewStats(gameState.currentCard.a);
    } else if (side === 'right') {
        setPreviewStats(gameState.currentCard.b);
    } else {
        setPreviewStats(null);
    }
  };

  const currentTheme = gameState ? (LEVEL_THEMES[gameState.level] || LEVEL_THEMES[0]) : LEVEL_THEMES[0];
  const bgClass = currentTheme.bgGradient;
  const accentColor = currentTheme.accent;

  const currentTitle = gameState 
    ? (gameState.sex === 'M' ? TITLES_M[Math.min(gameState.level, MAX_LEVEL)] : TITLES_F[Math.min(gameState.level, MAX_LEVEL)])
    : "";

  return (
    <div className={`h-screen w-full overflow-hidden bg-gradient-to-br ${bgClass} text-white font-sans flex flex-col`}>
        {view === 'MENU' && (
            <div className="flex flex-col items-center justify-center h-full space-y-8 p-6">
                <h1 className="text-4xl font-black tracking-tighter text-center">VIDA DE CRENTE</h1>
                <div className="flex flex-col w-full max-w-xs gap-3">
                    {getSaves().length > 0 && (
                        <button onClick={quickContinue} className="py-4 bg-blue-600 rounded-xl font-bold shadow-lg shadow-blue-900/50 hover:bg-blue-500 transition-all">CONTINUAR</button>
                    )}
                    <button onClick={() => setView('SETUP')} className="py-4 bg-green-500 rounded-xl font-bold shadow-lg shadow-green-900/50 hover:bg-green-400 transition-all">NOVO JOGO</button>
                    <button onClick={() => setView('LOAD')} className="py-4 bg-white/10 rounded-xl font-bold hover:bg-white/20 transition-all">CARREGAR JOGO</button>
                    <button onClick={() => setView('OPTIONS')} className="py-4 bg-white/10 rounded-xl font-bold hover:bg-white/20 transition-all">OPÇÕES</button>
                </div>
            </div>
        )}

        {view === 'LOAD' && (
            <div className="flex flex-col h-full bg-slate-900 p-6">
                <h2 className="text-2xl font-black text-center mb-8">CARREGAR JOGO</h2>
                <div className="flex-1 overflow-y-auto space-y-3">
                    {getSaves().length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-40 opacity-50">
                            <span className="text-4xl mb-2">👻</span>
                            <p>Nenhum jogo salvo encontrado.</p>
                        </div>
                    ) : (
                        getSaves().map((save) => (
                            <button 
                                key={save.id} 
                                onClick={() => loadSave(save)}
                                className="w-full p-4 bg-white/5 rounded-xl border border-white/10 text-left hover:bg-white/10 transition-all"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="font-bold text-lg">{save.name}</div>
                                    <div className="text-xs bg-white/20 px-2 py-1 rounded">Nível {save.level}</div>
                                </div>
                                <div className="text-sm opacity-60 mt-1">
                                    {save.state.sex === 'M' ? TITLES_M[Math.min(save.level, MAX_LEVEL)] : TITLES_F[Math.min(save.level, MAX_LEVEL)]}
                                </div>
                                <div className="text-xs opacity-40 mt-2">
                                    {new Date(save.updatedAt).toLocaleDateString()} - {new Date(save.updatedAt).toLocaleTimeString()}
                                </div>
                            </button>
                        ))
                    )}
                </div>
                <button onClick={() => setView('MENU')} className="mt-4 py-4 w-full bg-white/10 rounded-xl font-bold">VOLTAR</button>
            </div>
        )}

        {view === 'OPTIONS' && (
            <div className="flex flex-col h-full bg-slate-900 p-6">
                <h2 className="text-2xl font-black text-center mb-8">OPÇÕES</h2>
                <div className="flex-1 space-y-4">
                    <button onClick={() => toggleOption('soundEnabled')} className="w-full p-4 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
                        <span className="font-bold">Efeitos Sonoros</span>
                        <div className={`w-12 h-6 rounded-full transition-colors relative ${gameOptions.soundEnabled ? 'bg-green-500' : 'bg-slate-600'}`}>
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${gameOptions.soundEnabled ? 'left-7' : 'left-1'}`} />
                        </div>
                    </button>
                    <button onClick={() => toggleOption('sensitiveContent')} className="w-full p-4 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
                        <span className="font-bold">Conteúdo Sensível</span>
                        <div className={`w-12 h-6 rounded-full transition-colors relative ${gameOptions.sensitiveContent ? 'bg-green-500' : 'bg-slate-600'}`}>
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${gameOptions.sensitiveContent ? 'left-7' : 'left-1'}`} />
                        </div>
                    </button>
                </div>
                <button onClick={() => setView('MENU')} className="mt-4 py-4 w-full bg-white/10 rounded-xl font-bold">VOLTAR</button>
            </div>
        )}

        {view === 'SETUP' && (
            <SetupScreen onStart={handleStartGame} onBack={() => setView('MENU')} />
        )}

        {view === 'PROMOTION' && gameState && (
            <PromotionScreen 
                currentLevel={gameState.level}
                nextTitle={gameState.sex === 'M' ? TITLES_M[gameState.level + 1] : TITLES_F[gameState.level + 1]}
                onAccept={() => handlePromotion(true)}
                onDecline={() => handlePromotion(false)}
            />
        )}

        {view === 'DEMOTION' && gameState && (
            <DemotionScreen 
                previousTitle={gameState.sex === 'M' ? TITLES_M[Math.max(0, gameState.level - 1)] : TITLES_F[Math.max(0, gameState.level - 1)]}
                onAccept={() => handleDemotion(true)}
                onGiveUp={() => handleDemotion(false)}
            />
        )}

        {view === 'NOT_READY' && gameState && (
            <NotReadyScreen 
                currentLevel={gameState.level}
                nextTitle={gameState.sex === 'M' ? TITLES_M[gameState.level + 1] : TITLES_F[gameState.level + 1]}
                missingReqs={missingReqs}
                onContinue={handleNotReadyContinue}
                onGiveUp={handleNotReadyGiveUp}
            />
        )}

        {view === 'GAME' && gameState && (
            <div className="flex flex-col h-full max-w-md mx-auto w-full">
                <div className="pt-4 px-6 flex justify-between items-center">
                    <div>
                        <div className="text-[10px] font-bold opacity-60 uppercase tracking-widest">{currentTitle}</div>
                        <div className="font-bold text-lg leading-none">{gameState.name}</div>
                    </div>
                    <div className="text-right">
                         <div className="text-[10px] font-bold opacity-60 uppercase tracking-widest">NÍVEL {gameState.level}</div>
                         <div className={`text-[10px] font-bold opacity-60 uppercase tracking-widest ${(XP_PER_CARD[gameState.level] || 1) < MIN_XP_GAIN ? 'animate-pulse text-yellow-300' : ''}`}>
                            XP POR CARTA: {Math.max(MIN_XP_GAIN, XP_PER_CARD[gameState.level] || 1)}
                         </div>
                         <div className={`w-24 h-2 bg-slate-800 rounded-full mt-1 overflow-hidden ${gameState.xp < 10 ? 'animate-pulse ring-1 ring-red-500/50' : ''}`}>
                            <div className="h-full bg-white transition-all" style={{ width: `${gameState.xp}%` }} />
                         </div>
                    </div>
                </div>

                <div className="mt-4">
                    <HUD stats={gameState} previewStats={previewStats} />
                </div>

                <div className="flex-1 flex items-center justify-center p-4">
                    {gameState.currentCard && (
                        <Card 
                            data={gameState.currentCard} 
                            sex={gameState.sex}
                            onChoice={handleChoice} 
                            onPreview={handlePreview}
                            levelAccent={accentColor}
                        />
                    )}
                </div>
                
                <div className="pb-6 text-center opacity-30 text-xs">
                    {gameState.churchName}
                </div>
            </div>
        )}

        {view === 'GAMEOVER' && gameState && (
            <div className="flex flex-col items-center justify-center h-full p-6 text-center space-y-6">
                <div className="text-6xl">💀</div>
                <h2 className="text-3xl font-black text-red-500">FIM DE JOGO</h2>
                <p className="opacity-80 max-w-xs">
                    Sua jornada parou aqui. 
                    {gameState.spirit <= 0 && " Sua fé se esfriou completamente."}
                    {gameState.testimony <= 0 && " Seu testemunho foi destruído."}
                    {gameState.finances <= 0 && " Você faliu financeiramente."}
                    {gameState.energy <= 0 && " Você entrou em colapso físico."}
                </p>
                <div className="p-4 bg-white/5 rounded-xl w-full max-w-xs">
                    <div className="text-sm opacity-50 uppercase tracking-wider mb-2">Estatísticas Finais</div>
                    <div className="flex justify-between border-b border-white/10 py-2"><span>Nível</span> <span>{gameState.level}</span></div>
                    <div className="flex justify-between py-2"><span>Título</span> <span>{currentTitle}</span></div>
                </div>
                <button onClick={() => setView('MENU')} className="py-4 px-8 bg-white text-slate-900 font-bold rounded-xl">MENU PRINCIPAL</button>
            </div>
        )}
    </div>
  );
};

export default App;