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
  /** Цена дизайна из прайса, ₸ */
  designPrice?: number;
  days: string;
  features: string[];
  gradient: string;
  /** Фото реальной работы из /public/portfolio */
  photo?: string;
};

/** Варианты с ценой из прайс-листа: k = цена / base */
function opts(base: number, rows: [string, string, number][]): Option[] {
  return rows.map(([id, label, price]) => ({ id, label, k: price / base }));
}
const one: Option[] = [{ id: "std", label: "Стандарт", k: 1 }];

export const services: Service[] = [
  {
    slug: "vizitki",
    photo: "vizitki.jpg",
    title: "Визитки",
    short: "100 визиток от 3 000 ₸: односторонние, двусторонние, с ламинацией",
    description:
      "Печатаем визитки на плотной бумаге. Односторонние и двусторонние, с ламинацией. Поможем с дизайном.",
    icon: "IdCard",
    mode: "units",
    base: 3000,
    unit: "уп. 100 шт",
    minQty: 1,
    sizes: opts(3000, [
      ["one", "100 шт, односторонние", 3000],
      ["two", "100 шт, двусторонние", 4000],
      ["lam", "100 шт, с ламинацией", 6000],
    ]),
    materials: one,
    designPrice: 1500,
    days: "1–2 дня",
    features: ["100 шт — 3 000 ₸", "Двусторонние — 4 000 ₸", "С ламинацией — 6 000 ₸", "Дизайн визитки — от 1 500 ₸"],
    gradient: "from-[#111111] via-[#242424] to-[#3a3220]",
  },
  {
    slug: "listovki",
    photo: "listovki.jpg",
    title: "Листовки и флаеры",
    short: "Листовки А6 от 50 ₸, А5 от 80 ₸, А4 от 150 ₸ за штуку",
    description:
      "Яркие листовки для промо-акций, меню, прайс-листов. Плакаты А3, сертификаты, дипломы и грамоты.",
    icon: "FileText",
    mode: "units",
    base: 50,
    unit: "шт",
    minQty: 1,
    sizes: opts(50, [
      ["a6", "Листовка А6", 50],
      ["a5", "Листовка А5", 80],
      ["a4", "Листовка А4", 150],
      ["poster", "Плакат А3", 700],
      ["diplom", "Диплом / грамота", 400],
      ["cert", "Сертификат", 500],
    ]),
    materials: one,
    designPrice: 2500,
    days: "1–3 дня",
    features: ["Листовки от 50 ₸/шт", "Плакаты А3 от 700 ₸", "Дизайн листовки — от 2 500 ₸"],
    gradient: "from-[#D4AF37] via-[#F5D77A] to-[#fff6d6]",
  },
  {
    slug: "buklety",
    photo: "menyu.jpg",
    title: "Буклеты, журналы, книги",
    short: "Евробуклеты от 250 ₸, журналы, книги, фотокниги, переплёт",
    description:
      "Евробуклеты, журналы, книги в мягком и твёрдом переплёте, выпускные альбомы и фотокниги. Переплёт и брошюровка документов, вёрстка.",
    icon: "BookOpen",
    mode: "units",
    base: 250,
    unit: "шт",
    minQty: 1,
    sizes: opts(250, [
      ["euro", "Евробуклет", 250],
      ["mag-a5", "Журнал А5, 20 страниц", 2500],
      ["mag-a4", "Журнал А4, 20 страниц", 4500],
      ["book-a5", "Книга А5, мягкий переплёт", 3500],
      ["book-a5h", "Книга А5, твёрдый переплёт", 7000],
      ["book-a4h", "Книга А4, твёрдый переплёт", 10000],
      ["album", "Выпускной альбом", 8000],
      ["fb15", "Фотокнига 15×15 см", 8000],
      ["fb20", "Фотокнига 20×20 см", 12000],
      ["fb2030", "Фотокнига 20×30 см", 15000],
      ["hard-a4", "Твёрдый переплёт А4 (диплом)", 5000],
    ]),
    materials: one,
    designPrice: 4000,
    days: "2–5 дней",
    features: ["Переплёт до 50 листов — 500 ₸", "Брошюровка на скобы — от 200 ₸", "Твёрдый переплёт — от 4 000 ₸", "Дизайн буклета — от 4 000 ₸"],
    gradient: "from-[#242424] to-[#D4AF37]",
  },
  {
    slug: "bannery",
    photo: "banner.jpg",
    title: "Баннеры и широкоформат",
    short: "Баннеры от 2 500 ₸/м², самоклейка от 3 500 ₸/м²",
    description:
      "Широкоформатная печать любых размеров: баннеры с обработкой краёв и люверсами, печать на самоклейке, информационные таблички, оформление витрин и вывески.",
    icon: "Flag",
    mode: "area",
    base: 2500,
    unit: "м²",
    minQty: 1,
    sizes: [{ id: "custom", label: "Свой размер", k: 1 }],
    materials: opts(2500, [
      ["banner", "Печать баннера", 2500],
      ["banner-edge", "Баннер с обработкой краёв", 3000],
      ["film", "Печать на самоклейке", 3500],
      ["film-lam", "Самоклейка с ламинацией", 5000],
    ]),
    designPrice: 3000,
    days: "1–2 дня",
    features: ["Любой размер", "Люверсы — от 150 ₸/шт", "Таблички — от 3 000 ₸", "Витрины и вывески — по расчёту"],
    gradient: "from-[#111111] to-[#D4AF37]",
  },
  {
    slug: "nakleyki",
    photo: "stikerpak.jpg",
    title: "Наклейки и стикеры",
    short: "Наклейки от 30 ₸, стикерпаки от 700 ₸, этикетки для товаров",
    description:
      "Наклейки любой формы с плоттерной резкой, этикетки для продукции, наклейки с логотипом, водостойкие наклейки и стикерпаки.",
    icon: "Sticker",
    mode: "units",
    base: 30,
    unit: "шт",
    minQty: 1,
    sizes: opts(30, [
      ["3", "Наклейка 3×3 см", 30],
      ["5", "Наклейка 5×5 см", 50],
      ["10", "Наклейка 10×10 см", 150],
      ["label", "Этикетка для товара", 30],
      ["logo", "Наклейка с логотипом", 50],
      ["water", "Водостойкая наклейка", 100],
      ["pack-a5", "Стикерпак А5", 700],
      ["pack-a4", "Стикерпак А4", 1200],
    ]),
    materials: one,
    designPrice: 2000,
    days: "1–3 дня",
    features: ["Любая форма", "Плоттерная резка — от 2 500 ₸/м²", "Водостойкие", "Дизайн этикетки — от 2 000 ₸"],
    gradient: "from-[#F5D77A] to-[#D4AF37]",
  },
  {
    slug: "pechat-na-odezhde",
    photo: "futbolki-semya.jpg",
    title: "Печать на одежде",
    short: "Футболки с принтом от 4 500 ₸, принт на вашей одежде от 500 ₸",
    description:
      "DTF-печать на футболках, худи, свитшотах, кепках и шопперах: семейные комплекты, корпоративный мерч, печать на вашей одежде. От 1 штуки.",
    icon: "Shirt",
    mode: "units",
    base: 4500,
    unit: "шт",
    minQty: 1,
    sizes: opts(4500, [
      ["tee", "Футболка с принтом", 4500],
      ["kids", "Детская футболка с принтом", 3500],
      ["hoodie", "Худи с принтом", 8500],
      ["sweat", "Свитшот с принтом", 7000],
      ["shopper", "Шоппер с принтом", 2500],
      ["cap", "Кепка с логотипом", 3500],
      ["own-text", "На вашей вещи: небольшая надпись", 500],
      ["own-a6", "На вашей вещи: принт А6", 1000],
      ["own-a5", "На вашей вещи: принт А5", 1500],
      ["own-a4", "На вашей вещи: принт А4", 2500],
      ["own-a3", "На вашей вещи: принт А3", 3500],
    ]),
    materials: one,
    days: "1–3 дня",
    features: ["От 1 шт", "DTF-печать", "Принт А6–А3 — 1 000–3 500 ₸", "Семейный комплект (3 футболки) — 12 900 ₸"],
    gradient: "from-[#242424] via-[#111111] to-[#242424]",
  },
  {
    slug: "suveniry",
    photo: "kruzhka-hameleon.jpg",
    title: "Кружки и сувениры",
    short: "Кружки от 2 500 ₸, хамелеоны, фотопазлы, магниты, брелоки",
    description:
      "Печать на кружках, кружки-хамелеоны и парные кружки, фотопазлы, фотомагниты, именные брелоки, коврики для мыши и новогодние мешочки с именем.",
    icon: "Coffee",
    mode: "units",
    base: 2500,
    unit: "шт",
    minQty: 1,
    sizes: opts(2500, [
      ["mug", "Кружка с фотографией", 2500],
      ["mug-color", "Кружка с цветной ручкой", 3000],
      ["mug-cham", "Кружка-хамелеон", 3500],
      ["mug-pair", "Парные кружки", 4500],
      ["puzzle-a5", "Фотопазл А5", 2500],
      ["puzzle-a4", "Фотопазл А4", 3500],
      ["magnet", "Фотомагнит", 700],
      ["keychain", "Именной брелок", 1000],
      ["mousepad", "Коврик для мыши с фото", 2500],
      ["bag", "Новогодний мешочек с именем", 700],
    ]),
    materials: one,
    days: "1–2 дня",
    features: ["От 1 шт", "Кружка-хамелеон — 3 500 ₸", "Фотопазлы — от 2 500 ₸", "Подарки с именем"],
    gradient: "from-[#D4AF37] to-[#242424]",
  },
  {
    slug: "kalendari",
    photo: "bloknoty-gp.jpg",
    title: "Календари и блокноты",
    short: "Календари от 100 ₸, блокноты от 1 500 ₸, ежедневники, бейджи",
    description:
      "Календари с вашим логотипом: карманные, А4, домики, перекидные и настенные. Блокноты с индивидуальной обложкой, ежедневники, бейджи и входные билеты.",
    icon: "CalendarDays",
    mode: "units",
    base: 100,
    unit: "шт",
    minQty: 1,
    sizes: opts(100, [
      ["pocket", "Карманный календарь", 100],
      ["a4", "Календарь А4", 500],
      ["desk", "Календарь-домик", 1500],
      ["flip", "Настольный перекидной календарь", 2500],
      ["wall", "Настенный календарь А3", 5000],
      ["notebook", "Блокнот с индивидуальной обложкой", 1500],
      ["diary", "Ежедневник с логотипом", 3500],
      ["badge", "Бейдж", 500],
      ["ticket", "Входной билет", 100],
    ]),
    materials: one,
    days: "3–5 дней",
    features: ["С логотипом", "Блокноты — от 1 500 ₸", "Ежедневники — от 3 500 ₸", "Корпоративные тиражи"],
    gradient: "from-[#F5D77A] via-[#D4AF37] to-[#111111]",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export type CalcInput = {
  slug: string;
  sizeId: string;
  materialId: string;
  qty: number;
  design: boolean;
  width?: number; // м, для широкоформата
  height?: number;
};

export function calculate(input: CalcInput) {
  const s = getService(input.slug);
  if (!s) return { total: 0, unitPrice: 0 };
  const size = s.sizes.find((o) => o.id === input.sizeId) ?? s.sizes[0];
  const mat = s.materials.find((o) => o.id === input.materialId) ?? s.materials[0];
  const qty = Math.max(s.minQty, input.qty || 0);
  const unit = s.base * size.k * mat.k;
  let amount: number;
  if (s.mode === "area") {
    const area = Math.max(0.5, (input.width || 1) * (input.height || 1));
    amount = unit * area * qty;
  } else {
    amount = unit * qty;
  }
  if (input.design && s.designPrice) amount += s.designPrice;
  const total = Math.ceil(Math.round(amount) / 10) * 10;
  return { total, unitPrice: total / qty };
}

/** Минимальная цена услуги для «от …» */
export function minPrice(s: Service) {
  return s.base * Math.min(...s.sizes.map((x) => x.k)) * Math.min(...s.materials.map((x) => x.k));
}
