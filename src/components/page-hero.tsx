import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageHero({ title, text, crumbs = [] }: { title: string; text?: string; crumbs?: { href: string; label: string }[] }) {
  return (
    <section className="relative overflow-hidden bg-ink py-14 text-white md:py-20">
      <div className="bg-grid absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <nav aria-label="Хлебные крошки" className="mb-4 flex flex-wrap items-center gap-1 text-xs text-white/50">
          <Link href="/" className="hover:text-gold">Главная</Link>
          {crumbs.map((c) => (
            <span key={c.href} className="flex items-center gap-1">
              <ChevronRight className="size-3" />
              <Link href={c.href} className="hover:text-gold">{c.label}</Link>
            </span>
          ))}
        </nav>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-white/70">{text}</p>}
      </div>
    </section>
  );
}
