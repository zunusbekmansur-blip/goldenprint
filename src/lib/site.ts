// Все контакты компании в одном месте. Замените на реальные данные.
export const site = {
  name: "GoldenPrint",
  slogan: "Ваши идеи — наша печать",
  city: "Семей",
  country: "Казахстан",
  description:
    "GoldenPrint — полиграфический центр в Семее: визитки, листовки, баннеры, наклейки, печать на одежде и сувенирах. Онлайн-калькулятор, конструктор макетов и приём заказов 24/7.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://goldenprint-semey.netlify.app",
  phone: "+7 (700) 000-00-00",
  phoneRaw: "+77000000000",
  whatsapp: "77000000000",
  email: "a.zhum20@gmail.com",
  /** Куда приходят заказы с сайта (через FormSubmit.co, бесплатно) */
  orderEmail: "a.zhum20@gmail.com",
  instagram: "https://instagram.com/goldenprint.semey",
  address: "г. Семей, ул. Абая, 1",
  hours: "Пн–Сб 9:00–19:00, заказы онлайн 24/7",
  geo: { lat: 50.4111, lng: 80.2275 },
};

export const nav = [
  { href: "/uslugi/", label: "Услуги" },
  { href: "/kalkulyator/", label: "Калькулятор" },
  { href: "/dizainy/", label: "Готовые дизайны" },
  { href: "/konstruktor/", label: "Конструктор" },
  { href: "/portfolio/", label: "Портфолио" },
  { href: "/kontakty/", label: "Контакты" },
];

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
