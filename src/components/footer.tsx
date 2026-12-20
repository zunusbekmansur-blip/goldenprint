import Link from "next/link";
import { Camera, Clock, Mail, MapPin, Phone } from "lucide-react";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm text-white/60">{site.slogan}. Полиграфический центр в г. {site.city}.</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gold">Услуги</h3>
          <ul className="space-y-2 text-sm text-white/70">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/uslugi/${s.slug}/`} className="hover:text-gold">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gold">Разделы</h3>
          <ul className="space-y-2 text-sm text-white/70">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy/" className="hover:text-gold">
                Политика конфиденциальности
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gold">Контакты</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2"><MapPin className="size-4 shrink-0 text-gold" />{site.address}</li>
            <li><a className="flex gap-2 hover:text-gold" href={`tel:${site.phoneRaw}`}><Phone className="size-4 text-gold" />{site.phone}</a></li>
            <li><a className="flex gap-2 hover:text-gold" href={`tel:${site.phone2Raw}`}><Phone className="size-4 text-gold" />{site.phone2}</a></li>
            <li><a className="flex gap-2 hover:text-gold" href={`mailto:${site.email}`}><Mail className="size-4 text-gold" />{site.email}</a></li>
            <li className="flex gap-2"><Clock className="size-4 shrink-0 text-gold" />{site.hours}</li>
            <li><a className="flex gap-2 hover:text-gold" href={site.instagram} target="_blank" rel="noopener noreferrer"><Camera className="size-4 text-gold" />Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} {site.name}. Все права защищены.
      </div>
    </footer>
  );
}
