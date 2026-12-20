import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Услуги полиграфии и цены",
  description: "Визитки, листовки, буклеты, баннеры, наклейки, печать на одежде, сувениры и календари в Семее. Цены и сроки.",
  alternates: { canonical: "/uslugi/" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Услуги и цены" text="Все виды полиграфии в одном месте. Цены указаны ориентировочно — точную стоимость покажет калькулятор." crumbs={[{ href: "/uslugi/", label: "Услуги" }]} />
      <section className="bg-paper py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.slug} s={s} />
          ))}
        </div>
      </section>
    </>
  );
}
