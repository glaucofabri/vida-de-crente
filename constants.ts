import { CardData, LevelTheme } from './types';

export const GAME_VERSION = "0.3.1";
export const MAX_LEVEL = 6;
export const CRISIS_TRIGGER_THRESHOLD = 15;
export const MIN_XP_GAIN = 2;

export const TITLES_M = ["MEMBRO", "OBREIRO", "DIÁCONO", "PRESBÍTERO", "EVANGELISTA", "PASTOR", "PASTOR PRESIDENTE"];
export const TITLES_F = ["MEMBRO", "OBREIRA", "DIACONISA", "DIRIGENTE", "MISSIONÁRIA", "PASTORA", "PASTORA PRESIDENTE"];

export const PROMOTION_REQUIREMENTS: Record<number, Partial<Record<string, number>>> = {
  1: { spirit: 30, testimony: 30 }, // To become OBREIRO
  2: { spirit: 35, testimony: 40, energy: 30 }, // To become DIACONO
  3: { spirit: 40, testimony: 50, finances: 30 }, // To become PRESBITERO
  4: { spirit: 50, testimony: 50, energy: 40 }, // To become EVANGELISTA
  5: { spirit: 60, testimony: 60, finances: 40 }, // To become PASTOR
  6: { spirit: 70, testimony: 70, finances: 50, energy: 50 } // To become PRESIDENTE
};

export const LEVEL_THEMES: Record<number, LevelTheme> = {
  0: { accent: "#22c55e", bgGradient: "from-slate-800 to-slate-900" },
  1: { accent: "#db2777", bgGradient: "from-slate-900 to-slate-950" },
  2: { accent: "#f59e0b", bgGradient: "from-gray-800 to-gray-900" },
  3: { accent: "#7f1d1d", bgGradient: "from-neutral-900 to-black" },
  4: { accent: "#0891b2", bgGradient: "from-slate-900 to-cyan-950" },
  5: { accent: "#a16207", bgGradient: "from-yellow-950 to-slate-950" },
  6: { accent: "#9ca3af", bgGradient: "from-slate-950 to-black" }
};

export const XP_PER_CARD: Record<number, number> = { 0: 25, 1: 25, 2: 50, 3: 50, 4: 50, 5: 50, 6: 50 };

