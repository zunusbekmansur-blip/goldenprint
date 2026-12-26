// Реальные работы GoldenPrint (фото из Instagram @goldenprint_semey)
export const portfolio = [
  { title: "Семейные футболки «2027»", image: "futbolki-semya.jpg", kind: "pechat-na-odezhde", tag: "Печать на одежде", text: "Новогодний комплект для всей семьи: папа, мама, сын и дочь." },
  { title: "Кружка-хамелеон", image: "kruzhka-hameleon.jpg", kind: "suveniry", tag: "Кружки", text: "Чёрная кружка, на которой рисунок проявляется от горячего напитка." },
  { title: "Новогодние мешочки с именем", image: "meshochki.jpg", kind: "suveniry", tag: "Подарки", text: "Бархатные мешочки с индивидуальным принтом — 700 ₸ за штуку." },
  { title: "Стикерпак", image: "stikerpak.jpg", kind: "nakleyki", tag: "Наклейки", text: "Набор виниловых стикеров с плоттерной резкой по контуру." },
  { title: "Подарочные сертификаты", image: "sertifikat.jpg", kind: "vizitki", tag: "Сертификаты", text: "Яркие сертификаты с полем для имени и номинала." },
  { title: "Ленты с логотипом", image: "lenty-logo.jpg", kind: "suveniry", tag: "Ленты", text: "Атласная лента с логотипом цветочного магазина для упаковки букетов." },
  { title: "Меню для кафе", image: "menyu.jpg", kind: "buklety", tag: "Меню", text: "Меню на пружине с плотной обложкой." },
  { title: "Наклейки на бонбоньерки", image: "bonbonerki.jpg", kind: "nakleyki", tag: "Праздники", text: "Именные наклейки для тоя «Қырқынан шығару»." },
  { title: "Визитки GoldenPrint", image: "vizitki.jpg", kind: "vizitki", tag: "Пример дизайна", text: "Так могут выглядеть ваши визитки: чёрный фон, золото и контакты на обороте." },
  { title: "Флаеры GoldenPrint", image: "listovki.jpg", kind: "listovki", tag: "Пример дизайна", text: "Так могут выглядеть ваши листовки: яркий заголовок, список услуг и контакты." },
  { title: "DTF-печать на плёнке", image: "dtf.jpg", kind: "pechat-na-odezhde", tag: "Печать на одежде", text: "Яркие принты для футболок, худи и кепок на собственном DTF-принтере." },
  { title: "Баннер GoldenPrint", image: "banner.jpg", kind: "bannery", tag: "Пример дизайна", text: "Так может выглядеть баннер на фасад: крупный заголовок, услуги и телефон, люверсы по краю." },
  { title: "Блокноты GoldenPrint", image: "bloknoty-gp.jpg", kind: "kalendari", tag: "Пример дизайна", text: "Блокноты на пружине с вашим логотипом: тёмная или светлая обложка, от 1 штуки." },
  { title: "Бейджи для юбилея школы", image: "beydzhi.jpg", kind: "vizitki", tag: "Бейджи", text: "Бейджи с лентами для встречи выпускников." },
  { title: "Переплёт дипломных работ", image: "diplom.jpg", kind: "buklety", tag: "Переплёт", text: "Твёрдый переплёт с тиснением на казахском и русском." },
];

export type DesignTemplate = {
  id: string;
  title: string;
  category: string;
  bg: string;
  fg: string;
  accent: string;
  headline: string;
  sub: string;
  layout: "center" | "left" | "split";
};

export const designCategories = ["Все", "Визитки", "Листовки", "Наклейки", "Футболки", "Поздравления"];

