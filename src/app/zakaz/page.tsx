import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { OrderForm } from "@/components/order-form";

export const metadata: Metadata = {
  title: "Оформить заказ на печать",
  description: "Оформите заказ на полиграфию онлайн: загрузите макет, укажите тираж — менеджер GoldenPrint свяжется с вами.",
  alternates: { canonical: "/zakaz/" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Оформление заказа" text="Заполните форму и прикрепите макет — заявки принимаем круглосуточно." crumbs={[{ href: "/zakaz/", label: "Заказ" }]} />
      <section className="bg-paper py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-white" />}>
            <OrderForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
