import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { DesignLibrary } from "@/components/design-library";

export const metadata: Metadata = {
  title: "Готовые дизайны и шаблоны",
  description: "Библиотека бесплатных шаблонов визиток, листовок, наклеек и футболок. Отредактируйте онлайн и закажите печать в Семее.",
  alternates: { canonical: "/dizainy/" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Библиотека готовых дизайнов" text="Выберите шаблон, отредактируйте его в конструкторе и отправьте в печать." crumbs={[{ href: "/dizainy/", label: "Дизайны" }]} />
      <section className="bg-paper py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <DesignLibrary />
        </div>
      </section>
    </>
  );
}
