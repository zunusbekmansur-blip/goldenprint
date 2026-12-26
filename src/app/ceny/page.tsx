import type { Metadata } from "next";
import { Calculator, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { priceList, priceNotes } from "@/lib/pricelist";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Прайс-лист — цены на полиграфию в Семее",
  description:
    "Цены GoldenPrint: ксерокопия и распечатка от 30 ₸, фото от 80 ₸, визитки от 3 000 ₸ за 100 шт, кружки от 2 500 ₸, футболки с принтом от 4 500 ₸, баннеры от 2 500 ₸/м².",
  alternates: { canonical: "/ceny/" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Прайс-лист" text="Цены указаны в тенге. Точную стоимость менеджер подтвердит после проверки макета." crumbs={[{ href: "/ceny/", label: "Цены" }]} />
      <section className="bg-paper py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <nav className="mb-8 flex flex-wrap gap-2" aria-label="Разделы прайса">
            {priceList.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-sm hover:border-gold">
                {i + 1}. {s.title}
              </a>
            ))}
          </nav>
          <div className="grid gap-6 lg:grid-cols-2">
            {priceList.map((s, i) => (
              <div key={s.id} id={s.id} className="scroll-mt-24 overflow-hidden rounded-3xl bg-white">
                <h2 className="bg-ink px-6 py-4 text-lg font-bold text-white">
                  <span className="text-gold">{i + 1}.</span> {s.title}
                </h2>
                <table className="w-full text-sm">
                  <tbody>
                    {s.rows.map(([name, price]) => (
                      <tr key={name} className="border-t border-black/5 first:border-0">
                        <td className="px-6 py-2.5">{name}</td>
                        <td className="whitespace-nowrap px-6 py-2.5 text-right font-semibold">{price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-3xl bg-white p-6 md:p-8">
            <h2 className="text-lg font-bold">Дополнительная информация</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-black/70">
              {priceNotes.map((n) => <li key={n}>{n}</li>)}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/kalkulyator/" size="lg"><Calculator className="size-5" />Калькулятор</ButtonLink>
              <ButtonLink href={whatsappLink("Здравствуйте! Хочу уточнить цену.")} size="lg" variant="dark"><MessageCircle className="size-5" />Спросить в WhatsApp</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
