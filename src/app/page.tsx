import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  Calculator,
  Clock,
  Palette,
  Truck,
  Upload,
  Wand2,
  Star,
  ChevronDown,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/field";
import { ServiceCard } from "@/components/service-card";
import { WorkImage } from "@/components/work-image";
import { DesignPreview } from "@/components/design-preview";
import { CallbackForm } from "@/components/callback-form";
import { services } from "@/lib/services";
import { designs, faq, portfolio, reviews } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="absolute -right-40 -top-40 size-[520px] rounded-full bg-gold/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2">
          <div className="animate-fade-up">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-light">
              Полиграфический центр · {site.city}
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient-gold">Ваши идеи —</span>
              <br /> наша печать
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/70">
              Визитки, листовки, баннеры, наклейки, печать на одежде и сувенирах. Рассчитайте цену онлайн,
              соберите макет в конструкторе и оформите заказ за 2 минуты — круглосуточно.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/kalkulyator/" size="lg">
                <Calculator className="size-5" /> Рассчитать стоимость
              </ButtonLink>
              <ButtonLink href="/zakaz/" size="lg" variant="outline" className="text-white">
                <Upload className="size-5" /> Загрузить макет
              </ButtonLink>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6">
              {[
                ["24/7", "приём заказов"],
                ["от 1 дня", "срок печати"],
                ["8+", "видов продукции"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-extrabold text-gold">{v}</dt>
                  <dd className="text-xs text-white/60">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {[
                ["vizitki.jpg", "Визитки GoldenPrint"],
                ["futbolki-semya.jpg", "Семейные футболки 2027"],
                ["kruzhka-hameleon.jpg", "Кружка-хамелеон"],
                ["meshochki.jpg", "Новогодние мешочки"],
              ].map(([photo, alt], i) => (
                <div
                  key={photo}
                  className={`animate-fade-up overflow-hidden rounded-3xl border border-white/10 ${i % 2 ? "mt-8" : ""}`}
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  <WorkImage photo={photo} kind="" alt={alt} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-paper py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle
            kicker="Каталог"
            title="Что мы печатаем"
            text="Выберите продукт, чтобы узнать подробности, цены и сроки, или сразу рассчитайте стоимость."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <ServiceCard key={s.slug} s={s} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle kicker="Просто" title="Заказ за 4 шага" />
          <ol className="grid gap-5 md:grid-cols-4">
            {[
              { icon: Calculator, t: "Рассчитайте цену", d: "Онлайн-калькулятор покажет стоимость сразу." },
              { icon: Palette, t: "Подготовьте макет", d: "Загрузите свой, выберите готовый дизайн или соберите в конструкторе." },
              { icon: BadgeCheck, t: "Подтвердите заказ", d: "Менеджер проверит макет и свяжется в течение 15 минут." },
              { icon: Truck, t: "Получите тираж", d: "Самовывоз в Семее или доставка по Казахстану." },
            ].map((s, i) => (
              <li key={s.t} className="relative rounded-3xl border border-black/5 bg-white p-6">
                <span className="absolute right-5 top-4 text-5xl font-extrabold text-black/5">0{i + 1}</span>
                <s.icon className="size-9 rounded-xl bg-gold/15 p-2 text-gold" />
                <h3 className="mt-4 font-bold">{s.t}</h3>
                <p className="mt-1 text-sm text-black/60">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* DESIGNS + CONSTRUCTOR */}
      <section className="bg-ink py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">Нет макета?</p>
            <h2 className="text-3xl font-extrabold md:text-4xl">Библиотека готовых дизайнов и онлайн-конструктор</h2>
            <p className="mt-4 text-white/70">
              Выберите шаблон визитки, листовки, наклейки или футболки, впишите свои данные, добавьте логотип
              — и отправьте в печать прямо из браузера.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/dizainy/" size="lg">Смотреть дизайны</ButtonLink>
              <ButtonLink href="/konstruktor/" size="lg" variant="outline" className="text-white">
                <Wand2 className="size-5" /> Открыть конструктор
              </ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {designs.slice(0, 4).map((d) => (
              <Link key={d.id} href={`/konstruktor/?t=${d.id}`} className="transition hover:-translate-y-1">
                <DesignPreview d={d} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle kicker="Портфолио" title="Наши работы" text="Реальные заказы, которые мы недавно напечатали." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portfolio.slice(0, 4).map((p) => (
              <figure key={p.title} className="overflow-hidden rounded-3xl bg-paper">
                <WorkImage photo={p.image} kind={p.kind} alt={p.title} />
                <figcaption className="p-5">
                  <span className="text-xs font-semibold text-gold">{p.tag}</span>
                  <h3 className="mt-1 font-bold">{p.title}</h3>
                  <p className="mt-1 text-sm text-black/60">{p.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/portfolio/" variant="dark">Всё портфолио</ButtonLink>
          </div>
        </div>
      </section>

      {/* WHY + B2B */}
      <section className="bg-paper py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle kicker="Почему мы" title="Печатаем так, чтобы вам не было стыдно" />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: Clock, t: "Быстро", d: "Большинство заказов — за 1–2 дня, срочные заказы обсудим." },
              { icon: BadgeCheck, t: "Качественно", d: "Проверяем каждый макет перед печатью и бесплатно правим мелкие ошибки." },
              { icon: Building2, t: "Для бизнеса", d: "Договор, счёт, закрывающие документы, персональный менеджер и индивидуальные условия." },
            ].map((f) => (
              <div key={f.t} className="rounded-3xl bg-white p-7">
                <f.icon className="size-10 text-gold" />
                <h3 className="mt-4 text-lg font-bold">{f.t}</h3>
                <p className="mt-1 text-sm text-black/60">{f.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-gold to-gold-light p-8 md:flex-row md:items-center">
            <div>
              <h3 className="text-2xl font-extrabold">Корпоративным клиентам</h3>
              <p className="mt-1 text-black/70">Брендбуки, мерч, полиграфия для офиса и мероприятий — под ключ.</p>
            </div>
            <ButtonLink href="/zakaz/?service=Корпоративный%20заказ" variant="dark" size="lg">Получить предложение</ButtonLink>
          </div>
        </div>
      </section>

      {/* REVIEWS: показываются, только если в content.ts есть настоящие отзывы */}
      {reviews.length > 0 && (
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionTitle kicker="Отзывы" title="Что говорят клиенты" />
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <blockquote key={r.name} className="rounded-3xl border border-black/5 p-7">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-black/80">«{r.text}»</p>
                <footer className="mt-5 text-sm">
                  <b>{r.name}</b> <span className="text-black/50">— {r.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* FAQ */}
      <section className="bg-paper py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <SectionTitle kicker="FAQ" title="Частые вопросы" />
          <div className="space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <ChevronDown className="size-5 shrink-0 text-gold transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-black/60">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
          <h2 className="text-3xl font-extrabold">Остались вопросы? Перезвоним за 15 минут</h2>
          <p className="mb-8 mt-3 text-white/60">Оставьте номер — менеджер проконсультирует и рассчитает заказ.</p>
          <CallbackForm />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </>
  );
}
