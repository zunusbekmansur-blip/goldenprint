export type Option = { id: string; label: string; k: number };

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon:
    | "IdCard"
    | "FileText"
    | "BookOpen"
    | "Flag"
    | "Sticker"
    | "Shirt"
    | "Coffee"
    | "CalendarDays"
    | "Image";
  /** units — цена за штуку, area — цена за м² */
  mode: "units" | "area";
  base: number;
  unit: string;
  minQty: number;
  sizes: Option[];
  materials: Option[];
  doubleSidedK?: number;
  days: string;
  features: string[];
  gradient: string;
  /** Фото реальной работы из /public/portfolio */
  photo?: string;
};

export const services: Service[] = [
  {
    slug: "vizitki",
    photo: "vizitki.jpg",
    title: "Визитки",
    short: "Классические, премиум, с тиснением и ламинацией",
    description:
      "Печатаем визитки на плотной бумаге от 300 г/м². Матовая и глянцевая ламинация, золотое тиснение, скругление углов. Готовность от 1 дня.",
    icon: "IdCard",
    mode: "units",
    base: 18,
    unit: "шт",
    minQty: 50,
    sizes: [
      { id: "90x50", label: "90×50 мм (стандарт)", k: 1 },
      { id: "85x55", label: "85×55 мм (евро)", k: 1.05 },
    ],
    materials: [
      { id: "mel300", label: "Мелованная 300 г/м²", k: 1 },
      { id: "lam", label: "С ламинацией (мат/глянец)", k: 1.4 },
      { id: "design", label: "Дизайнерская бумага", k: 2.2 },
      { id: "foil", label: "С золотым тиснением", k: 3 },
    ],
    doubleSidedK: 1.35,
    days: "1–2 дня",
    features: ["От 50 шт", "Ламинация", "Тиснение фольгой", "Скругление углов"],
    gradient: "from-[#111111] via-[#242424] to-[#3a3220]",
  },
  {
    slug: "listovki",
    photo: "listovki.jpg",
    title: "Листовки и флаеры",
    short: "Рекламные листовки А6–А4 для акций и раздачи",
    description:
      "Яркие листовки для промо-акций, меню, прайс-листов. Офсетное и цифровое качество, большие тиражи по выгодной цене.",
    icon: "FileText",
    mode: "units",
    base: 30,
    unit: "шт",
    minQty: 100,
    sizes: [
      { id: "a6", label: "А6 (105×148)", k: 0.6 },
      { id: "euro", label: "Евро (99×210)", k: 0.8 },
      { id: "a5", label: "А5 (148×210)", k: 1 },
      { id: "a4", label: "А4 (210×297)", k: 1.8 },
    ],
    materials: [
      { id: "mel130", label: "Мелованная 130 г/м²", k: 1 },
      { id: "mel170", label: "Мелованная 170 г/м²", k: 1.2 },
      { id: "offset", label: "Офсетная 80 г/м²", k: 0.7 },
    ],
    doubleSidedK: 1.4,
    days: "1–3 дня",
    features: ["От 100 шт", "Цветная печать 4+4", "Срочная печать"],
    gradient: "from-[#D4AF37] via-[#F5D77A] to-[#fff6d6]",
  },
  {
    slug: "buklety",
    photo: "menyu.jpg",
    title: "Буклеты, блокноты, каталоги",
    short: "Буклеты, брошюры, фирменные блокноты на пружине",
    description:
      "Буклеты в 2 и 3 сложения, каталоги и брошюры на скобе. Поможем с вёрсткой и подготовкой макета к печати.",
    icon: "BookOpen",
    mode: "units",
    base: 90,
    unit: "шт",
    minQty: 50,
    sizes: [
      { id: "a4-2", label: "А4, 2 сложения", k: 1 },
      { id: "a4-3", label: "А4, 3 сложения (евро)", k: 1.1 },
      { id: "cat8", label: "Каталог А5, 8 стр.", k: 2.4 },
      { id: "cat16", label: "Каталог А4, 16 стр.", k: 6 },
    ],
    materials: [
      { id: "mel150", label: "Мелованная 150 г/м²", k: 1 },
      { id: "mel200", label: "Мелованная 200 г/м²", k: 1.25 },
    ],
    days: "2–5 дней",
    features: ["Фальцовка", "Скрепление на скобу", "Вёрстка"],
    gradient: "from-[#242424] to-[#D4AF37]",
  },
  {
    slug: "bannery",
    photo: "banner.jpg",
    title: "Баннеры и широкоформат",
    short: "Баннеры, вывески, растяжки, плёнка, холст",
    description:
      "Широкоформатная печать любых размеров: баннеры с люверсами, самоклеящаяся плёнка, печать на холсте, ролл-апы и пресс-воллы.",
    icon: "Flag",
    mode: "area",
    base: 2500,
    unit: "м²",
    minQty: 1,
    sizes: [{ id: "custom", label: "Свой размер", k: 1 }],
    materials: [
      { id: "banner440", label: "Баннерная ткань 440 г", k: 1 },
      { id: "banner510", label: "Литой баннер 510 г", k: 1.3 },
      { id: "film", label: "Самоклеящаяся плёнка", k: 1.5 },
      { id: "canvas", label: "Холст", k: 2.4 },
    ],
    days: "1–2 дня",
    features: ["Любой размер", "Люверсы и проклейка", "Монтаж"],
    gradient: "from-[#111111] to-[#D4AF37]",
  },
  {
    slug: "nakleyki",
    photo: "stikerpak.jpg",
    title: "Наклейки и стикеры",
    short: "Стикеры с плоттерной резкой, этикетки, стикерпаки",
    description:
      "Наклейки любой формы с плоттерной резкой, этикетки для продукции, стикерпаки и наклейки на авто.",
    icon: "Sticker",
    mode: "units",
    base: 25,
    unit: "шт",
    minQty: 50,
    sizes: [
      { id: "5", label: "До 5×5 см", k: 1 },
      { id: "10", label: "До 10×10 см", k: 2.2 },
      { id: "a4", label: "Лист А4", k: 8 },
    ],
    materials: [
      { id: "paper", label: "Бумажная", k: 1 },
      { id: "vinyl", label: "Виниловая", k: 1.6 },
      { id: "clear", label: "Прозрачная", k: 1.9 },
      { id: "holo", label: "Голографическая", k: 2.6 },
    ],
    days: "1–3 дня",
    features: ["Любая форма", "Ламинация", "Влагостойкие"],
    gradient: "from-[#F5D77A] to-[#D4AF37]",
  },
  {
    slug: "pechat-na-odezhde",
    photo: "futbolki-semya.jpg",
    title: "Печать на одежде",
    short: "Футболки с принтом от 3 500 ₸, печать на вашей одежде от 2 000 ₸",
    description:
      "DTF-печать на футболках, худи, кепках и сумках: детские и взрослые футболки с принтом, семейные комплекты, корпоративный мерч. Печать от 1 штуки, выдерживает 50+ стирок.",
    icon: "Shirt",
    mode: "units",
    base: 4500,
    unit: "шт",
    minQty: 1,
    sizes: [
      { id: "std", label: "Принт до А4", k: 1 },
      { id: "a3", label: "Большой принт А3", k: 1.3 },
    ],
    materials: [
      { id: "adult", label: "Взрослая футболка с принтом", k: 1 },
      { id: "kids", label: "Детская футболка с принтом", k: 7 / 9 },
      { id: "own", label: "Печать на вашей футболке", k: 4 / 9 },
      { id: "hoodie", label: "Худи с принтом", k: 2.4 },
    ],
    doubleSidedK: 1.5,
    days: "1–3 дня",
    features: ["От 1 шт", "DTF-печать", "Выдерживает 50+ стирок", "Семейный комплект (3 футболки) — 12 900 ₸"],
    gradient: "from-[#242424] via-[#111111] to-[#242424]",
  },
  {
    slug: "suveniry",
    photo: "kruzhka-hameleon.jpg",
    title: "Кружки и сувениры",
    short: "Кружки, кружки-хамелеоны, именные мешочки, магниты",
    description:
      "Сублимационная печать на кружках, нанесение логотипа на ручки, блокноты, магниты и брелоки. Подарочная упаковка.",
    icon: "Coffee",
    mode: "units",
    base: 3500,
    unit: "шт",
    minQty: 1,
    sizes: [{ id: "std", label: "Стандарт", k: 1 }],
    materials: [
      { id: "mug", label: "Кружка белая", k: 1 },
      { id: "mugc", label: "Кружка хамелеон", k: 1.6 },
      { id: "bag", label: "Новогодний мешочек с именем", k: 0.2 },
      { id: "magnet", label: "Магнит", k: 0.3 },
      { id: "pen", label: "Ручка с логотипом", k: 0.15 },
    ],
    days: "1–2 дня",
    features: ["От 1 шт", "Подарочная упаковка", "Корпоративные подарки"],
    gradient: "from-[#D4AF37] to-[#242424]",
  },
  {
    slug: "kalendari",
    photo: "bloknoty-gp.jpg",
    title: "Календари и блокноты",
    short: "Квартальные, настенные, настольные домики",
    description:
      "Календари с вашим логотипом: квартальные трио, перекидные настенные, настольные домики и карманные.",
    icon: "CalendarDays",
    mode: "units",
    base: 250,
    unit: "шт",
    minQty: 10,
    sizes: [
      { id: "pocket", label: "Карманный", k: 0.15 },
      { id: "desk", label: "Настольный домик", k: 1 },
      { id: "wall", label: "Настенный перекидной", k: 4 },
      { id: "trio", label: "Квартальный трио", k: 6 },
    ],
    materials: [{ id: "mel", label: "Мелованная бумага", k: 1 }],
    days: "3–5 дней",
    features: ["С логотипом", "Ригель и курсор", "Корпоративные тиражи"],
    gradient: "from-[#F5D77A] via-[#D4AF37] to-[#111111]",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const qtyDiscounts = [
  { from: 1000, k: 0.6 },
  { from: 500, k: 0.7 },
  { from: 250, k: 0.8 },
  { from: 100, k: 0.9 },
  { from: 0, k: 1 },
];

export type CalcInput = {
  slug: string;
  sizeId: string;
  materialId: string;
  qty: number;
  doubleSided: boolean;
  urgent: boolean;
  design: boolean;
  width?: number; // м, для широкоформата
  height?: number;
};

export function calculate(input: CalcInput) {
  const s = getService(input.slug);
  if (!s) return { total: 0, unitPrice: 0, discount: 0 };
  const size = s.sizes.find((o) => o.id === input.sizeId) ?? s.sizes[0];
  const mat = s.materials.find((o) => o.id === input.materialId) ?? s.materials[0];
  const qty = Math.max(s.minQty, input.qty || 0);
  let unit = s.base * size.k * mat.k;
  if (input.doubleSided && s.doubleSidedK) unit *= s.doubleSidedK;
  let amount: number;
  let discount = 0;
  if (s.mode === "area") {
    const area = Math.max(0.5, (input.width || 1) * (input.height || 1));
    amount = unit * area * qty;
  } else {
    const d = qtyDiscounts.find((q) => qty >= q.from)!.k;
    discount = Math.round((1 - d) * 100);
    amount = unit * d * qty;
  }
  if (input.urgent) amount *= 1.5;
  if (input.design) amount += 5000;
  const total = Math.ceil(Math.round(amount) / 10) * 10;
  return { total, unitPrice: total / qty, discount };
}
