import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { Calculator } from "@/components/calculator";

export const metadata: Metadata = {
  title: "Онлайн-калькулятор стоимости печати",
  description: "Рассчитайте стоимость визиток, листовок, баннеров, наклеек и печати на одежде в Семее онлайн за 30 секунд.",
  alternates: { canonical: "/kalkulyator/" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Калькулятор стоимости" text="Выберите продукт и параметры — цена пересчитается мгновенно." crumbs={[{ href: "/kalkulyator/", label: "Калькулятор" }]} />
      <section className="bg-paper py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-white" />}>
            <Calculator />
          </Suspense>
        </div>
      </section>
    </>
  );
}
