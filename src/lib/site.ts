// Все контакты компании в одном месте. Замените на реальные данные.
export const site = {
  name: "GoldenPrint",
  slogan: "Ваши идеи — наша печать",
  city: "Семей",
  country: "Казахстан",
  description:
    "GoldenPrint — полиграфический центр в Семее: визитки, листовки, баннеры, наклейки, печать на одежде и сувенирах. Онлайн-калькулятор, конструктор макетов и приём заказов 24/7.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://goldenprint-semey.netlify.app",
  phone: "+7 (775) 703-76-68",
  phoneRaw: "+77757037668",
  whatsapp: "77757037668",
  phone2: "+7 (705) 499-13-49",
  phone2Raw: "+77054991349",
  email: "a.zhum20@gmail.com",
  /** Куда приходят заказы с сайта (через FormSubmit.co, бесплатно) */
  orderEmail: "a.zhum20@gmail.com",
  instagram: "https://instagram.com/goldenprint_semey",
  instagramHandle: "@goldenprint_semey",
  address: "г. Семей, ул. Шакарима, 75/4",
  streetAddress: "ул. Шакарима, 75/4",
  landmark: "за остановкой «Восход»",
  hours: "Пн–Сб 9:00–19:00, заказы онлайн 24/7",
};

export const nav = [
  { href: "/uslugi/", label: "Услуги" },
  { href: "/ceny/", label: "Цены" },
  { href: "/kalkulyator/", label: "Калькулятор" },
  { href: "/dizainy/", label: "Готовые дизайны" },
  { href: "/konstruktor/", label: "Конструктор" },
  { href: "/portfolio/", label: "Портфолио" },
  { href: "/kontakty/", label: "Контакты" },
];

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
