export type CharId =
  | "gato"
  | "coelho"
  | "pato"
  | "porco"
  | "macaco"
  | "pinguim"
  | "urso"
  | "lemure"
  | "cachorro";

export type ShotStyle =
  | "fish"
  | "carrot"
  | "coin"
  | "apple"
  | "banana"
  | "scoop"
  | "pop"
  | "pine"
  | "bone"
  | "paw";

export type SuperId =
  | "paws"
  | "carrots"
  | "fortune"
  | "fruit"
  | "boom"
  | "blizzard"
  | "beam"
  | "tropic"
  | "bones";

export type Animal = {
  id: CharId;
  name: string;
  shot: string;
  shotStyle: ShotStyle;
  superName: string;
  superId: SuperId;
  superBlurb: string;
};

export const ROSTER: Animal[] = [
  {
    id: "gato",
    name: "Gato branco",
    shot: "Peixe",
    shotStyle: "fish",
    superName: "Tempestade de Patinhas",
    superId: "paws",
    superBlurb: "Ondas de patas atravessam o lixo.",
  },
  {
    id: "coelho",
    name: "Coelho branco",
    shot: "Cenoura",
    shotStyle: "carrot",
    superName: "Fúria da Cenoura",
    superId: "carrots",
    superBlurb: "Chuva de cenouras energéticas.",
  },
  {
    id: "pato",
    name: "Pato marinheiro",
    shot: "Moeda",
    shotStyle: "coin",
    superName: "Fortuna Explosiva",
    superId: "fortune",
    superBlurb: "Moedas que buscam vários alvos.",
  },
  {
    id: "porco",
    name: "Porco rosa",
    shot: "Maçã",
    shotStyle: "apple",
    superName: "Explosão Frutal",
    superId: "fruit",
    superBlurb: "Uma maçã gigante estoura em fatias.",
  },
  {
    id: "macaco",
    name: "Macaco branco",
    shot: "Banana",
    shotStyle: "banana",
    superName: "Bumerangue Tropical",
    superId: "boom",
    superBlurb: "A banana atravessa, volta e atravessa de novo.",
  },
  {
    id: "pinguim",
    name: "Pinguim",
    shot: "Sorvete",
    shotStyle: "scoop",
    superName: "Nevasca",
    superId: "blizzard",
    superBlurb: "Onda fria que desacelera a queda.",
  },
  {
    id: "urso",
    name: "Urso polar",
    shot: "Picolé",
    shotStyle: "pop",
    superName: "Raio Glacial",
    superId: "beam",
    superBlurb: "Feixe contínuo bem na sua coluna.",
  },
  {
    id: "lemure",
    name: "Lêmure branco",
    shot: "Abacaxi",
    shotStyle: "pine",
    superName: "Explosão Tropical",
    superId: "tropic",
    superBlurb: "O abacaxi se parte em vários tiros.",
  },
  {
    id: "cachorro",
    name: "Cachorro branco",
    shot: "Osso",
    shotStyle: "bone",
    superName: "Chuva de Ossos",
    superId: "bones",
    superBlurb: "Uma leva de ossos cobre a pista.",
  },
];

export function animalById(id: CharId) {
  return ROSTER.find((a) => a.id === id) ?? ROSTER[0];
}

export type Mat = "papel" | "plastico" | "vidro" | "metal" | "organico" | "misto";
export type Behavior = "straight" | "accel" | "zigzag" | "spin" | "surprise";

export type TrashDef = {
  id: string;
  mat: Mat;
  name: string;
  hp: number;
  r: number;
  speed: number;
  score: number;
  behavior: Behavior;
  frag: boolean;
};

