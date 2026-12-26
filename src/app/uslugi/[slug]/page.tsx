import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Calculator, Upload } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ProductArt } from "@/components/product-art";
import { WorkImage } from "@/components/work-image";
import { ButtonLink } from "@/components/ui/button";
import { getService, services } from "@/lib/services";
import { formatKzt } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.title} в Семее — цены и сроки`,
    description: `${s.title} в Семее от GoldenPrint. ${s.description}`,
    alternates: { canonical: `/uslugi/${s.slug}/` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  return (
    <>
      <PageHero title={s.title} text={s.short} crumbs={[{ href: "/uslugi/", label: "Услуги" }, { href: `/uslugi/${s.slug}/`, label: s.title }]} />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-2">
          <div className={`overflow-hidden rounded-3xl bg-gradient-to-br ${s.gradient} ${s.photo ? "" : "p-8"}`}>
            {s.photo ? (
              <WorkImage photo={s.photo} kind={s.slug} alt={`${s.title} — работа GoldenPrint`} />
            ) : (
              <ProductArt kind={s.slug} className="w-full" />
            )}
          </div>
          <div>
            <p className="text-lg text-black/70">{s.description}</p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {s.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm"><Check className="size-4 text-gold" />{f}</li>
              ))}
              <li className="flex items-center gap-2 text-sm"><Check className="size-4 text-gold" />Срок: {s.days}</li>
            </ul>
            <h2 className="mt-10 text-xl font-bold">Цены</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-black/10">
              <table className="w-full text-sm">
                <thead className="bg-paper text-left">
                  <tr><th className="p-3">{s.mode === "area" ? "Материал" : "Изделие"}</th><th className="p-3 text-right">Цена</th></tr>
                </thead>
                <tbody>
                  {(s.mode === "area" ? s.materials : s.sizes).map((m) => (
                    <tr key={m.id} className="border-t border-black/5">
                      <td className="p-3">{m.label}</td>
                      <td className="p-3 text-right font-semibold">от {formatKzt(s.base * m.k)} / {s.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-black/50">
              Большие тиражи рассчитываются индивидуально. <Link href="/ceny/" className="underline">Весь прайс-лист</Link>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/kalkulyator/?service=${s.slug}`} size="lg"><Calculator className="size-5" />Рассчитать</ButtonLink>
              <ButtonLink href={`/zakaz/?service=${encodeURIComponent(s.title)}`} size="lg" variant="dark"><Upload className="size-5" />Заказать</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
