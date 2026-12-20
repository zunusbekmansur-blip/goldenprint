import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { EditorLoader } from "@/components/editor/editor-loader";

export const metadata: Metadata = {
  title: "Онлайн-конструктор макетов",
  description: "Создайте макет визитки, листовки, наклейки или принта на футболку онлайн и закажите печать в GoldenPrint.",
  alternates: { canonical: "/konstruktor/" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Онлайн-конструктор" text="Добавляйте текст, логотип и фигуры, меняйте цвета — и отправляйте макет в печать в один клик." crumbs={[{ href: "/konstruktor/", label: "Конструктор" }]} />
      <section className="bg-paper py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Suspense>
            <EditorLoader />
          </Suspense>
        </div>
      </section>
    </>
  );
}