export const designs: DesignTemplate[] = [
  { id: "biz-gold", title: "Золото на чёрном", category: "Визитки", bg: "#111111", fg: "#ffffff", accent: "#D4AF37", headline: "Иван Петров", sub: "Директор · +7 700 000 00 00", layout: "left" },
  { id: "biz-white", title: "Минимал белый", category: "Визитки", bg: "#ffffff", fg: "#111111", accent: "#D4AF37", headline: "Айгерим Сапарова", sub: "Дизайнер интерьеров", layout: "center" },
  { id: "biz-split", title: "Две половины", category: "Визитки", bg: "#242424", fg: "#ffffff", accent: "#F5D77A", headline: "STUDIO", sub: "Фото и видео", layout: "split" },
  { id: "fly-sale", title: "Распродажа", category: "Листовки", bg: "#D4AF37", fg: "#111111", accent: "#111111", headline: "СКИДКИ −50%", sub: "Только до конца месяца", layout: "center" },
  { id: "fly-open", title: "Открытие", category: "Листовки", bg: "#111111", fg: "#F5D77A", accent: "#D4AF37", headline: "Мы открылись!", sub: "Ждём вас по адресу ул. Абая, 1", layout: "left" },
  { id: "fly-menu", title: "Меню кафе", category: "Листовки", bg: "#F7F7F7", fg: "#111111", accent: "#D4AF37", headline: "Меню", sub: "Кофе · Десерты · Завтраки", layout: "split" },
  { id: "st-round", title: "Круглый логотип", category: "Наклейки", bg: "#F5D77A", fg: "#111111", accent: "#111111", headline: "Спасибо!", sub: "за покупку", layout: "center" },
  { id: "st-promo", title: "Промо-стикер", category: "Наклейки", bg: "#111111", fg: "#D4AF37", accent: "#ffffff", headline: "HIT", sub: "продаж", layout: "center" },
  { id: "tee-team", title: "Командная футболка", category: "Футболки", bg: "#242424", fg: "#ffffff", accent: "#D4AF37", headline: "TEAM 2027", sub: "Семей", layout: "center" },
  { id: "tee-city", title: "Я люблю Семей", category: "Футболки", bg: "#ffffff", fg: "#111111", accent: "#D4AF37", headline: "SEMEY", sub: "city of Abai", layout: "left" },
  { id: "gr-ny", title: "С Новым годом", category: "Поздравления", bg: "#111111", fg: "#ffffff", accent: "#D4AF37", headline: "С Новым 2027 годом!", sub: "Желаем счастья и успехов", layout: "center" },
  { id: "gr-nauryz", title: "Наурыз мейрамы", category: "Поздравления", bg: "#F7F7F7", fg: "#111111", accent: "#D4AF37", headline: "Наурыз құтты болсын!", sub: "Әз-Наурыз мерекесімен", layout: "center" },
];

export const reviews = [
  { name: "Ержан К.", role: "владелец кофейни", text: "Заказывали визитки и меню — сделали за день, тиснение просто огонь. Теперь только к GoldenPrint." },
  { name: "Мария С.", role: "маркетолог ТРЦ", text: "Баннеры большого формата печатают быстро и без потери качества. Удобно, что цену видно сразу на сайте." },
  { name: "Дана Т.", role: "организатор мероприятий", text: "Сделали 120 футболок под конференцию за 2 дня. Отличная коммуникация и аккуратная работа." },
];

export const faq = [
  { q: "Как быстро вы печатаете?", a: "Большинство заказов готовы за 1–2 рабочих дня. Срочные заказы — уточняйте у менеджера по телефону или в WhatsApp." },
  { q: "В каком формате присылать макет?", a: "PDF, AI, CDR, PSD или PNG/JPG от 300 dpi. Если макета нет — наши дизайнеры сделают его за вас, или соберите его в онлайн-конструкторе." },
  { q: "Можно ли оплатить по безналу?", a: "Да, работаем с юрлицами и ИП: выставляем счёт, предоставляем закрывающие документы, Kaspi QR и наличные." },
  { q: "Есть ли доставка?", a: "Доставляем по Семею, отправляем заказы по всему Казахстану через транспортные компании." },
  { q: "Насколько точен онлайн-калькулятор?", a: "Калькулятор считает по нашему прайс-листу (цены «от»). Менеджер подтвердит точную стоимость после проверки макета — обычно в течение 15 минут в рабочее время." },
];
