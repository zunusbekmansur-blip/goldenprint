import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProductArt } from "@/components/product-art";
import { ButtonLink } from "@/components/ui/button";
import { portfolio } from "@/lib/content";

export const metadata: Metadata = {
  title: "Портфолио выполненных работ",
  description: "Примеры работ GoldenPrint: визитки, баннеры, мерч, наклейки, каталоги и календари для бизнеса Семея.",
  alternates: { canonical: "/portfolio/" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Портфолио" text="Реальные заказы наших клиентов — от визиток до баннеров на фасад." crumbs={[{ href: "/portfolio/", label: "Портфолио" }]} />
      <section className="bg-paper py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
          {portfolio.map((p) => (
            <figure key={p.title} className="overflow-hidden rounded-3xl bg-white">
              <ProductArt kind={p.kind} className="aspect-[4/3] w-full bg-gradient-to-br from-graphite to-ink p-4" />
              <figcaption className="p-5">
                <span className="text-xs font-semibold text-gold">{p.tag}</span>
                <h2 className="mt-1 font-bold">{p.title}</h2>
                <p className="mt-1 text-sm text-black/60">{p.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 text-center">
          <ButtonLink href="/zakaz/" size="lg">Хочу так же</ButtonLink>
        </div>
      </section>
    </>
  );
}