export const CARDS: Record<string, CardData[]> = {
  lvl0: [
    { emoji: "🌧️", text: "Domingo de chuva torrencial. A carne pede cama.", a: { label: "Ir de Ônibus", spirit: 10, testimony: 5, finances: -5, energy: -20 }, b: { label: "Culto Online", spirit: -5, testimony: 0, finances: 0, energy: 15 } },
    { emoji: "🍕", text: "Fim do mês. Só tem dinheiro para o Dízimo OU para o lazer.", a: { label: "Entregar Dízimo", spirit: 15, testimony: 0, finances: -20, energy: -5 }, b: { label: "Comprar Pizza", spirit: -15, testimony: 0, finances: 10, energy: 10 } },
    { emoji: "🤬", text: "O vizinho arranhou seu carro e xingou sua fé.", a: { label: "Dar a outra face", spirit: 20, testimony: 10, finances: -15, energy: -10 }, b: { label: "Discutir", spirit: -25, testimony: -15, finances: 0, energy: 5 } },
    { emoji: "🍻", text: "Churrasco da firma. Todos bebendo e zombando.", a: { label: "Evangelizar", spirit: 10, testimony: -5, finances: 0, energy: -15 }, b: { label: "Rir junto", spirit: -20, testimony: -10, finances: 0, energy: 0 } },
    { emoji: "📱", text: "Grupo da Família brigando por política.", a: { label: "Apaziguar", spirit: 5, testimony: 5, finances: 0, energy: -10 }, b: { label: "Entrar na briga", spirit: -10, testimony: -5, finances: 0, energy: -5 } }
  ],
  lvl1: [
    { emoji: "🧹", text: "Escala de limpeza: Ninguém foi, só você.", a: { label: "Limpar sozinho", spirit: 15, testimony: 15, finances: 0, energy: -30 }, b: { label: "Limpar por cima", spirit: -10, testimony: -5, finances: 0, energy: 5 } },
    { emoji: "🤮", text: "Um bêbado entrou e vomitou no templo.", a: { label: "Limpar com amor", spirit: 20, testimony: 10, finances: 0, energy: -15 }, b: { label: "Chamar segurança", spirit: -5, testimony: -10, finances: 0, energy: 0 } },
    { emoji: "🚪", text: "Líder mandou você ficar na portaria o culto todo.", a: { label: "Obedecer", spirit: 10, testimony: 10, finances: 0, energy: -10 }, b: { label: "Entrar pra ouvir", spirit: 5, testimony: -15, finances: 0, energy: 5 } },
    { emoji: "🎒", text: "O Pastor te trata como secretário particular.", a: { label: "Servir com alegria", spirit: 10, testimony: 5, finances: 0, energy: -10 }, b: { label: "Reclamar", spirit: -10, testimony: -10, finances: 0, energy: 0 } },
    { emoji: "🥪", text: "Festa das crianças. Faltou garçom.", a: { label: "Servir mesas", spirit: 10, testimony: 10, finances: 0, energy: -20 }, b: { label: "Comer escondido", spirit: -15, testimony: -5, finances: 0, energy: 10 } }
  ],
  lvl2: [
    { emoji: "🍇", text: "Preparar a Santa Ceia. Uvas acabaram.", a: { label: "Correr comprar", spirit: 5, testimony: 5, finances: -10, energy: -10 }, b: { label: "Servir menos", spirit: -5, testimony: -10, finances: 0, energy: 0 } },
    { emoji: "🚮", text: "Banheiro entupido minutos antes do culto.", a: { label: "Desentupir", spirit: 10, testimony: 10, finances: 0, energy: -15 }, b: { label: "Trancar porta", spirit: -5, testimony: -5, finances: 0, energy: 0 } },
    { emoji: "👵", text: "Irmã idosa precisa de carona todo culto.", a: { label: "Buscar sempre", spirit: 15, testimony: 15, finances: -20, energy: -10 }, b: { label: "Pagar Uber", spirit: 5, testimony: 5, finances: -30, energy: 0 } },
    { emoji: "🛡️", text: "Segurança na porta. Bêbado quer entrar.", a: { label: "Conversar", spirit: 10, testimony: 10, finances: 0, energy: -5 }, b: { label: "Barrar", spirit: -5, testimony: -5, finances: 0, energy: 0 } },
    { emoji: "🪑", text: "Arrumar 500 cadeiras para evento.", a: { label: "Arrumar", spirit: 5, testimony: 5, finances: 0, energy: -30 }, b: { label: "Chamar jovens", spirit: 0, testimony: 0, finances: 0, energy: -5 } }
  ],
  lvl3: [
    { emoji: "📖", text: "Substituir professor da EBD que faltou.", a: { label: "Ensinar", spirit: 10, testimony: 10, finances: 0, energy: -10 }, b: { label: "Dispensar classe", spirit: -10, testimony: -10, finances: 0, energy: 5 } },
    { emoji: "🤒", text: "Visitar membro com doença contagiosa.", a: { label: "Ir com fé", spirit: 20, testimony: 10, finances: 0, energy: -10 }, b: { label: "Telefonar", spirit: 0, testimony: -5, finances: 0, energy: 0 } },
    { emoji: "💑", text: "Aconselhar casal em crise de divórcio.", a: { label: "Ouvir 3 horas", spirit: 15, testimony: 10, finances: 0, energy: -25 }, b: { label: "Orar rápido", spirit: -5, testimony: -10, finances: 0, energy: 5 } },
    { emoji: "📋", text: "Reunião de liderança tensa.", a: { label: "Apaziguar", spirit: 10, testimony: 10, finances: 0, energy: -15 }, b: { label: "Ficar quieto", spirit: -5, testimony: 0, finances: 0, energy: 0 } },
    { emoji: "🎤", text: "Dirigir o culto de doutrina.", a: { label: "Preparar bem", spirit: 10, testimony: 10, finances: 0, energy: -10 }, b: { label: "Improvisar", spirit: -5, testimony: -5, finances: 0, energy: 0 } }
  ],
  lvl4: [
    { emoji: "📢", text: "Pregar na praça central da cidade.", a: { label: "Gritar o evangelho", spirit: 20, testimony: 15, finances: 0, energy: -20 }, b: { label: "Ter vergonha", spirit: -10, testimony: -10, finances: 0, energy: 0 } },
    { emoji: "🚌", text: "Viagem missionária de 12h de ônibus.", a: { label: "Ir feliz", spirit: 15, testimony: 10, finances: -20, energy: -30 }, b: { label: "Reclamar", spirit: -10, testimony: -5, finances: 0, energy: -10 } },
    { emoji: "🏚️", text: "Pregar em favela dominada.", a: { label: "Entrar orando", spirit: 25, testimony: 20, finances: 0, energy: -10 }, b: { label: "Não ir", spirit: -10, testimony: -10, finances: 0, energy: 0 } },
    { emoji: "📄", text: "Distribuir 1000 folhetos no sol.", a: { label: "Entregar tudo", spirit: 15, testimony: 10, finances: 0, energy: -40 }, b: { label: "Jogar fora", spirit: -50, testimony: -50, finances: 0, energy: 0 } },
    { emoji: "🏥", text: "Capelania hospitalar.", a: { label: "Visitar UTI", spirit: 20, testimony: 10, finances: 0, energy: -15 }, b: { label: "Ficar no corredor", spirit: 0, testimony: -5, finances: 0, energy: 0 } }
  ],
  lvl5: [
    { emoji: "🧠", text: "Ovelha problemática liga de madrugada.", a: { label: "Atender", spirit: 10, testimony: 10, finances: 0, energy: -20 }, b: { label: "Ignorar", spirit: -5, testimony: -10, finances: 0, energy: 10 } },
    { emoji: "⛪", text: "Teto da igreja precisa de reforma cara.", a: { label: "Fazer campanha", spirit: 5, testimony: 10, finances: 20, energy: -20 }, b: { label: "Esperar cair", spirit: -20, testimony: -50, finances: -50, energy: 0 } },
    { emoji: "🐺", text: "Líder rebelde dividindo a igreja.", a: { label: "Confrontar", spirit: 10, testimony: 5, finances: 0, energy: -30 }, b: { label: "Orar e esperar", spirit: 5, testimony: 0, finances: 0, energy: 0 } },
    { emoji: "👨‍👩‍👧", text: "Família reclama da sua ausência.", a: { label: "Tirar folga", spirit: 5, testimony: 5, finances: 0, energy: 20 }, b: { label: "Dizer que é a obra", spirit: -10, testimony: -20, finances: 0, energy: 0 } },
    { emoji: "📝", text: "Sermão de domingo. Sem inspiração.", a: { label: "Orar até vir", spirit: 15, testimony: 10, finances: 0, energy: -20 }, b: { label: "Pregar antigo", spirit: 0, testimony: -5, finances: 0, energy: 5 } }
  ],
  lvl6: [
    { emoji: "🌍", text: "Abrir filial em outro país.", a: { label: "Enviar missionários", spirit: 20, testimony: 20, finances: -50, energy: -10 }, b: { label: "Focar local", spirit: 5, testimony: 0, finances: 10, energy: 0 } },
    { emoji: "🗳️", text: "Político oferece verba em troca de apoio.", a: { label: "Recusar", spirit: 20, testimony: 20, finances: 0, energy: 0 }, b: { label: "Aceitar", spirit: -50, testimony: -50, finances: 100, energy: 0 } },
    { emoji: "📺", text: "Escândalo na denominação na TV.", a: { label: "Esclarecer", spirit: 5, testimony: 5, finances: -10, energy: -20 }, b: { label: "Se esconder", spirit: -20, testimony: -30, finances: 0, energy: 0 } },
    { emoji: "👴", text: "Planejar sucessão e aposentadoria.", a: { label: "Treinar sucessor", spirit: 10, testimony: 10, finances: 0, energy: -10 }, b: { label: "Não largar", spirit: -10, testimony: -10, finances: 0, energy: 5 } },
    { emoji: "🏙️", text: "Construir Catedral para 10 mil pessoas.", a: { label: "Construir", spirit: 10, testimony: 20, finances: -100, energy: -50 }, b: { label: "Manter simples", spirit: 5, testimony: 5, finances: 20, energy: 0 } }
  ]
};

