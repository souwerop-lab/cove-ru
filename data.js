// Данные конфигуратора: ткани, ножки, размеры, цена (в ₽) и срок. Общий модуль для 3D и интерфейса.
export const FABRICS = [
  { id: 'oat',    name: 'Бежевое букле',     code: 'B-102', color: '#DDD3C0', delta: 0,   weeks: 5, kind: 'boucle',  tone: '#D9CDB6', note: 'Букле из\u00a0хлопка и\u00a0шерсти. Мягкое, с\u00a0лёгкой фактурой.' },
  { id: 'sage',   name: 'Шалфейный лён',     code: 'L-310', color: '#B2BC9F', delta: 3500,  weeks: 5, kind: 'linen',   tone: '#B3BFA0', note: 'Мягкий европейский лён с\u00a0неровной фактурой нити.' },
  { id: 'moss',   name: 'Оливковая шерсть',      code: 'W-204', color: '#6B7A4B', delta: 7000,  weeks: 5, kind: 'wool',    tone: '#7A8A57', note: 'Плотная шерсть. Устойчива к\u00a0износу и\u00a0держит форму.' },
  { id: 'dusk',   name: 'Синяя шерсть',      code: 'W-221', color: '#46597A', delta: 7000,  weeks: 5, kind: 'wool',    tone: '#53688C', note: 'Та\u00a0же шерсть, глубокий чернильно-синий цвет.' },
  { id: 'plum',   name: 'Сливовый велюр',    code: 'V-518', color: '#7A3F55', delta: 11000, weeks: 5, kind: 'velvet',  tone: '#8A4A63', note: 'Велюр из\u00a0хлопковой смеси. Цвет меняется от\u00a0света.' },
  { id: 'cognac', name: 'Коньячная кожа', code: 'H-730', color: '#8A4724', delta: 38000, weeks: 6, kind: 'leather', tone: '#B5683A', note: 'Натуральная кожа растительного дубления. Делаем на\u00a0неделю дольше.' },
];
export const LEGS = [
  { id: 'oak',    name: 'Натуральный дуб',   from: 'из\u00a0натурального дуба', code: 'O-10', delta: 0,   kind: 'wood',  wood: '#C4A57C', metal: 0,   rough: .55, chip: '#C4A57C' },
  { id: 'walnut', name: 'Морёный орех', from: 'из\u00a0морёного ореха', code: 'O-24', delta: 5500,  kind: 'wood',  wood: '#5C3B27', metal: 0,   rough: .5,  chip: '#5C3B27' },
  { id: 'steel',  name: 'Чёрная матовая сталь', from: 'из\u00a0чёрной матовой стали', code: 'S-01', delta: 3500, kind: 'metal', color: '#1B1B1D', metal: .85, rough: .5, chip: '#1B1B1D' },
  { id: 'brass',  name: 'Сатинированная латунь', from: 'из\u00a0сатинированной латуни', code: 'S-07', delta: 12500, kind: 'metal', color: '#C9A15A', metal: 1,   rough: .32, chip: '#C9A15A' },
];
export const SIZES = [
  { id: 'compact',  name: 'Компакт',  w: 70, d: 74, h: 76, base: 80000,  sx: 0.88, sz: 0.95 },
  { id: 'standard', name: 'Стандарт', w: 80, d: 78, h: 78, base: 98000, sx: 1,    sz: 1 },
  { id: 'wide',     name: 'Широкий',     w: 93, d: 82, h: 78, base: 116000, sx: 1.16, sz: 1.06 },
];
export const DEFAULT = { fabric: 'moss', legs: 'oak', size: 'standard' };
const by = (arr, id) => arr.find(x => x.id === id) || arr[0];
export const getFabric = id => by(FABRICS, id);
export const getLegs = id => by(LEGS, id);
export const getSize = id => by(SIZES, id);
export function price(cfg) {
  const s = getSize(cfg.size), f = getFabric(cfg.fabric), l = getLegs(cfg.legs);
  return { base: s.base, fabric: f.delta, legs: l.delta, total: s.base + f.delta + l.delta };
}
export function weeks(cfg) { return Math.max(getFabric(cfg.fabric).weeks, 5); }
export function shipDate(cfg, from = new Date()) {
  const d = new Date(from); d.setDate(d.getDate() + weeks(cfg) * 7);
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }).replace(' ', '\u00a0');
}
export const money = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0₽';
export function encode(cfg) { return `f=${cfg.fabric}&l=${cfg.legs}&s=${cfg.size}`; }
export function decode(str) {
  const p = new URLSearchParams(String(str || '').replace(/^#/, ''));
  const c = { ...DEFAULT };
  if (FABRICS.some(x => x.id === p.get('f'))) c.fabric = p.get('f');
  if (LEGS.some(x => x.id === p.get('l'))) c.legs = p.get('l');
  if (SIZES.some(x => x.id === p.get('s'))) c.size = p.get('s');
  return c;
}
export function orderCode(cfg) {
  const f = getFabric(cfg.fabric), l = getLegs(cfg.legs), s = getSize(cfg.size);
  return `COVE-${s.id[0].toUpperCase()}-${f.code}-${l.code}`;
}