export const TRASH: TrashDef[] = [
  { id: "box", mat: "papel", name: "Caixa", hp: 2, r: 22, speed: 125, score: 20, behavior: "straight", frag: false },
  { id: "sheet", mat: "papel", name: "Folha", hp: 1, r: 16, speed: 175, score: 12, behavior: "zigzag", frag: false },
  { id: "news", mat: "papel", name: "Jornal", hp: 1, r: 18, speed: 150, score: 14, behavior: "spin", frag: false },
  { id: "mag", mat: "papel", name: "Revista", hp: 2, r: 18, speed: 140, score: 22, behavior: "straight", frag: false },
  { id: "pack", mat: "papel", name: "Envelope", hp: 1, r: 16, speed: 165, score: 16, behavior: "accel", frag: false },
  { id: "pet", mat: "plastico", name: "Garrafa PET", hp: 2, r: 18, speed: 150, score: 24, behavior: "straight", frag: false },
  { id: "bag", mat: "plastico", name: "Sacola", hp: 1, r: 24, speed: 115, score: 18, behavior: "zigzag", frag: false },
  { id: "cup", mat: "plastico", name: "Copo", hp: 1, r: 16, speed: 185, score: 16, behavior: "straight", frag: false },
  { id: "pot", mat: "plastico", name: "Pote", hp: 3, r: 20, speed: 130, score: 36, behavior: "straight", frag: false },
  { id: "wrap", mat: "plastico", name: "Embalagem", hp: 1, r: 15, speed: 200, score: 18, behavior: "spin", frag: false },
  { id: "lid", mat: "plastico", name: "Tampa", hp: 1, r: 12, speed: 230, score: 14, behavior: "surprise", frag: false },
  { id: "tray", mat: "plastico", name: "Bandeja", hp: 2, r: 26, speed: 105, score: 28, behavior: "straight", frag: false },
  { id: "gbottle", mat: "vidro", name: "Garrafa de vidro", hp: 2, r: 16, speed: 170, score: 30, behavior: "spin", frag: true },
  { id: "jar", mat: "vidro", name: "Pote de vidro", hp: 3, r: 18, speed: 140, score: 34, behavior: "straight", frag: true },
  { id: "flask", mat: "vidro", name: "Frasco", hp: 2, r: 16, speed: 160, score: 32, behavior: "accel", frag: true },
  { id: "shard", mat: "vidro", name: "Caco", hp: 1, r: 9, speed: 270, score: 8, behavior: "surprise", frag: false },
  { id: "can", mat: "metal", name: "Lata", hp: 3, r: 16, speed: 150, score: 32, behavior: "straight", frag: false },
  { id: "tin", mat: "metal", name: "Lata de conserva", hp: 4, r: 20, speed: 120, score: 48, behavior: "straight", frag: false },
  { id: "mcap", mat: "metal", name: "Tampa metálica", hp: 1, r: 11, speed: 220, score: 14, behavior: "spin", frag: false },
  { id: "scrap", mat: "metal", name: "Sucata", hp: 3, r: 18, speed: 140, score: 40, behavior: "zigzag", frag: false },
  { id: "peel", mat: "organico", name: "Casca", hp: 1, r: 16, speed: 175, score: 14, behavior: "spin", frag: false },
  { id: "fruit", mat: "organico", name: "Resto de fruta", hp: 2, r: 16, speed: 150, score: 20, behavior: "straight", frag: false },
  { id: "leaf", mat: "organico", name: "Folha", hp: 1, r: 14, speed: 200, score: 12, behavior: "zigzag", frag: false },
  { id: "scraps", mat: "organico", name: "Restos", hp: 2, r: 18, speed: 130, score: 22, behavior: "straight", frag: false },
  { id: "sack", mat: "misto", name: "Saco de lixo", hp: 3, r: 22, speed: 120, score: 36, behavior: "straight", frag: false },
  { id: "mixed", mat: "misto", name: "Mistura", hp: 2, r: 18, speed: 155, score: 26, behavior: "zigzag", frag: false },
  { id: "junk", mat: "misto", name: "Objeto", hp: 3, r: 18, speed: 140, score: 34, behavior: "accel", frag: false },
  { id: "stuffed", mat: "misto", name: "Sacola cheia", hp: 4, r: 24, speed: 100, score: 52, behavior: "straight", frag: false },
];

export function trashById(id: string) {
  return TRASH.find((t) => t.id === id) ?? TRASH[0];
}

export function poolFor(mats: Mat[]) {
  return TRASH.filter((t) => t.id !== "shard" && mats.includes(t.mat));
}

export type UpgradeId = "damage" | "rate" | "energy" | "life";

export type UpgradeDef = {
  id: UpgradeId;
  name: string;
  desc: string;
  max: number;
  costs: number[];
};

export const UPGRADES: UpgradeDef[] = [
  { id: "damage", name: "Patada forte", desc: "Cada tiro acerta mais forte.", max: 3, costs: [40, 90, 160] },
  { id: "rate", name: "Reflexo", desc: "Dispara mais rápido.", max: 3, costs: [40, 90, 160] },
  { id: "energy", name: "Pilha", desc: "Começa com a barra mais cheia.", max: 3, costs: [30, 70, 120] },
  { id: "life", name: "Fôlego", desc: "Entra na pista com uma vida a mais.", max: 2, costs: [80, 180] },
];

export type Save = {
  version: 1;
  coins: number;
  best: number;
  bestWave: number;
  lastChar: CharId;
  damage: number;
  rate: number;
  energy: number;
  life: number;
  muted: boolean;
};

export const SAVE_KEY = "bicharada-save-v1";

export function defaultSave(): Save {
  return {
    version: 1,
    coins: 0,
    best: 0,
    bestWave: 0,
    lastChar: "gato",
    damage: 0,
    rate: 0,
    energy: 0,
    life: 0,
    muted: false,
  };
}

export function loadSave(): Save {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw) as Partial<Save>;
    const base = defaultSave();
    const last = ROSTER.some((a) => a.id === parsed.lastChar) ? (parsed.lastChar as CharId) : base.lastChar;
    return {
      ...base,
      ...parsed,
      version: 1,
      lastChar: last,
      coins: clampNum(parsed.coins, 0, 999999),
      best: clampNum(parsed.best, 0, 9999999),
      bestWave: clampNum(parsed.bestWave, 0, 999),
      damage: clampNum(parsed.damage, 0, 3),
      rate: clampNum(parsed.rate, 0, 3),
      energy: clampNum(parsed.energy, 0, 3),
      life: clampNum(parsed.life, 0, 2),
      muted: Boolean(parsed.muted),
    };
  } catch {
    return defaultSave();
  }
}

export function writeSave(save: Save) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    /* ignore quota */
  }
}

function clampNum(n: unknown, min: number, max: number) {
  const v = typeof n === "number" && Number.isFinite(n) ? n : min;
  return Math.max(min, Math.min(max, Math.floor(v)));
}

export type Phase =
  | "home"
  | "select"
  | "prep"
  | "shop"
  | "records"
  | "play"
  | "pause"
  | "win"
  | "lose";

export type ItemKind = "heart" | "shield" | "bolt" | "coin" | "energy" | "mult";