export const CRISIS_CARDS_BY_LEVEL: Record<number, { fin: CardData[], spi: CardData[], ene: CardData[], tes: CardData[] }> = {
  0: { // MEMBRO
    fin: [
      { emoji: "🚌", text: "Sem dinheiro para o ônibus da igreja.", a: { label: "Ir a pé (fé)", spirit: 10, testimony: 5, finances: 30, energy: -20 }, b: { label: "Ficar em casa", spirit: -10, testimony: 0, finances: 0, energy: 5, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧾", text: "Conta de luz atrasada. Cortaram.", a: { label: "Orar e pedir ajuda", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Xingar a companhia", spirit: -20, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍞", text: "Geladeira vazia. Fome.", a: { label: "Pedir cesta básica", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Roubar comida", spirit: -50, testimony: -50, finances: 10, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💊", text: "Remédio caro ou dízimo?", a: { label: "Comprar genérico", spirit: 5, testimony: 0, finances: 30, energy: 5 }, b: { label: "Revoltar com Deus", spirit: -30, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👞", text: "Sapato furado. Vergonha.", a: { label: "Ir assim mesmo", spirit: 10, testimony: 10, finances: 30, energy: -5 }, b: { label: "Não ir mais", spirit: -20, testimony: 0, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💼", text: "Desempregado há 6 meses.", a: { label: "Vender bolo", spirit: 5, testimony: 10, finances: 30, energy: -10 }, b: { label: "Jogar no bicho", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📉", text: "Nome sujo no Serasa.", a: { label: "Renegociar", spirit: 0, testimony: 5, finances: 30, energy: 0 }, b: { label: "Dar calote", spirit: -10, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏠", text: "Aluguel aumentou. Despejo?", a: { label: "Mudar p/ menor", spirit: 0, testimony: 0, finances: 30, energy: -20 }, b: { label: "Invadir casa", spirit: -20, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍕", text: "Amigos chamaram pra sair (sem grana).", a: { label: "Dizer a verdade", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Pegar emprestado", spirit: -5, testimony: -10, finances: -20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👶", text: "Sem fralda pro bebê.", a: { label: "Usar pano", spirit: 5, testimony: 0, finances: 30, energy: -5 }, b: { label: "Pedir na rua", spirit: 0, testimony: -10, finances: 10, energy: -10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚿", text: "Chuveiro queimou. Sem dinheiro.", a: { label: "Banho frio", spirit: 5, testimony: 0, finances: 30, energy: 0 }, b: { label: "Gato na luz", spirit: -20, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🦷", text: "Dor de dente. Dentista caro.", a: { label: "Posto de saúde", spirit: 0, testimony: 0, finances: 30, energy: -10 }, b: { label: "Arrancar em casa", spirit: 0, testimony: 0, finances: 0, energy: -50, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    spi: [
      { emoji: "🌑", text: "Sentindo Deus longe.", a: { label: "Orar até sentir", spirit: 30, testimony: 0, finances: 0, energy: -10 }, b: { label: "Desistir da fé", spirit: -100, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📺", text: "Série questiona a Bíblia.", a: { label: "Parar de ver", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Duvidar de tudo", spirit: -30, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "😴", text: "Preguiça de ler a Bíblia.", a: { label: "Ler 1 versículo", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Não ler nunca", spirit: -20, testimony: 0, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "😡", text: "Raiva de um irmão.", a: { label: "Perdoar", spirit: 30, testimony: 10, finances: 0, energy: 0 }, b: { label: "Odiar", spirit: -50, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💭", text: "Pensamento impuro constante.", a: { label: "Jejum", spirit: 30, testimony: 0, finances: 0, energy: -10 }, b: { label: "Ceder", spirit: -30, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🗣️", text: "Vontade de falar palavrão.", a: { label: "Segurar a língua", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Xingar tudo", spirit: -20, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "⛪", text: "Preguiça de ir ao culto.", a: { label: "Ir forçado", spirit: 30, testimony: 5, finances: 0, energy: -10 }, b: { label: "Ficar dormindo", spirit: -20, testimony: -10, finances: 0, energy: 10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍷", text: "Convite pra beber.", a: { label: "Recusar", spirit: 30, testimony: 10, finances: 0, energy: 0 }, b: { label: "Encher a cara", spirit: -50, testimony: -50, finances: -20, energy: -20, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👀", text: "Inveja do carro do irmão.", a: { label: "Abençoar", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Amaldiçoar", spirit: -30, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤥", text: "Mentira pra se livrar.", a: { label: "Falar verdade", spirit: 30, testimony: 10, finances: 0, energy: 0 }, b: { label: "Mentir", spirit: -20, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📱", text: "Vício em TikTok.", a: { label: "Desinstalar", spirit: 30, testimony: 0, finances: 0, energy: 5 }, b: { label: "Não orar mais", spirit: -30, testimony: 0, finances: 0, energy: -10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🙏", text: "Oração não respondida.", a: { label: "Confiar", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Xingar Deus", spirit: -100, testimony: 0, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    ene: [
      { emoji: "🛌", text: "Não consegue sair da cama.", a: { label: "Levantar orando", spirit: 5, testimony: 0, finances: 0, energy: 30 }, b: { label: "Faltar trabalho", spirit: -10, testimony: -10, finances: -20, energy: 10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📺", text: "Maratona de série até 4am.", a: { label: "Dormir cedo", spirit: 0, testimony: 0, finances: 0, energy: 30 }, b: { label: "Virar a noite", spirit: -5, testimony: 0, finances: 0, energy: -30, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤒", text: "Gripe forte.", a: { label: "Repouso", spirit: 0, testimony: 0, finances: 0, energy: 30 }, b: { label: "Ignorar", spirit: -10, testimony: 0, finances: 0, energy: -40, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍔", text: "Comeu demais no rodízio.", a: { label: "Caminhar", spirit: 0, testimony: 0, finances: 0, energy: 30 }, b: { label: "Comer mais", spirit: -5, testimony: 0, finances: -10, energy: -20, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚌", text: "3 horas de ônibus lotado.", a: { label: "Ler Bíblia", spirit: 5, testimony: 0, finances: 0, energy: 30 }, b: { label: "Desmaiar", spirit: 0, testimony: 0, finances: 0, energy: -30, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤯", text: "Estresse no trabalho.", a: { label: "Respirar fundo", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Surto psicótico", spirit: -20, testimony: -20, finances: -20, energy: -50, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🌞", text: "Insolacao caminhando.", a: { label: "Beber água", spirit: 0, testimony: 0, finances: -5, energy: 30 }, b: { label: "Desmaiar na rua", spirit: 0, testimony: -5, finances: 0, energy: -30, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🦟", text: "Dengue.", a: { label: "Hospital", spirit: 0, testimony: 0, finances: 0, energy: 30 }, b: { label: "Ficar em casa", spirit: 0, testimony: 0, finances: 0, energy: -30, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "☕", text: "Sem café hoje.", a: { label: "Aguentar", spirit: 5, testimony: 0, finances: 0, energy: 30 }, b: { label: "Dor de cabeça", spirit: 0, testimony: 0, finances: 0, energy: -20, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏋️", text: "Sedentarismo extremo.", a: { label: "Caminhar", spirit: 0, testimony: 0, finances: 0, energy: 30 }, b: { label: "Não levantar", spirit: -5, testimony: 0, finances: 0, energy: -10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧹", text: "Faxina pesada.", a: { label: "Fazer devagar", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Travar coluna", spirit: 0, testimony: 0, finances: 0, energy: -40, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👶", text: "Bebê chorando a noite toda.", a: { label: "Revezar", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Gritar", spirit: -10, testimony: -10, finances: 0, energy: -20, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    tes: [
      { emoji: "🤬", text: "Brigou com vizinho aos gritos.", a: { label: "Pedir perdão", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Xingar mais", spirit: -20, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍻", text: "Visto saindo do bar.", a: { label: "Comprei água", spirit: 0, testimony: 30, finances: 0, energy: 0 }, b: { label: "Estava bebendo", spirit: -20, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👗", text: "Roupa indecente no culto.", a: { label: "Por casaco", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Ignorar", spirit: -10, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤥", text: "Pego na mentira no trabalho.", a: { label: "Confessar", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Mentir mais", spirit: -20, testimony: -40, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📱", text: "Postou besteira no Facebook.", a: { label: "Apagar", spirit: 0, testimony: 30, finances: 0, energy: 0 }, b: { label: "Brigar nos coments", spirit: -10, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💔", text: "Flertou com quem não devia.", a: { label: "Cortar", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Continuar", spirit: -30, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💳", text: "Deu calote no irmão.", a: { label: "Pagar logo", spirit: 5, testimony: 30, finances: -20, energy: 0 }, b: { label: "Bloquear no zap", spirit: -20, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚬", text: "Fumou escondido.", a: { label: "Parar", spirit: 10, testimony: 30, finances: 0, energy: 5 }, b: { label: "Vício", spirit: -20, testimony: -40, finances: -10, energy: -10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🗣️", text: "Fofocou do Pastor.", a: { label: "Se arrepender", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Espalhar mais", spirit: -30, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "⛪", text: "Fez barraco na igreja.", a: { label: "Sair quieto", spirit: 0, testimony: 30, finances: 0, energy: 0 }, b: { label: "Gritar", spirit: -20, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚓", text: "Polícia na sua porta (som alto).", a: { label: "Baixar", spirit: 0, testimony: 30, finances: 0, energy: 0 }, b: { label: "Desacato", spirit: -20, testimony: -50, finances: -20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🗑️", text: "Jogou lixo na rua (viram).", a: { label: "Pegar", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Sair andando", spirit: -5, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ]
  },
  1: { // OBREIRO
    fin: [
      { emoji: "👔", text: "Terno furado. Comprar outro?", a: { label: "Remendar", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Ir rasgado", spirit: -5, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚌", text: "Sem dinheiro pro transporte da escala.", a: { label: "Ir a pé", spirit: 10, testimony: 10, finances: 30, energy: -20 }, b: { label: "Faltar escala", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧺", text: "Oferta de sacrifício exigida.", a: { label: "Dar tudo", spirit: 20, testimony: 10, finances: 30, energy: 0 }, b: { label: "Reclamar", spirit: -10, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🥪", text: "Fome na escala. Sem dinheiro.", a: { label: "Jejuar", spirit: 10, testimony: 5, finances: 30, energy: -10 }, b: { label: "Roubar cantina", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📱", text: "Celular cortado. Líder não acha.", a: { label: "Usar Wifi vizinho", spirit: 0, testimony: 0, finances: 30, energy: 0 }, b: { label: "Sumir", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🕯️", text: "Velas acabaram na vigília.", a: { label: "Comprar do bolso", spirit: 10, testimony: 10, finances: 30, energy: 0 }, b: { label: "Deixar escuro", spirit: -5, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧼", text: "Material de limpeza acabou. Você compra?", a: { label: "Comprar", spirit: 5, testimony: 10, finances: 30, energy: 0 }, b: { label: "Limpar c/ água", spirit: -5, testimony: -5, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🎁", text: "Presente coletivo pro Pastor.", a: { label: "Participar", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Não dar", spirit: 0, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚗", text: "Carona pro líder (gasolina).", a: { label: "Levar", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Negar", spirit: -5, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💊", text: "Dor nas costas. Fisioterapia cara.", a: { label: "SUS", spirit: 0, testimony: 0, finances: 30, energy: 0 }, b: { label: "Não tratar", spirit: 0, testimony: 0, finances: 0, energy: -40, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧾", text: "Dívida no cartão.", a: { label: "Pagar mínimo", spirit: 0, testimony: 0, finances: 30, energy: 0 }, b: { label: "Calote", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🥤", text: "Sede. Água da rua é cara.", a: { label: "Beber da torneira", spirit: 5, testimony: 0, finances: 30, energy: 0 }, b: { label: "Passar sede", spirit: 0, testimony: 0, finances: 0, energy: -20, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    spi: [
      { emoji: "🥱", text: "Sono no culto.", a: { label: "Lavar rosto", spirit: 30, testimony: 0, finances: 0, energy: 5 }, b: { label: "Dormir na porta", spirit: -20, testimony: -30, finances: 0, energy: 10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "😠", text: "Líder injusto.", a: { label: "Orar por ele", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Rebelar-se", spirit: -30, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📱", text: "Vício em celular na escala.", a: { label: "Desligar", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Jogar", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👀", text: "Olhar para mulher/homem alheio.", a: { label: "Vigiar", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Cobiçar", spirit: -30, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🗣️", text: "Falaram mal de você.", a: { label: "Ignorar", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Brigar", spirit: -20, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🙏", text: "Sem vontade de orar.", a: { label: "Orar forçado", spirit: 30, testimony: 0, finances: 0, energy: -5 }, b: { label: "Parar", spirit: -30, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤥", text: "Mentir pro Pastor sobre atraso.", a: { label: "Verdade", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Mentira", spirit: -20, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤬", text: "Palavrão escapou.", a: { label: "Pedir perdão", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Xingar mais", spirit: -20, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍷", text: "Beber escondido.", a: { label: "Confessar", spirit: 30, testimony: -10, finances: 0, energy: 0 }, b: { label: "Esconder", spirit: -40, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧙‍♀️", text: "Horóscopo.", a: { label: "Não ler", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Acreditar", spirit: -20, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📺", text: "Filme adulto.", a: { label: "Não ver", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Ver", spirit: -50, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "⛪", text: "Pensar em sair da igreja.", a: { label: "Ficar firme", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Sair", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    ene: [
      { emoji: "🧹", text: "Faxina pesada sozinho.", a: { label: "Terminar", spirit: 10, testimony: 10, finances: 0, energy: 30 }, b: { label: "Desistir", spirit: -10, testimony: -20, finances: 0, energy: 10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤒", text: "Febre de 39 graus na escala.", a: { label: "Avisar e faltar", spirit: 0, testimony: 0, finances: 0, energy: 30 }, b: { label: "Desmaiar lá", spirit: 5, testimony: 5, finances: 0, energy: -50, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💤", text: "Dormiu 2h essa noite.", a: { label: "Tomar café", spirit: 0, testimony: 0, finances: -5, energy: 30 }, b: { label: "Dormir no culto", spirit: -10, testimony: -20, finances: 0, energy: 10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🦵", text: "Dor nas pernas de ficar em pé.", a: { label: "Aguentar", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Sentar no chão", spirit: -5, testimony: -20, finances: 0, energy: 5, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🥪", text: "Jejum forçado (sem comida).", a: { label: "Orar", spirit: 10, testimony: 0, finances: 0, energy: 30 }, b: { label: "Passar mal", spirit: 0, testimony: -5, finances: 0, energy: -30, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🎒", text: "Carregar caixa de som.", a: { label: "Levar", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Derrubar", spirit: -10, testimony: -10, finances: -50, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚶", text: "Voltar a pé de madrugada.", a: { label: "Ir", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Dormir na rua", spirit: -10, testimony: -10, finances: 0, energy: -30, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🌧️", text: "Chuva e frio na porta.", a: { label: "Ficar firme", spirit: 10, testimony: 10, finances: 0, energy: 30 }, b: { label: "Entrar", spirit: -5, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚽", text: "Banheiro imundo pra limpar.", a: { label: "Limpar", spirit: 10, testimony: 10, finances: 0, energy: 30 }, b: { label: "Vomitar", spirit: -5, testimony: -5, finances: 0, energy: -10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤕", text: "Caiu da escada.", a: { label: "Levantar", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Ir embora", spirit: -5, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🥵", text: "Calor de 40 graus no terno.", a: { label: "Suportar", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Tirar camisa", spirit: -10, testimony: -30, finances: 0, energy: 10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🦟", text: "Mosquitos na recepção.", a: { label: "Matar", spirit: 0, testimony: 0, finances: 0, energy: 30 }, b: { label: "Abandonar posto", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    tes: [
      { emoji: "🍻", text: "Bebeu na festa da empresa.", a: { label: "Arrependimento", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Beber mais", spirit: -30, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👩‍❤️‍💋‍👨", text: "Traição emocional.", a: { label: "Cortar", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Adulterar", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💰", text: "Pegou dinheiro da oferta.", a: { label: "Devolver", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Roubar", spirit: -50, testimony: -50, finances: 20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤬", text: "Xingou o pastor.", a: { label: "Pedir perdão", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Rebelar", spirit: -30, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤛", text: "Briga com vizinho.", a: { label: "Paz", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Agressão", spirit: -30, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚭", text: "Fumou.", a: { label: "Parar", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Continuar", spirit: -20, testimony: -30, finances: -10, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👗", text: "Roupa vulgar.", a: { label: "Trocar", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Usar", spirit: -10, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤥", text: "Falso testemunho.", a: { label: "Verdade", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Mentir", spirit: -20, testimony: -40, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏚️", text: "Casa suja e desordeira.", a: { label: "Arrumar", spirit: 5, testimony: 30, finances: 0, energy: -10 }, b: { label: "Viver assim", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💳", text: "Calote na praça.", a: { label: "Negociar", spirit: 0, testimony: 30, finances: -10, energy: 0 }, b: { label: "Esconder", spirit: -10, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🎭", text: "Hipocrisia.", a: { label: "Sinceridade", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Fingir", spirit: -20, testimony: -40, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📱", text: "Nudes.", a: { label: "Apagar", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Mandar", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ]
  },
  2: { // DIÁCONO
      fin: [
        { emoji: "🍷", text: "Ingredientes da Santa Ceia. Pagar?", a: { label: "Comprar", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Usar suco em pó", spirit: -10, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🚗", text: "Gasolina para visitar viúvas.", a: { label: "Encher tanque", spirit: 10, testimony: 10, finances: 30, energy: 0 }, b: { label: "Não ir", spirit: -5, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🍲", text: "Irmão pediu cesta básica.", a: { label: "Doar do bolso", spirit: 10, testimony: 10, finances: 30, energy: 0 }, b: { label: "Mandar orar", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🛠️", text: "Ferramenta da igreja quebrou na sua mão.", a: { label: "Repor", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Esconder", spirit: -20, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ],
      spi: [
        { emoji: "⏳", text: "Marta ou Maria? Só trabalho, sem culto.", a: { label: "Sentar e ouvir", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Reclamar no fundo", spirit: -20, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🗣️", text: "Criticado pelo serviço.", a: { label: "Humildade", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Largar cargo", spirit: -30, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🔄", text: "Rotina religiosa mecânica.", a: { label: "Buscar renovo", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Fazer por fazer", spirit: -20, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "👿", text: "Tentação no aconselhamento.", a: { label: "Fugir", spirit: 30, testimony: 10, finances: 0, energy: 0 }, b: { label: "Ceder", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ],
      ene: [
        { emoji: "🪑", text: "Carregar 200 cadeiras sozinho.", a: { label: "Pedir ajuda", spirit: 0, testimony: 5, finances: 0, energy: 30 }, b: { label: "Desmaiar de dor", spirit: 5, testimony: 0, finances: 0, energy: -50, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🚽", text: "Banheiro entupiu no meio do culto.", a: { label: "Resolver", spirit: 10, testimony: 10, finances: 0, energy: 30 }, b: { label: "Fingir demência", spirit: -10, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🌃", text: "Levar membros em casa até 2am.", a: { label: "Servir sorrindo", spirit: 10, testimony: 10, finances: -10, energy: 30 }, b: { label: "Dormir no volante", spirit: 0, testimony: 0, finances: -50, energy: -50, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🧹", text: "Limpeza pós-evento gigante.", a: { label: "Força extra", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Fugir pelos fundos", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ],
      tes: [
        { emoji: "🗯️", text: "Fofoca na cozinha da igreja.", a: { label: "Cortar assunto", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Participar", spirit: -20, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "😤", text: "Perdeu a paciência servindo.", a: { label: "Pedir desculpa", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Jogar bandeja", spirit: -30, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "😒", text: "Cara feia na porta.", a: { label: "Sorrir forçado", spirit: 0, testimony: 30, finances: 0, energy: -5 }, b: { label: "Tratar mal visita", spirit: -20, testimony: -40, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "💤", text: "Dormiu servindo a ceia.", a: { label: "Acordar rápido", spirit: 0, testimony: 30, finances: 0, energy: 5 }, b: { label: "Derrubar bandeja", spirit: -10, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ]
  },
  3: { // PRESBITERO
    fin: [
      { emoji: "💼", text: "Desemprego. Dízimo alto.", a: { label: "Dizimar", spirit: 15, testimony: 5, finances: 30, energy: 0 }, b: { label: "Não dizimar", spirit: -10, testimony: 0, finances: 10, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚗", text: "Carro fundiu. Pregação longe.", a: { label: "Uber (caro)", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Não ir", spirit: -5, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍽️", text: "Jantar para visitantes. Sem grana.", a: { label: "Fazer simples", spirit: 5, testimony: 5, finances: 30, energy: -5 }, b: { label: "Mandar embora", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏥", text: "Filho doente. Hospital particular?", a: { label: "Pagar", spirit: 0, testimony: 5, finances: 30, energy: 0 }, b: { label: "Deixar sofrer", spirit: -20, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏚️", text: "Telhado de casa caiu.", a: { label: "Arrumar", spirit: 0, testimony: 0, finances: 30, energy: -10 }, b: { label: "Morar na igreja", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👔", text: "Ternos velhos. Comprar?", a: { label: "Comprar", spirit: 0, testimony: 5, finances: 30, energy: 0 }, b: { label: "Andar mulambo", spirit: -5, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧾", text: "Nome no SPC. Vergonha.", a: { label: "Pagar dívida", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Ignorar", spirit: -10, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "⛽", text: "Gasolina pra visitar ovelhas.", a: { label: "Pagar", spirit: 10, testimony: 10, finances: 30, energy: 0 }, b: { label: "Não visitar", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🎁", text: "Aniversário da esposa. Esquecer?", a: { label: "Comprar flor", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Esquecer", spirit: -20, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📚", text: "Curso teológico. Pagar?", a: { label: "Estudar", spirit: 10, testimony: 5, finances: 30, energy: -10 }, b: { label: "Não estudar", spirit: -5, testimony: -5, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🥣", text: "Faltou comida em casa.", a: { label: "Pedir ajuda", spirit: 5, testimony: 0, finances: 30, energy: 0 }, b: { label: "Roubar", spirit: -50, testimony: -50, finances: 10, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💡", text: "Luz cortada.", a: { label: "Pagar", spirit: 0, testimony: 0, finances: 30, energy: 0 }, b: { label: "Gato", spirit: -30, testimony: -40, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    spi: [
      { emoji: "🐺", text: "Dúvida da salvação.", a: { label: "Buscar Deus", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Apostatar", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🔥", text: "Pecado oculto.", a: { label: "Confessar", spirit: 30, testimony: -5, finances: 0, energy: 0 }, b: { label: "Manter", spirit: -40, testimony: 0, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤬", text: "Raiva do Pastor.", a: { label: "Perdoar", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Rebelião", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💤", text: "Frieza espiritual.", a: { label: "Jejum", spirit: 30, testimony: 0, finances: 0, energy: -10 }, b: { label: "Abandonar", spirit: -30, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📺", text: "Pornografia.", a: { label: "Arrependimento", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Vício", spirit: -50, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤥", text: "Pregação copiada (plágio).", a: { label: "Estudar", spirit: 30, testimony: 5, finances: 0, energy: -10 }, b: { label: "Copiar sempre", spirit: -20, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👑", text: "Orgulho do cargo.", a: { label: "Humildade", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Soberba", spirit: -30, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👀", text: "Olhar impuro.", a: { label: "Vigiar", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Adulterar", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🗣️", text: "Murmuração.", a: { label: "Agradecer", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Reclamar", spirit: -20, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🙏", text: "Sem vida de oração.", a: { label: "Voltar a orar", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Secar", spirit: -30, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧙‍♀️", text: "Simpatia.", a: { label: "Rejeitar", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Fazer", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍷", text: "Beber socialmente.", a: { label: "Não beber", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Embriagar", spirit: -40, testimony: -40, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    ene: [
      { emoji: "🛌", text: "Burnout. Não levanta.", a: { label: "Descansar", spirit: 0, testimony: 0, finances: 0, energy: 30 }, b: { label: "Desistir de tudo", spirit: -20, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🎤", text: "Pregar 3x no dia. Exausto.", a: { label: "Pregar", spirit: 10, testimony: 10, finances: 0, energy: 30 }, b: { label: "Fugir", spirit: -10, testimony: -20, finances: 0, energy: 10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤧", text: "Pneumonia. Pregar?", a: { label: "Hospital", spirit: 0, testimony: 0, finances: -10, energy: 30 }, b: { label: "Morrer no altar", spirit: 5, testimony: 5, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚗", text: "Dirigir 500km pra pregar.", a: { label: "Ir", spirit: 10, testimony: 10, finances: -20, energy: 30 }, b: { label: "Não ir", spirit: -10, testimony: -20, finances: 0, energy: 10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍽️", text: "Jejum de 3 dias seco.", a: { label: "Orar", spirit: 20, testimony: 0, finances: 0, energy: 30 }, b: { label: "Desmaiar/Comer", spirit: -5, testimony: 0, finances: 0, energy: 10, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👶", text: "Filho recém-nascido. Sem dormir.", a: { label: "Cuidar", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Abandonar família", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📞", text: "Telefone toca de madrugada.", a: { label: "Atender", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Desligar na cara", spirit: -5, testimony: -10, finances: 0, energy: 5, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏗️", text: "Ajudar na obra física.", a: { label: "Trabalhar", spirit: 5, testimony: 10, finances: 0, energy: 30 }, b: { label: "Dizer 'sou líder'", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧠", text: "Estafa mental.", a: { label: "Terapia", spirit: 5, testimony: 0, finances: -10, energy: 30 }, b: { label: "Surto", spirit: -20, testimony: -20, finances: 0, energy: -50, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚶", text: "Visitar 10 casas a pé.", a: { label: "Ir", spirit: 10, testimony: 10, finances: 0, energy: 30 }, b: { label: "Mentir que foi", spirit: -20, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍛", text: "Comida estragada na visita.", a: { label: "Comer", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Cuspir", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🌞", text: "Sol quente na cabeça.", a: { label: "Aguentar", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Desmaiar", spirit: 0, testimony: 0, finances: 0, energy: -30, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    tes: [
      { emoji: "👩‍❤️‍💋‍👨", text: "Caso com a secretária.", a: { label: "Arrepender/Fugir", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Adulterar", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💰", text: "Desvio de dinheiro da obra.", a: { label: "Não pegar", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Roubar", spirit: -50, testimony: -50, finances: 20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤛", text: "Bateu na esposa/marido.", a: { label: "Nunca!", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Agressão", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍻", text: "Bêbado na rua.", a: { label: "Jamais", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Beber", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚔", text: "Preso por corrupção.", a: { label: "Honestidade", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Crime", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤥", text: "Mentira no púlpito.", a: { label: "Verdade", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Falso testemunho", spirit: -30, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤬", text: "Xingou membro publicamente.", a: { label: "Pedir perdão", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Humilhar", spirit: -40, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👙", text: "Foto indecente vazada.", a: { label: "Não tirar", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Vazou", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏳️‍🌈", text: "Vida dupla.", a: { label: "Sinceridade", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Hipocrisia", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🐺", text: "Divisão na igreja.", a: { label: "Unidade", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Dividir", spirit: -40, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💼", text: "Negócio ilícito.", a: { label: "Trabalho honesto", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Golpe", spirit: -50, testimony: -50, finances: 20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏚️", text: "Família destruída.", a: { label: "Cuidar casa", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Abandonar lar", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ]
  },
  4: { // EVANGELISTA
      fin: [
        { emoji: "🔊", text: "Caixa de som queimou na cruzada.", a: { label: "Pagar conserto", spirit: 5, testimony: 10, finances: 30, energy: 0 }, b: { label: "Gritar sem som", spirit: -5, testimony: -5, finances: 0, energy: -20, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🎫", text: "Passagem para missão. Sem verba.", a: { label: "Vender bens", spirit: 10, testimony: 10, finances: 30, energy: 0 }, b: { label: "Cancelar missão", spirit: -20, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "💰", text: "Oferta missionária roubada.", a: { label: "Repor do bolso", spirit: 10, testimony: 10, finances: 30, energy: 0 }, b: { label: "Acusar sem prova", spirit: -20, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🏨", text: "Hotel na viagem. Sem dinheiro.", a: { label: "Dormir no carro", spirit: 5, testimony: 5, finances: 30, energy: -30 }, b: { label: "Calote no hotel", spirit: -20, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ],
      spi: [
        { emoji: "🏜️", text: "Deserto espiritual pós-cruzada.", a: { label: "Retiro", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Fingir unção", spirit: -50, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🦚", text: "Orgulho pelos milagres.", a: { label: "Dar glória a Deus", spirit: 30, testimony: 10, finances: 0, energy: 0 }, b: { label: "Se achar", spirit: -40, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "📉", text: "Ninguém se converteu hoje.", a: { label: "Perseverar", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Desanimar", spirit: -30, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "⚔️", text: "Ataque espiritual pesado.", a: { label: "Oração e Jejum", spirit: 30, testimony: 0, finances: 0, energy: -20 }, b: { label: "Medo", spirit: -50, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ],
      ene: [
        { emoji: "🌞", text: "Pregou no sol de meio-dia.", a: { label: "Beber água", spirit: 0, testimony: 0, finances: 0, energy: 30 }, b: { label: "Insolacao", spirit: 0, testimony: 0, finances: 0, energy: -50, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🚌", text: "3 dias de viagem de ônibus.", a: { label: "Alongar", spirit: 5, testimony: 0, finances: 0, energy: 30 }, b: { label: "Travar costas", spirit: -10, testimony: 0, finances: 0, energy: -40, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🗣️", text: "Voz acabou no meio da palavra.", a: { label: "Usar microfone", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Forçar grito", spirit: -5, testimony: 0, finances: 0, energy: -30, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🦟", text: "Dormir no chão da igreja.", a: { label: "Agradecer", spirit: 10, testimony: 10, finances: 0, energy: 30 }, b: { label: "Reclamar muito", spirit: -20, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ],
      tes: [
        { emoji: "🤥", text: "Aumentou número de conversões.", a: { label: "Falar a verdade", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Mentir relatórios", spirit: -30, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "😉", text: "Flerte após o culto.", a: { label: "Fugir da aparência", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Dar corda", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🤬", text: "Xingou um ateu que atrapalhou.", a: { label: "Pedir perdão", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Brigar na rua", spirit: -30, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "💰", text: "Cobrou cachê para pregar.", a: { label: "Devolver", spirit: 5, testimony: 30, finances: -20, energy: 0 }, b: { label: "Mercenário", spirit: -50, testimony: -50, finances: 20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ]
  },
  5: { // PASTOR
      fin: [
        { emoji: "🧾", text: "Aluguel da igreja atrasado.", a: { label: "Pedir oferta extra", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Fechar portas", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "💳", text: "Usou cartão pessoal pra obra.", a: { label: "Pagar fatura", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Nome sujo", spirit: -20, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🐑", text: "Ovelha precisa de fiança.", a: { label: "Pagar", spirit: 10, testimony: 10, finances: 30, energy: 0 }, b: { label: "Abandonar", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "📉", text: "Dízimos caíram 50%.", a: { label: "Cortar gastos", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Pedir empréstimo", spirit: -20, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ],
      spi: [
        { emoji: "🔥", text: "Burnout espiritual.", a: { label: "Tirar sabático", spirit: 30, testimony: 5, finances: 0, energy: 10 }, b: { label: "Pregar vazio", spirit: -50, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🙏", text: "Sem tempo para orar.", a: { label: "Priorizar Deus", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Só trabalhar", spirit: -30, testimony: -10, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "💔", text: "Amargura com ovelhas.", a: { label: "Perdoar", spirit: 30, testimony: 10, finances: 0, energy: 0 }, b: { label: "Ferir no púlpito", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🌑", text: "Pecado oculto na liderança.", a: { label: "Confessar", spirit: 30, testimony: -10, finances: 0, energy: 0 }, b: { label: "Encobrir", spirit: -100, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ],
      ene: [
        { emoji: "📞", text: "Ligação 3 da manhã: suicídio.", a: { label: "Ir lá agora", spirit: 10, testimony: 10, finances: 0, energy: 30 }, b: { label: "Desligar", spirit: -50, testimony: -50, finances: 0, energy: 10, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🏥", text: "Dia todo em hospital.", a: { label: "Descansar depois", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Exaustão total", spirit: 0, testimony: 0, finances: 0, energy: -50, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "💑", text: "Maratona de aconselhamento.", a: { label: "Limitar horário", spirit: 5, testimony: 5, finances: 0, energy: 30 }, b: { label: "Absorver tudo", spirit: -20, testimony: 0, finances: 0, energy: -40, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "📝", text: "Preparar sermão de madrugada.", a: { label: "Dormir um pouco", spirit: 5, testimony: 0, finances: 0, energy: 30 }, b: { label: "Virar a noite", spirit: 5, testimony: 5, finances: 0, energy: -40, fail: "GAME_OVER_OR_DEMOTE" } }
      ],
      tes: [
        { emoji: "👑", text: "Acusado de favoritismo.", a: { label: "Ser justo", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Defender amigos", spirit: -30, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "🏠", text: "Filho rebelde exposto.", a: { label: "Amar e disciplinar", spirit: 10, testimony: 30, finances: 0, energy: 0 }, b: { label: "Expulsar de casa", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "💸", text: "Boato de desvio de verba.", a: { label: "Abrir contas", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Se ofender", spirit: -20, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
        { emoji: "😡", text: "Explodiu em reunião.", a: { label: "Pedir perdão", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Autoritarismo", spirit: -40, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
      ]
  },
  6: { // PRESIDENTE
    fin: [
      { emoji: "📉", text: "Denominação faliu.", a: { label: "Vender templos", spirit: 0, testimony: -20, finances: 30, energy: 0 }, b: { label: "Fechar tudo", spirit: -50, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚔", text: "Bens bloqueados justiça.", a: { label: "Advogado", spirit: 0, testimony: -10, finances: 30, energy: 0 }, b: { label: "Laranjas", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏦", text: "Dívida 100 milhões.", a: { label: "Negociar", spirit: 0, testimony: 0, finances: 30, energy: 0 }, b: { label: "Calote", spirit: -20, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "✈️", text: "Jatinho apreendido.", a: { label: "Pagar multa", spirit: 0, testimony: -10, finances: 30, energy: 0 }, b: { label: "Tráfico?", spirit: -50, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏰", text: "Mansão penhorada.", a: { label: "Mudar p/ apto", spirit: 5, testimony: 0, finances: 30, energy: 0 }, b: { label: "Resistir", spirit: -20, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📺", text: "Multa da TV.", a: { label: "Pagar", spirit: 0, testimony: 0, finances: 30, energy: 0 }, b: { label: "Não pagar", spirit: -10, testimony: -20, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧾", text: "Sonegação fiscal.", a: { label: "Pagar impostos", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Sonegar", spirit: -50, testimony: -50, finances: 20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤝", text: "Perdeu patrocinadores.", a: { label: "Cortar luxos", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Dinheiro sujo", spirit: -50, testimony: -50, finances: 50, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🎓", text: "Faculdade faliu.", a: { label: "Fechar", spirit: 0, testimony: -10, finances: 30, energy: 0 }, b: { label: "Golpe alunos", spirit: -50, testimony: -50, finances: 20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏥", text: "Hospital fechou.", a: { label: "Vender prédio", spirit: 0, testimony: -10, finances: 30, energy: 0 }, b: { label: "Abandonar", spirit: -20, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚌", text: "Frota sucateada.", a: { label: "Leilão", spirit: 0, testimony: 0, finances: 30, energy: 0 }, b: { label: "Acidentes", spirit: -50, testimony: -50, finances: -50, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💳", text: "Sem crédito na praça.", a: { label: "Viver à vista", spirit: 5, testimony: 5, finances: 30, energy: 0 }, b: { label: "Agiota", spirit: -50, testimony: -50, finances: 20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    spi: [
      { emoji: "🐺", text: "Vendeu a alma.", a: { label: "Arrepender", spirit: 30, testimony: -10, finances: 0, energy: 0 }, b: { label: "Pacto", spirit: -100, testimony: -100, finances: 50, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🧙", text: "Maçonaria.", a: { label: "Sair", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Grau 33", spirit: -50, testimony: -50, finances: 20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👑", text: "Se acha Deus.", a: { label: "Humilhar-se", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Idolatria", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "📖", text: "Negou a Bíblia.", a: { label: "Voltar", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Ateísmo", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍷", text: "Alcoólatra.", a: { label: "Internar", spirit: 30, testimony: -20, finances: 0, energy: 0 }, b: { label: "Beber", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💉", text: "Viciado em drogas.", a: { label: "Tratar", spirit: 30, testimony: -20, finances: 0, energy: 0 }, b: { label: "Overdose", spirit: -100, testimony: -100, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤬", text: "Blasfêmia.", a: { label: "Perdão", spirit: 30, testimony: -10, finances: 0, energy: 0 }, b: { label: "Blasfemar", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏳️‍🌈", text: "Aprovar pecado.", a: { label: "Não", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Sim", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤥", text: "Falso profeta.", a: { label: "Parar", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Enganar", spirit: -50, testimony: -50, finances: 20, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🕍", text: "Sincretismo.", a: { label: "Puro", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Misturar", spirit: -50, testimony: -50, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💰", text: "Mercadores da fé.", a: { label: "Expulsar", spirit: 30, testimony: 5, finances: 0, energy: 0 }, b: { label: "Vender tudo", spirit: -50, testimony: -50, finances: 50, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👻", text: "Possessão.", a: { label: "Libertação", spirit: 30, testimony: 0, finances: 0, energy: 0 }, b: { label: "Fim", spirit: -100, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    ene: [
      { emoji: "🧠", text: "Demência.", a: { label: "Aposentar", spirit: 5, testimony: 10, finances: 0, energy: 30 }, b: { label: "Ficar", spirit: -20, testimony: -30, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🏥", text: "Câncer terminal.", a: { label: "Tratar/Orar", spirit: 10, testimony: 10, finances: -20, energy: 30 }, b: { label: "Desistir", spirit: 0, testimony: 0, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚑", text: "Infarto fulminante.", a: { label: "UTI", spirit: 0, testimony: 0, finances: -30, energy: 30 }, b: { label: "Morte", spirit: 0, testimony: 0, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🛌", text: "Coma.", a: { label: "Acordar", spirit: 10, testimony: 10, finances: 0, energy: 30 }, b: { label: "Morte", spirit: 0, testimony: 0, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🤯", text: "AVC.", a: { label: "Tratar", spirit: 0, testimony: 0, finances: -20, energy: 30 }, b: { label: "Sequela grave", spirit: 0, testimony: 0, finances: 0, energy: -50, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👴", text: "Velhice extrema.", a: { label: "Passar bastão", spirit: 10, testimony: 10, finances: 0, energy: 30 }, b: { label: "Morrer no cargo", spirit: 0, testimony: 0, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍬", text: "Diabetes.", a: { label: "Insulina", spirit: 0, testimony: 0, finances: -10, energy: 30 }, b: { label: "Amputar pé", spirit: 0, testimony: 0, finances: 0, energy: -50, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🦠", text: "Vírus mortal.", a: { label: "Isolar", spirit: 0, testimony: 0, finances: 0, energy: 30 }, b: { label: "Morrer", spirit: 0, testimony: 0, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💉", text: "Overdose remédios.", a: { label: "Hospital", spirit: 0, testimony: -10, finances: -10, energy: 30 }, b: { label: "Morte", spirit: 0, testimony: -50, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🍽️", text: "Obesidade.", a: { label: "Bariátrica", spirit: 0, testimony: 0, finances: -30, energy: 30 }, b: { label: "Ataque cardíaco", spirit: 0, testimony: 0, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🚗", text: "Acidente grave.", a: { label: "Sobreviver", spirit: 10, testimony: 10, finances: -20, energy: 30 }, b: { label: "Morte", spirit: 0, testimony: 0, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "🔫", text: "Tiro.", a: { label: "Cirurgia", spirit: 0, testimony: 0, finances: -20, energy: 30 }, b: { label: "Morte", spirit: 0, testimony: 0, finances: 0, energy: -100, fail: "GAME_OVER_OR_DEMOTE" } }
    ],
    tes: [
      { emoji: "🚔", text: "Preso PF (Lavagem).", a: { label: "Advogado", spirit: 0, testimony: 30, finances: -50, energy: 0 }, b: { label: "Cadeia", spirit: -50, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👩", text: "Amante (Escândalo).", a: { label: "Renunciar", spirit: 5, testimony: 30, finances: 0, energy: 0 }, b: { label: "Manter", spirit: -50, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "💰", text: "Roubo milhões.", a: { label: "Devolver", spirit: 5, testimony: 30, finances: -50, energy: 0 }, b: { label: "Fugir país", spirit: -50, testimony: -100, finances: 50, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } },
      { emoji: "👙", text: "Pedofilia.", a: { label: "Entregar-se", spirit: 0, testimony: 30, finances: 0, energy: 0 }, b: { label: "Fugir", spirit: -50, testimony: -100, finances: 0, energy: 0, fail: "GAME_OVER_OR_DEMOTE" } }
    ]
  }
};