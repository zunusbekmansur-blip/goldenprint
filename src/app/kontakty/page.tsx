import type { Metadata } from "next";
import { Camera, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CallbackForm } from "@/components/callback-form";
import { WorkImage } from "@/components/work-image";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты и адрес",
  description: `Адрес полиграфического центра GoldenPrint в Семее: ${site.address}. Телефоны ${site.phone}, ${site.phone2}, WhatsApp, e-mail.`,
  alternates: { canonical: "/kontakty/" },
};

export default function Page() {
  const mapQuery = encodeURIComponent(`Семей, ${site.streetAddress}`);
  return (
    <>
      <PageHero title="Контакты" text="Приезжайте, звоните или пишите — поможем с любым заказом." crumbs={[{ href: "/kontakty/", label: "Контакты" }]} />
      <section className="bg-paper py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:px-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-3xl bg-white p-8">
            {[
              { icon: MapPin, t: "Адрес", v: `${site.address} (${site.landmark})` },
              { icon: Phone, t: "Телефон и WhatsApp", v: site.phone, href: `tel:${site.phoneRaw}` },
              { icon: Phone, t: "Второй телефон", v: site.phone2, href: `tel:${site.phone2Raw}` },
              { icon: MessageCircle, t: "WhatsApp", v: "Написать сообщение", href: whatsappLink("Здравствуйте!") },
              { icon: Mail, t: "E-mail", v: site.email, href: `mailto:${site.email}` },
              { icon: Camera, t: "Instagram", v: site.instagramHandle, href: site.instagram },
              { icon: Clock, t: "Режим работы", v: site.hours },
            ].map((c) => (
              <div key={c.t} className="flex items-start gap-4 border-b border-black/5 pb-4 last:border-0">
                <c.icon className="size-10 shrink-0 rounded-xl bg-gold/15 p-2 text-gold" />
                <div>
                  <p className="text-xs text-black/50">{c.t}</p>
                  {c.href ? (
                    <a href={c.href} className="font-semibold hover:text-gold" target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{c.v}</a>
                  ) : (
                    <p className="font-semibold">{c.v}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <iframe
            title="GoldenPrint на карте"
            className="min-h-[420px] w-full rounded-3xl border-0"
            loading="lazy"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          />
        </div>
        <div className="mx-auto mt-6 max-w-7xl px-4 md:px-6">
          <figure className="overflow-hidden rounded-3xl bg-white">
            <WorkImage photo="vitrina.jpg" kind="" alt="Вход в GoldenPrint на ул. Шакарима, 75/4" className="aspect-[16/9] md:aspect-[21/9]" />
            <figcaption className="p-5 text-sm text-black/60">Так выглядит наш вход: {site.address}, {site.landmark}.</figcaption>
          </figure>
        </div>
        <div className="mx-auto mt-6 max-w-7xl px-4 md:px-6">
          <div className="rounded-3xl bg-ink p-8 text-white">
            <h2 className="mb-6 text-2xl font-extrabold">Заказать обратный звонок</h2>
            <CallbackForm />
          </div>
        </div>
      </section>
    </>
  );
}
