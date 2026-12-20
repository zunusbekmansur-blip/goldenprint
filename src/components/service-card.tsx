import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/services";
import { formatKzt } from "@/lib/utils";
import { ProductArt } from "./product-art";
import { WorkImage } from "./work-image";

export function ServiceCard({ s }: { s: Service }) {
  return (
    <Link
      href={`/uslugi/${s.slug}/`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]"
    >
      <div className={`overflow-hidden bg-gradient-to-br ${s.gradient} aspect-[4/3]`}>
        {s.photo ? (
          <WorkImage photo={s.photo} kind={s.slug} alt={s.title} className="h-full transition duration-500 group-hover:scale-105" />
        ) : (
          <ProductArt kind={s.slug} className="h-full w-full p-4 transition duration-500 group-hover:scale-105" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold">{s.title}</h3>
          <ArrowUpRight className="size-5 shrink-0 text-gold transition group-hover:rotate-45" />
        </div>
        <p className="mt-1.5 flex-1 text-sm text-black/60">{s.short}</p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="font-bold">
            от {formatKzt(s.base * Math.min(...s.sizes.map((x) => x.k)) * Math.min(...s.materials.map((x) => x.k)))}
            <span className="font-normal text-black/50"> / {s.unit}</span>
          </span>
          <span className="rounded-full bg-paper px-2.5 py-1 text-xs text-black/60">{s.days}</span>
        </div>
      </div>
    </Link>
  );
}
