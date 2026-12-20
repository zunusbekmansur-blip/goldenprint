import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Политика конфиденциальности", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHero title="Политика конфиденциальности" />
      <section className="py-12">
        <div className="mx-auto max-w-3xl space-y-4 px-4 text-black/80 md:px-6">
          <p>{site.name} обрабатывает персональные данные клиентов в соответствии с Законом Республики Казахстан «О персональных данных и их защите».</p>
          <p>Мы собираем только данные, которые вы указываете в формах: имя, телефон, e-mail, название компании, комментарии к заказу и прикреплённые макеты. Эти данные используются исключительно для связи с вами и выполнения заказа.</p>
          <p>Мы не передаём данные третьим лицам, кроме случаев, необходимых для доставки заказа или предусмотренных законодательством РК.</p>
          <p>Вы можете в любой момент запросить удаление своих данных, написав на {site.email}.</p>
        </div>
      </section>
    </>
  );
}
