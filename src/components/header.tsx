"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { ButtonLink } from "./ui/button";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors",
        scrolled ? "border-black/5 bg-white/90 backdrop-blur" : "border-transparent bg-white",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <Link href="/" aria-label="GoldenPrint — на главную">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основное меню">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-graphite transition hover:bg-paper",
                pathname?.startsWith(item.href) && "bg-paper text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phoneRaw}`}
            className="hidden items-center gap-2 whitespace-nowrap text-sm font-semibold md:flex lg:hidden xl:flex"
          >
            <Phone className="size-4 text-gold" /> {site.phone}
          </a>
          <ButtonLink href="/zakaz/" size="sm" className="hidden whitespace-nowrap sm:inline-flex lg:hidden xl:inline-flex">
            Оформить заказ
          </ButtonLink>
          <button
            className="grid size-10 place-items-center rounded-full hover:bg-paper lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-black/5 bg-white px-4 pb-6 pt-2 lg:hidden" aria-label="Мобильное меню">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-black/5 py-3.5 text-base font-medium"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-5 grid gap-3" onClick={() => setOpen(false)}>
            <ButtonLink href="/zakaz/">Оформить заказ</ButtonLink>
            <ButtonLink href={`tel:${site.phoneRaw}`} variant="dark">
              <Phone className="size-4" /> {site.phone}
            </ButtonLink>
            <ButtonLink href={`tel:${site.phone2Raw}`} variant="dark">
              <Phone className="size-4" /> {site.phone2}
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
